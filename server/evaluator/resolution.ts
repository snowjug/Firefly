import type { Evidence } from '#shared/domain/report.ts';
import { directionFacts, directionTurnIndex } from '#server/engine/direction.ts';
import { ASKS_RESULT, FAREWELL, OWN_FIX } from '#server/engine/lexicon.ts';
import type { CareContext, TurnView } from './care/context.ts';
import { AGREEMENT_CHECK, RESOLUTION_CHECK } from './care/lexicon.ts';
import {
  confirmsResolved,
  customerStance,
  reportsNoProgress,
  reportsWorking,
} from './customerStance.ts';
import { buildDiscovery, quoteFor, verifiedQuote, type CallView } from './parts.ts';

// Whether the call fixed the problem, read from what was said: the evidence that supports a
// direction, an appropriate action, a check that it worked and the customer's confirmation. Every
// answer comes with the words that show it (the trainee's, as verified quotes, and the number of the
// customer's reply). Nothing here calls a model, and nothing counts how long the call was.
//
// The scenario does not say which fix suits the cause, so the action is judged on when it came and
// what it was: after every critical fact was found, and a step the customer was given or something
// the engineer did, not a promise to look into it. That is as far as the rules can honestly go.

export interface Criterion {
  met: boolean;
  /** What held it back, or what it rests on, in one plain sentence. */
  note: string | null;
  evidence: Evidence[];
  /** The customer's reply that shows it. */
  customerTurn: number | null;
}

export interface ResolutionReading {
  /** Every critical check was made: the evidence supports the direction. */
  direction: Criterion;
  /** Labels of the facts that were still to find, for what was missing. Never what they were. */
  directionMissing: string[];
  /** The conversation index of the trainee turn that found the last of them (0 with nothing to find). */
  directionTurn: number | null;
  action: Criterion;
  /** The conversation index of the trainee turn that gave the fix, null when none was given. */
  actionTurn: number | null;
  verification: Criterion;
  confirmation: Criterion;
}

const none = (note: string | null = null): Criterion => ({
  met: false,
  note,
  evidence: [],
  customerTurn: null,
});

const ASKS_RESULT_OR_CHECK = (lower: string): boolean =>
  ASKS_RESULT.test(lower) || RESOLUTION_CHECK.test(lower);

/** The trainee's sentence that says it, as a verified quote, or null. */
function sentenceQuote(view: TurnView, pattern: (lower: string) => boolean): Evidence | null {
  const found = view.sentences.find((s) => pattern(s.lower));
  const quote = found ? verifiedQuote(view.turn.text, found.text) : null;
  return quote ? { turnIndex: view.turn.index, quote } : null;
}

// ---------------------------------------------------------------------------------------
// Direction: has the call found what it needs to find?

function readDirection(
  call: CallView,
): Pick<ResolutionReading, 'direction' | 'directionMissing' | 'directionTurn'> {
  const { scenario, input } = call;
  const facts = directionFacts(scenario);
  const discovery = buildDiscovery(call);
  const missing = facts
    .filter((f) => input.discovery[f.id]?.status !== 'discovered')
    .map((f) => f.label);
  const evidence: Evidence[] = [];
  for (const fact of facts) {
    const result = discovery.results.find((r) => r.factId === fact.id);
    if (
      result?.status === 'discovered' &&
      result.revealedAtTurn !== null &&
      result.revealingQuestion &&
      evidence.length < 2
    ) {
      evidence.push({ turnIndex: result.revealedAtTurn, quote: result.revealingQuestion });
    }
  }
  const turn = directionTurnIndex(scenario, input.discovery);
  const kind = scenario.hiddenFacts.some((f) => f.importance === 'critical') ? 'critical' : 'key';
  return {
    direction: {
      met: missing.length === 0,
      note:
        missing.length === 0
          ? facts.length === 0
            ? 'There was nothing to find out first.'
            : `Every ${kind} check was made.`
          : `${missing.length === 1 ? 'A' : missing.length} ${kind} check${missing.length === 1 ? ' was' : 's were'} not made.`,
      evidence,
      customerTurn: null,
    },
    directionMissing: missing,
    directionTurn: turn,
  };
}

// ---------------------------------------------------------------------------------------
// Action: something done, after the evidence was in

/** The trainee gave the customer something to try, or did something themselves to put it right. */
function givesAFix(view: TurnView): Evidence | null {
  const own = sentenceQuote(view, (lower) => !lower.endsWith('?') && OWN_FIX.test(lower));
  if (own) return own;
  if (!view.turn.cls.troubleshooting) return null;
  const quote = quoteFor(view.turn, 'troubleshooting');
  return quote ? { turnIndex: view.turn.index, quote } : null;
}

