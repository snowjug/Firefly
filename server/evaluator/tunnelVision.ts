import type { Evidence, TunnelVision } from '#shared/domain/report.ts';
import type { HiddenFact } from '#shared/domain/scenario.ts';
import { directionReached } from '#server/engine/direction.ts';
import type { CareContext, TurnView } from './care/context.ts';
import { FIRST_PERSON_COMMIT, TIME_REF, UPDATE_ACTION, WE_COMMIT } from './care/lexicon.ts';
import { reportsNoProgress } from './customerStance.ts';
import { verifiedQuote, type CallView } from './parts.ts';

// Tunnel vision: the trainee kept to one explanation after the call had given them reason to doubt
// it, and never asked about the other things that could have been going on. It is read from the
// transcript by rules, and it is meant to be hard to earn:
//
//   - the explanation has to be something the trainee put forward as the cause, not a topic they
//     asked about;
//   - it has to come back in at least three of their turns (four, when nothing the customer said
//     pointed the other way);
//   - the call has to have given a reason to doubt it: the customer said it was not so, or said
//     what was tried did not help, and the trainee carried on with it afterwards, or nothing in the
//     case supports it at all;
//   - a relevant alternative (a critical or important fact) has to have been left unexplored;
//   - and none of it counts when the trainee found the evidence that settles the case, when the
//     explanation is one the case itself supports, or when the investigation was short.
//
// A concise investigation that reaches decisive evidence is good practice, not tunnel vision, and a
// trainee is never asked to walk every troubleshooting path.

/** Fewest trainee turns in the whole call before a pattern can be read from it. */
const MIN_CALL_TURNS = 4;
/** Fewest trainee turns that come back to the explanation, the first one included. */
const MIN_FOLLOWED = 3;
/** The same, when nothing the customer said contradicts it. */
const MIN_FOLLOWED_UNSUPPORTED = 4;

// Words that say nothing about what the explanation is.
const GENERIC = new Set(
  `the and are was were has have had not can will would should could might may because from into onto
  also very really quite still then than when what which where there their they them here about think
  know need want let see try check please thanks thank sorry okay just like with that this your you
  problem problems issue issues thing things cause caused reason something probably likely maybe
  perhaps sound sounds look looks seem seems error errors working work fine normal user users some
  any one two its isn't doesn't don't way kind sort bit lot much many more most less little being
  doing going getting having making taking coming using trying seeing looking now today tonight again
  already even ever always never sometimes often well good bad great back away out off over under down
  only same other another different new old question questions point idea suggestion answer start step
  steps plan option options case time day days week weeks minute minutes hour hours`
    .split(/\s+/)
    .filter(Boolean),
);

const stem = (word: string): string => {
  if (word.length > 5 && word.endsWith('ing')) return word.slice(0, -3);
  if (word.length > 4 && (word.endsWith('ed') || word.endsWith('es'))) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
};

/** The words that could name an explanation: three letters or more (VPN, DNS), no common words. */
function wordsOf(text: string): string[] {
  const found = text.toLowerCase().match(/[a-z][a-z0-9]{2,}/g) ?? [];
  return found.filter((w) => !GENERIC.has(w)).map(stem);
}

// What the trainee says when they put something forward as the cause. "It's", "this is" and "that's"
// only count before a noun phrase ("it's the VPN", "that is probably a certificate problem"), and
// "I think" only before it, this, that or the.
const LEAD =
  /\b(?:(?:it(?:'s| is)|this is|that(?:'s| is))(?= (?:probably |likely |most likely |definitely |clearly )?(?:the|a|an|your|due|caused|because|related)\b)|(?:the )?(?:cause|reason|problem|issue) (?:is|was|here is)|(?:it |this |that )?(?:sounds|looks|seems) like|i think (?=(?:it|this|that|the|there)\b)|probably (?:the|a|an|your|because|caused)|most likely|must be|has to be|could be|might be|may be|caused by|due to|because of|down to|related to|could (?:it|this|that) be|might (?:it|this|that) be|is it (?:the|a|an|your|because|possible)|do you think (?:it(?:'s| is)|this is|that(?:'s| is)))\b/i;

