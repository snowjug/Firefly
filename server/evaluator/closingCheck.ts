import type { ClosingCheckDTO } from '#shared/domain/api.ts';
import type { Evidence } from '#shared/domain/report.ts';
import type { CallOutcome } from '#shared/domain/vocab.ts';
import { FAREWELL } from '#server/engine/lexicon.ts';
import type { EvaluationInput } from '#server/engine/types.ts';
import { ACCOUNTABLE } from './care/accountable.ts';
import { buildCareContext, type CareContext, type TurnView } from './care/context.ts';
import { settle } from './care/helpers.ts';
import type { BehaviourId, Finding } from './care/types.ts';
import { customerStance, signsOff } from './customerStance.ts';
import { buildCallView, verifiedQuote, type CallView } from './parts.ts';
import { readResolution, type ResolutionReading } from './resolution.ts';

export { customerStance, type CustomerStance } from './customerStance.ts';

// The neutral completion check shown when the trainee presses End call in guided practice: has a
// plan, an owner and a time for the next update been stated, and did the customer accept them? It
// also says what a fix needs on top of that (the evidence found, an action, a result that worked and
// the customer's confirmation) and, from all of it, where the call stands: resolved, an agreed next
// step, or unresolved.
//
// It is read from the transcript so far by rules alone. It is not a score, it calls no model and it
// keeps nothing: the same call always gives the same answer, and how many messages it took is never
// part of it. The three statements are judged by the evaluator's own accountable behaviours (next
// action, named owner, next-update time), so the check reads the same words the coaching report does.
// It differs in three deliberate ways: a bare "I'll look into it" is set aside, an escalated call is
// read as a plain one (a time is a time, whatever cadence the report asks for), and taking ownership
// outright ("I'll own this") counts as an owner. What goes to the call screen is yes or no, never
// which words did it, because it must not tell a trainee what to say; the report builds its outcome
// section from the same reading, with the words that show each answer.

export type ClosingChecks = ClosingCheckDTO['checks'];

export interface ClosingCheckResult {
  traineeTurns: number;
  checks: ClosingChecks;
  /** What a fix needs on top of the four statements. */
  resolution: {
    criticalChecks: boolean;
    action: boolean;
    verification: boolean;
    confirmation: boolean;
  };
  /** Where the call stands. */
  outcome: CallOutcome;
  /**
   * The outcome has been reached and the call closed naturally: the engineer said goodbye and the
   * customer answered it. The web app then ends the call. Ending by hand is always possible.
   */
  closed: boolean;
}

/** One answer with the words that show it. */
export interface Detail {
  met: boolean;
  evidence: Evidence[];
  /** The customer's reply that shows it, when it is one. */
  customerTurn: number | null;
}

/** Everything the check reads, with the evidence, for the report's outcome section. */
export interface CallReading {
  traineeTurns: number;
  statements: { plan: Detail; owner: Detail; updateTime: Detail; agreement: Detail };
  resolution: ResolutionReading;
  outcome: CallOutcome;
  /**
   * The conversation index of the customer's reply that completed the outcome, null when it was not
   * reached.
   */
  reachedAtTurn: number | null;
  closed: boolean;
}

// "I'll look into it" commits to nothing in particular, so it is no plan, no owner and no time. The
// sentence has to be only that: "I'll look into the mailbox permissions and call you at three" is
// more than that, and still counts.
const LEAD = String.raw`(?:(?:ok(?:ay)?|right|sure|alright|so|yes|yeah|well|certainly|of course|absolutely),? )*`;
const WILL = String.raw`(?:i(?:'ll| will)|let me|we(?:'ll| will))`;
const FILLER = String.raw`(?:(?:just|now|also|certainly|definitely|personally|gladly|quickly|straight away|right away) )*`;
const LOOK = String.raw`(?:look(?:ing)? (?:into|at)|have a look(?: into| at)?|take a look(?: into| at)?|check(?: into| on)?|investigate|review|see (?:what|if|whether) (?:i|we) can(?: do)?|see about)`;
const GENERIC = String.raw`(?: (?:it|this|that|things|everything|the (?:issue|problem|case)|your (?:issue|problem|case)))?`;
const TAIL = String.raw`(?: (?:for you|now|right now|today|straight away|right away|further|more closely))*`;
const BARE_INVESTIGATION = new RegExp(`^${LEAD}${WILL} ${FILLER}${LOOK}${GENERIC}${TAIL}[.!]*$`);

