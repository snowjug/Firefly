import type { CoachingReport, Evidence, TunnelVision } from '#shared/domain/report.ts';
import { FACT_WEIGHT, type FactImportance } from '#shared/domain/vocab.ts';
import { IMPORTANCE_WORDS, plainUnexpectedTurn } from './copy.ts';
import type { EvidenceTurn, TurnLookup } from './evidence-model.ts';

// What the report's Tunnel vision section decides, kept out of the component so it can be tested: how
// it begins, which words are the trainee's own and which are the customer's, in what order the
// alternatives come, and what is said when the customer never contradicted the explanation. The
// server only sends it for a pattern (the same explanation followed again and again, against the call
// or with nothing to back it); this decides how that is told, calmly, and never raises it by itself.

export const TUNNEL_VISION_ID = 'tunnel-vision';

/** The sub-headings of the section, in the order it reads. */
export const TUNNEL_PARTS = {
  chosen: 'The explanation you chose',
  why: 'Why it did not hold',
  alternatives: 'Alternatives never explored',
  check: 'A check that would tell them apart',
  question: 'A better question for next time',
} as const;

/** What labels the first of the trainee's quotes, and the ones after it. */
export const SETTLED_LABEL = 'Where you settled on it';
export const KEPT_LABEL = 'Where you kept to it';

/** Said for an explanation that nothing in the call backed, instead of customer words that never contradicted it. */
export const UNSUPPORTED_SENTENCE = 'Nothing the customer told you in the call backed it.';
/** Said for one the customer's words pointed away from, above their replies (and alone when none can be shown). */
export const CONTRADICTED_SENTENCE = 'What the customer said pointed the other way.';

/** Under the section: what this is not, so a short, decisive investigation is never read as this. */
export const TUNNEL_FOOTNOTE =
  'A short investigation that finds decisive evidence is good practice, not tunnel vision. This is only raised when the same explanation was followed again and again.';

/** The one calm sentence the section starts with. */
export function tunnelLead(topic: string): string {
  return `You kept coming back to one explanation (\u201c${topic}\u201d) while the call gave reasons to doubt it.`;
}

export interface Alternative {
  factId: string;
  label: string;
  importance: FactImportance;
  /** "Critical", "Important" or "Helpful": the importance in words. */
  word: string;
}

/** Critical before important before helpful, and the report's own order among equals. */
export function orderedAlternatives(alternatives: TunnelVision['alternatives']): Alternative[] {
  return alternatives
    .map((alternative, order) => ({ alternative, order }))
    .sort(
      (a, b) =>
        FACT_WEIGHT[b.alternative.importance] - FACT_WEIGHT[a.alternative.importance] ||
        a.order - b.order,
    )
    .map(({ alternative }) => ({
      factId: alternative.factId,
      label: plainUnexpectedTurn(alternative.label),
      importance: alternative.importance,
      word: IMPORTANCE_WORDS[alternative.importance],
    }));
}

/** The customer's replies a report names, as the transcript has them: each once, in call order, never a trainee turn. */
export function customerReplies(turns: TurnLookup, indices: readonly number[]): EvidenceTurn[] {
  return [...new Set(indices)]
    .sort((a, b) => a - b)
    .map((index) => turns.get(index))
    .filter((turn): turn is EvidenceTurn => turn?.role === 'customer');
}

export interface TunnelVisionView {
  topic: string;
  lead: string;
  /** Where they settled on it: the first of their words, in call order. Null only for a report with none. */
  settled: Evidence | null;
  /** Where they kept to it: the rest, in call order. */
  kept: Evidence[];
  why: {
    /** The one sentence under "Why it did not hold". */
    sentence: string;
    /** The customer's replies that pointed the other way. Empty unless the customer contradicted it. */
    replies: EvidenceTurn[];
  };
  alternatives: Alternative[];
  check: string;
  betterQuestion: string;
}

export function tunnelVisionView(found: TunnelVision, turns: TurnLookup): TunnelVisionView {
  const [settled = null, ...kept] = found.followed
    .map((evidence, order) => ({ evidence, order }))
    .sort((a, b) => a.evidence.turnIndex - b.evidence.turnIndex || a.order - b.order)
    .map(({ evidence }) => evidence);
  const contradicted = found.basis === 'contradicted';
  return {
    topic: found.topic,
    lead: tunnelLead(found.topic),
    settled,
    kept,
    why: {
      sentence: contradicted ? CONTRADICTED_SENTENCE : UNSUPPORTED_SENTENCE,
      replies: contradicted ? customerReplies(turns, found.customerTurns) : [],
    },
    alternatives: orderedAlternatives(found.alternatives),
    check: plainUnexpectedTurn(found.check),
    betterQuestion: found.betterQuestion,
  };
}

/** True when the report found tunnel vision. Absent and null both mean it did not, and nothing is drawn. */
export const hasTunnelVision = (
  report: CoachingReport,
): report is CoachingReport & { tunnelVision: TunnelVision } =>
  report.tunnelVision !== undefined && report.tunnelVision !== null;