// A sentence that is the trainee committing to do something is not a theory about the cause.
const COMMITTING = (lower: string): boolean =>
  FIRST_PERSON_COMMIT.test(lower) ||
  WE_COMMIT.test(lower) ||
  UPDATE_ACTION.test(lower) ||
  TIME_REF.test(lower);

interface Theory {
  view: TurnView;
  /** The words that name it, stemmed. */
  words: string[];
  /** The first of them as the trainee wrote it. */
  shown: string;
}

/** The theories the trainee put forward, in call order: one per sentence that names a cause. */
function theoriesIn(ctx: CareContext): Theory[] {
  const out: Theory[] = [];
  for (const view of ctx.turns) {
    for (const sentence of view.sentences) {
      if (COMMITTING(sentence.lower)) continue;
      const lead = LEAD.exec(sentence.text);
      if (!lead) continue;
      // What follows the lead, up to where the trainee moves on to something else.
      const rest = sentence.text
        .slice(lead.index + lead[0].length)
        .split(/[,;:]|\b(?:so|and|but|which|because|since|while|then)\b/i)[0] as string;
      const raw = (rest.match(/[A-Za-z][A-Za-z0-9]{2,}/g) ?? []).filter(
        (w) => !GENERIC.has(w.toLowerCase()),
      );
      const words = [...new Set(raw.slice(0, 3).map((w) => stem(w.toLowerCase())))];
      const shown = raw[0];
      if (words.length === 0 || !shown) continue;
      out.push({ view, words, shown });
    }
  }
  return out;
}

/** Whether a turn comes back to the explanation: it uses one of the words that name it. */
const followsIn = (view: TurnView, words: string[]): boolean =>
  view.sentences.some((s) => wordsOf(s.text).some((w) => words.includes(w)));