/**
 * The call as this check reads it. A bare "I'll look into it" is set aside. The stage is made a
 * plain one: an escalated call asks for a regular cadence of updates, which the coaching report
 * weighs, but a trainee who named a time has stated an update time.
 */
function readable(ctx: CareContext): CareContext {
  return {
    ...ctx,
    stage: 'first-contact',
    turns: ctx.turns.map((view) => ({
      ...view,
      sentences: view.sentences.filter((s) => !BARE_INVESTIGATION.test(s.lower)),
    })),
  };
}

function behaviour(id: BehaviourId) {
  const found = ACCOUNTABLE.find((spec) => spec.id === id);
  if (!found) throw new Error(`The CARE catalogue has no behaviour ${id}`);
  return found;
}

/** The evaluator's behaviour, judged in full with a quote of the call to prove it, or null. */
const shownFinding = (ctx: CareContext, id: BehaviourId): Finding | null => {
  const finding = behaviour(id).judge(ctx);
  if (finding === null) return null;
  const settled = settle(finding);
  return settled.status === 'shown' ? settled : null;
};

interface Statements {
  plan: Finding | null;
  owner: Finding | null;
  updateTime: Finding | null;
}

function statementsIn(ctx: CareContext): Statements {
  return {
    plan: shownFinding(ctx, 'accountable.next-action'),
    // Saying who owns the next step, or taking it on outright ("I'll own this").
    owner:
      shownFinding(ctx, 'accountable.named-owner') ?? shownFinding(ctx, 'accountable.ownership'),
    updateTime: shownFinding(ctx, 'accountable.update-time'),
  };
}

/** The latest trainee turn that, on its own, stated a plan, an owner or an update time. */
function latestStatement(ctx: CareContext): TurnView | undefined {
  for (let i = ctx.turns.length - 1; i >= 0; i--) {
    const view = ctx.turns[i] as TurnView;
    const here = statementsIn({ ...ctx, turns: [view] });
    if (here.plan || here.owner || here.updateTime) return view;
  }
  return undefined;
}

// ---------------------------------------------------------------------------------------
// What the customer said back. Only wording that clearly accepts counts as agreement (see
// customerStance.ts): a check that guessed would tell a trainee the customer was content when they
// were not.

/**
 * Whether the customer agreed to what the trainee last stated, and in which reply. The customer's
 * first reply must not push back, and the last thing they said about it must accept: asking for it to
 * be repeated ("So you'll ... ?") and then accepting it counts, asking again and stopping there does
 * not.
 */
function customerAgreed(
  call: CallView,
  statement: TurnView,
): { agreed: boolean; turn: number | null } {
  const replies = call.input.turns
    .filter((t) => t.role === 'customer' && t.index > statement.turn.index)
    .sort((a, b) => a.index - b.index)
    .map((t) => ({ index: t.index, stance: customerStance(t.text) }));
  if (replies.length === 0 || replies[0]?.stance === 'object') return { agreed: false, turn: null };
  const last = [...replies].reverse().find((r) => r.stance !== 'none');
  return last?.stance === 'accept'
    ? { agreed: true, turn: last.index }
    : { agreed: false, turn: null };
}

const detail = (finding: Finding | null): Detail => ({
  met: finding !== null,
  evidence: finding?.evidence.slice(0, 2) ?? [],
  customerTurn: null,
});

// ---------------------------------------------------------------------------------------
// Where the call stands

/**
 * Resolved: the evidence supports the direction, an appropriate action was taken, the result was
 * checked and the customer confirmed it. Agreed next step: the evidence supports the direction, and
 * the owner, the next action and the follow-up were stated and the customer accepted them. Anything
 * else is unresolved: a critical check or the customer's agreement is missing. Being on the right
 * track is not a solved problem; it can justify an agreed next step.
 */
function outcomeOf(reading: Pick<CallReading, 'statements' | 'resolution'>): CallOutcome {
  const { statements: s, resolution: r } = reading;
  if (r.direction.met && r.action.met && r.verification.met && r.confirmation.met) {
    return 'resolved';
  }
  if (r.direction.met && s.plan.met && s.owner.met && s.updateTime.met && s.agreement.met) {
    return 'agreed-next-step';
  }
  return 'unresolved';
}