function readAction(
  ctx: CareContext,
  directionTurn: number | null,
): { action: Criterion; actionTurn: number | null } {
  if (ctx.stage === 'closure') {
    // A closure call is about a fix that was made before it. What the call has to do is check it.
    return {
      action: {
        met: true,
        note: 'The fix was made before this call, so the call is about checking it.',
        evidence: [],
        customerTurn: null,
      },
      actionTurn: null,
    };
  }
  if (directionTurn === null) {
    const early = ctx.turns.map(givesAFix).find((e): e is Evidence => e !== null);
    return {
      action: none(
        early
          ? 'A fix was given before the evidence was in, so it was a guess.'
          : 'No fix was given yet.',
      ),
      actionTurn: null,
    };
  }
  for (const view of ctx.turns) {
    if (view.turn.index <= directionTurn) continue;
    const evidence = givesAFix(view);
    if (evidence) {
      return {
        action: {
          met: true,
          note: 'A fix came after the evidence was in.',
          evidence: [evidence],
          customerTurn: null,
        },
        actionTurn: view.turn.index,
      };
    }
  }
  const before = ctx.turns
    .filter((v) => v.turn.index <= directionTurn)
    .map(givesAFix)
    .some((e) => e !== null);
  return {
    action: none(
      before
        ? 'The only fix came before the evidence was in, so it was a guess.'
        : 'No fix was given after the evidence was in.',
    ),
    actionTurn: null,
  };
}

// ---------------------------------------------------------------------------------------
// What the customer said happened

type Result = { index: number; says: 'works' | 'no-change' };

/** The customer's replies after `after` that say whether it worked, in call order. */
function resultsAfter(ctx: CareContext, after: number): Result[] {
  const out: Result[] = [];
  for (const reply of ctx.customer) {
    if (reply.index <= after) continue;
    if (reportsNoProgress(reply.text)) out.push({ index: reply.index, says: 'no-change' });
    else if (reportsWorking(reply.text)) out.push({ index: reply.index, says: 'works' });
  }
  return out;
}

const traineeAt = (ctx: CareContext, index: number): TurnView | undefined =>
  ctx.turns.find((v) => v.turn.index === index);

function readVerification(
  ctx: CareContext,
  action: Criterion,
  actionTurn: number | null,
): Criterion {
  if (!action.met) return none('Nothing had been tried yet, so there was nothing to check.');
  // A closure call has no action turn: the check itself is what is read, from the start of the call.
  const results = resultsAfter(ctx, actionTurn ?? 0).filter((r) => {
    if (actionTurn !== null) return true;
    const asked = traineeAt(ctx, r.index - 1);
    return asked !== undefined && asked.sentences.some((s) => ASKS_RESULT_OR_CHECK(s.lower));
  });
  const last = results[results.length - 1];
  if (!last) {
    const asked = ctx.turns.some(
      (v) =>
        (actionTurn === null || v.turn.index >= actionTurn) &&
        v.sentences.some((s) => ASKS_RESULT_OR_CHECK(s.lower)),
    );
    return none(
      asked
        ? 'The customer never said it worked.'
        : 'The customer was never asked whether it worked.',
    );
  }
  if (last.says === 'no-change') {
    return { ...none('The last thing the customer said was that nothing had changed.') };
  }
  const check = traineeAt(ctx, last.index - 1);
  const evidence =
    (check && sentenceQuote(check, ASKS_RESULT_OR_CHECK)) ||
    (check && givesAFix(check)) ||
    (check ? recordedFirst(check) : null);
  return {
    met: true,
    note: 'The customer said it worked.',
    evidence: evidence ? [evidence] : [],
    customerTurn: last.index,
  };
}

function recordedFirst(view: TurnView): Evidence | null {
  const quote = verifiedQuote(view.turn.text, view.sentences[0]?.text ?? null);
  return quote ? { turnIndex: view.turn.index, quote } : null;
}

// ---------------------------------------------------------------------------------------
// The customer's confirmation: they said it is sorted, or accepted the wrap-up

/** A trainee turn that closes: a wrap-up, a check for anything else, asking to close, or a goodbye. */
export function closesTheCall(view: TurnView): boolean {
  const c = view.turn.cls;
  return (
    c.wrapsUp ||
    c.asksAnythingElse ||
    view.sentences.some((s) => AGREEMENT_CHECK.test(s.lower) || FAREWELL.test(s.lower))
  );
}

function readConfirmation(ctx: CareContext, verification: Criterion): Criterion {
  if (!verification.met || verification.customerTurn === null) {
    return none('The fix had not been confirmed as working yet.');
  }
  const after = ctx.customer.filter((r) => r.index >= (verification.customerTurn as number));
  for (const reply of after) {
    const asked = traineeAt(ctx, reply.index - 1);
    const accepts =
      confirmsResolved(reply.text) ||
      (reply.index > (verification.customerTurn as number) &&
        asked !== undefined &&
        closesTheCall(asked) &&
        customerStance(reply.text) === 'accept');
    if (!accepts) continue;
    // Pushing back afterwards takes the confirmation away.
    const later = after.filter((r) => r.index > reply.index);
    if (later.some((r) => customerStance(r.text) === 'object' || reportsNoProgress(r.text))) {
      return none('The customer pushed back after confirming.');
    }
    const evidence = asked ? (closesTheCall(asked) ? recordedFirst(asked) : null) : null;
    return {
      met: true,
      note: 'The customer confirmed it.',
      evidence: evidence ? [evidence] : [],
      customerTurn: reply.index,
    };
  }
  return none('The customer did not confirm it was sorted.');
}

// ---------------------------------------------------------------------------------------

export function readResolution(call: CallView, ctx: CareContext): ResolutionReading {
  const { direction, directionMissing, directionTurn } = readDirection(call);
  const { action, actionTurn } = readAction(ctx, directionTurn);
  const verification = readVerification(ctx, action, actionTurn);
  const confirmation = readConfirmation(ctx, verification);
  return {
    direction,
    directionMissing,
    directionTurn,
    action,
    actionTurn,
    verification,
    confirmation,
  };
}