// The customer saying that it is not so.
const NEGATING = /\b(?:not|never|no|none|neither|nor|without|n't|isn'?t|aren'?t|don'?t|doesn'?t)\b/;

// ---------------------------------------------------------------------------------------

/** Words the scenario itself is made of, which every explanation would share. */
function scenarioWords(call: CallView): Set<string> {
  const { scenario } = call;
  return new Set(
    wordsOf(
      [
        scenario.title,
        scenario.environment.product,
        scenario.persona.name,
        scenario.persona.organisation,
      ].join(' '),
    ),
  );
}

function factWords(fact: HiddenFact): Set<string> {
  return new Set(
    wordsOf(
      [
        fact.label,
        fact.statement,
        fact.partialStatement ?? '',
        fact.hint ?? '',
        fact.betterQuestion,
        ...(fact.cues ?? []),
      ].join(' '),
    ),
  );
}

/** The topics the trainee asked about, which a fact they never asked about has no claim to. */
function askedTopics(call: CallView): Set<string> {
  return new Set(call.turns.flatMap((t) => t.cls.discoveryIntents));
}

const IMPORTANCE_RANK = { critical: 0, important: 1, helpful: 2 } as const;

/** Relevant things the call never explored: critical or important facts nobody found or asked after. */
function unexplored(call: CallView): HiddenFact[] {
  const asked = askedTopics(call);
  return call.scenario.hiddenFacts
    .filter((f) => f.importance !== 'helpful')
    .filter((f) => call.input.discovery[f.id] === undefined)
    .filter((f) => ![...f.intents, ...(f.partialIntents ?? [])].some((i) => asked.has(i)))
    .sort((a, b) => IMPORTANCE_RANK[a.importance] - IMPORTANCE_RANK[b.importance]);
}

/** Whether the case itself supports the explanation: it names something a critical or important fact, or a fact found, is about. */
function supportedByTheCase(call: CallView, words: string[]): boolean {
  return call.scenario.hiddenFacts.some((fact) => {
    const found = call.input.discovery[fact.id] !== undefined;
    if (fact.importance === 'helpful' && !found) return false;
    const about = factWords(fact);
    return words.some((w) => about.has(w));
  });
}

interface Reading {
  theory: Theory;
  followed: TurnView[];
  contradicting: number[];
  /** A turn that came back to the explanation after the customer had said it was not so. */
  persisted: boolean;
}

function readTheory(ctx: CareContext, theory: Theory, ownWords: string[]): Reading {
  const followed = ctx.turns.filter(
    (v) => v.turn.index >= theory.view.turn.index && followsIn(v, ownWords),
  );
  const contradicting: number[] = [];
  for (const view of followed) {
    const reply = ctx.customer.find((r) => r.index === view.turn.index + 1);
    if (!reply) continue;
    const negates = reply.text
      .split(/(?<=[.!?])\s+/)
      .some((s) => wordsOf(s).some((w) => ownWords.includes(w)) && NEGATING.test(s.toLowerCase()));
    if (reportsNoProgress(reply.text) || negates) contradicting.push(reply.index);
  }
  const first = contradicting[0];
  return {
    theory,
    followed,
    contradicting,
    persisted: first !== undefined && followed.some((v) => v.turn.index > first),
  };
}

/** The trainee's sentence that comes back to the explanation, as a verified quote. */
function quoteOf(view: TurnView, words: string[]): Evidence | null {
  const sentence = view.sentences.find((s) => wordsOf(s.text).some((w) => words.includes(w)));
  const quote = sentence ? verifiedQuote(view.turn.text, sentence.text) : null;
  return quote ? { turnIndex: view.turn.index, quote } : null;
}

/**
 * The tunnel vision in the call, or null. Pure: the same call always gives the same answer, and no
 * model is asked.
 */
export function detectTunnelVision(call: CallView, ctx: CareContext): TunnelVision | null {
  if (call.turns.length < MIN_CALL_TURNS) return null;
  // The evidence that settles the case was found: a short, decisive investigation is not this.
  if (directionReached(call.scenario, call.input.discovery)) return null;

  const alternatives = unexplored(call);
  if (alternatives.length === 0) return null;

  const common = scenarioWords(call);
  let best: Reading | null = null;
  for (const theory of theoriesIn(ctx)) {
    const words = theory.words.filter((w) => !common.has(w));
    if (words.length === 0) continue;
    if (supportedByTheCase(call, words)) continue;
    const reading = readTheory(ctx, theory, words);
    const needed = reading.contradicting.length > 0 ? MIN_FOLLOWED : MIN_FOLLOWED_UNSUPPORTED;
    if (reading.followed.length < needed) continue;
    // Contradicted, and the trainee carried on: that is the pattern. Not contradicted, it takes
    // one more turn of it.
    if (reading.contradicting.length > 0 && !reading.persisted) continue;
    if (!best || reading.followed.length > best.followed.length) best = reading;
  }
  if (!best) return null;

  const words = best.theory.words.filter((w) => !common.has(w));
  const followed = best.followed
    .map((view) => quoteOf(view, words))
    .filter((e): e is Evidence => e !== null)
    .slice(0, 4);
  if (followed.length === 0) return null;

  const top = alternatives.slice(0, 3);
  const topic = best.theory.shown.slice(0, 60);
  const first = top[0] as HiddenFact;
  return {
    topic,
    followed,
    basis: best.contradicting.length > 0 ? 'contradicted' : 'unsupported',
    customerTurns: best.contradicting.slice(0, 3),
    alternatives: top.map((f) => ({ factId: f.id, label: f.label, importance: f.importance })),
    check:
      `Find out whether this holds: ${first.label}. If it does, it competes with “${topic}”, so rule it in or out before another step aimed at “${topic}”.`.slice(
        0,
        300,
      ),
    betterQuestion: first.betterQuestion,
  };
}