/** The conversation index of the reply that completed the outcome. */
function reachedAt(reading: Omit<CallReading, 'reachedAtTurn' | 'closed'>): number | null {
  if (reading.outcome === 'unresolved') return null;
  const { statements: s, resolution: r } = reading;
  const turns =
    reading.outcome === 'resolved'
      ? [r.confirmation.customerTurn, r.verification.customerTurn]
      : [s.agreement.customerTurn];
  const known = turns.filter((t): t is number => t !== null);
  return known.length > 0 ? Math.max(...known) : null;
}

/**
 * The engineer said goodbye on their last turn, the customer answered it in kind (accepting it,
 * thanking them or saying goodbye, and raising nothing new), and the outcome had been reached by
 * then. That is a call that closed naturally, and only that: wrapping up, or asking whether there is
 * anything else, leaves the call for the engineer to end, and so does a reply that is not a farewell.
 */
function closedNaturally(call: CallView, reading: Omit<CallReading, 'closed'>): boolean {
  if (reading.outcome === 'unresolved' || reading.reachedAtTurn === null) return false;
  const last = call.turns[call.turns.length - 1];
  if (!last || !FAREWELL.test(last.text.toLowerCase().replace(/[\u2018\u2019]/g, "'")))
    return false;
  const reply = call.input.turns.find((t) => t.role === 'customer' && t.index === last.index + 1);
  if (!reply) return false;
  return signsOff(reply.text) && reading.reachedAtTurn <= reply.index;
}

/** Reads the call so far, with the words that show each answer. Pure: no model, no storage. */
export function readCall(input: EvaluationInput): CallReading {
  const call = buildCallView(input);
  const traineeTurns = call.turns.length;
  const none: Detail = { met: false, evidence: [], customerTurn: null };
  const fullCtx = buildCareContext(call);
  const resolution = readResolution(call, fullCtx);
  if (traineeTurns === 0) {
    return {
      traineeTurns,
      statements: { plan: none, owner: none, updateTime: none, agreement: none },
      resolution,
      outcome: 'unresolved',
      reachedAtTurn: null,
      closed: false,
    };
  }
  const ctx = readable(fullCtx);
  const stated = statementsIn(ctx);
  // Nothing was stated in the whole call, so there is no latest statement to look for.
  const latest =
    stated.plan || stated.owner || stated.updateTime ? latestStatement(ctx) : undefined;
  const agreed = latest ? customerAgreed(call, latest) : { agreed: false, turn: null };
  const quote =
    latest && agreed.agreed
      ? (verifiedQuote(latest.turn.text, latest.sentences[0]?.text) ?? null)
      : null;
  const agreement: Detail = {
    met: agreed.agreed,
    evidence: latest && quote ? [{ turnIndex: latest.turn.index, quote }] : [],
    customerTurn: agreed.turn,
  };
  const statements = {
    plan: detail(stated.plan),
    owner: detail(stated.owner),
    updateTime: detail(stated.updateTime),
    agreement,
  };
  const partial = { traineeTurns, statements, resolution, outcome: 'unresolved' as CallOutcome };
  const outcome = outcomeOf(partial);
  const withOutcome = { ...partial, outcome };
  const reachedAtTurn = reachedAt(withOutcome);
  const base = { ...withOutcome, reachedAtTurn };
  return { ...base, closed: closedNaturally(call, base) };
}

/** Reads the call so far. Pure: no model, no storage, the same answer every time. */
export function closingCheck(input: EvaluationInput): ClosingCheckResult {
  const reading = readCall(input);
  const { statements: s, resolution: r } = reading;
  return {
    traineeTurns: reading.traineeTurns,
    checks: {
      plan: s.plan.met,
      owner: s.owner.met,
      updateTime: s.updateTime.met,
      agreement: s.agreement.met,
    },
    resolution: {
      criticalChecks: r.direction.met,
      action: r.action.met,
      verification: r.verification.met,
      confirmation: r.confirmation.met,
    },
    outcome: reading.outcome,
    closed: reading.closed,
  };
}
