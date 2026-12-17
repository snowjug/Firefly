import type {
  CoachingReport,
  Evidence,
  OutcomeCriterion,
  OutcomeCriterionId,
  OutcomeReport,
} from '#shared/domain/report.ts';
import { CALL_OUTCOME_LABELS, type CallOutcome } from '#shared/domain/vocab.ts';
import type { BadgeTone, IconName } from '../../design/index.ts';
import { plainUnexpectedTurn } from './copy.ts';
import { verifiedEvidence, type EvidenceTurn, type TurnLookup } from './evidence-model.ts';

// What the report's Outcome section decides, kept out of the component so it can be tested: how the
// call ended and how that is shown, which two checklists there are and in what order, which badge
// each step has, and which words stand behind it. The server judges the outcome from what happened in
// the call and never from how long it was; nothing here reads a length.

export const OUTCOME_ID = 'outcome';

/**
 * How each outcome is drawn: an icon and its words, never a colour alone, and a tone that stays calm
 * for all three. It is coaching and not a grade, so "Unresolved" is neutral, not a warning.
 */
const LOOK: Record<CallOutcome, { tone: BadgeTone; icon: IconName }> = {
  resolved: { tone: 'success', icon: 'check-circle' },
  'agreed-next-step': { tone: 'info', icon: 'arrow-right' },
  unresolved: { tone: 'neutral', icon: 'clock' },
};

export interface OutcomeBadge {
  tone: BadgeTone;
  icon: IconName;
  /** "Resolved", "Agreed next step" or "Unresolved". */
  label: string;
}

export function outcomeBadge(status: CallOutcome): OutcomeBadge {
  return { ...LOOK[status], label: CALL_OUTCOME_LABELS[status].label };
}

/** The two checklists, in the order the page shows them. */
export const OUTCOME_GROUPS = [
  { id: 'resolve', title: 'To resolve it' },
  { id: 'agree', title: 'To agree a next step' },
] as const;
export type OutcomeGroupId = (typeof OUTCOME_GROUPS)[number]['id'];

/** The steps of each checklist, in the order a call takes them. Whatever else a report names follows, as sent. */
const ORDER: Record<OutcomeGroupId, readonly OutcomeCriterionId[]> = {
  resolve: ['direction', 'action', 'verification', 'confirmation'],
  agree: ['direction', 'next-action', 'owner', 'follow-up', 'accepted'],
};

export const MISSING_TITLE = 'What was missing';

/** Said for an agreed next step and for a call not yet agreed, so a good direction is not mistaken for a fix. */
export const RIGHT_TRACK =
  'Being on the right track does not mean the issue is solved. It can justify an agreed next step.';

/** The words of a step's badge: an icon goes with each, so neither is read from colour. */
export const CRITERION_WORDS = { met: 'Done', unmet: 'Not reached' } as const;

/** A checklist in the order of its steps, each step once. A step this page does not know follows the rest. */
export function orderedCriteria(
  criteria: readonly OutcomeCriterion[],
  group: OutcomeGroupId,
): OutcomeCriterion[] {
  const order = ORDER[group];
  const rank = (id: OutcomeCriterionId) => {
    const at = order.indexOf(id);
    return at === -1 ? order.length : at;
  };
  return criteria
    .filter((criterion, at) => criteria.findIndex((other) => other.id === criterion.id) === at)
    .map((criterion, position) => ({ criterion, position }))
    .sort((a, b) => rank(a.criterion.id) - rank(b.criterion.id) || a.position - b.position)
    .map(({ criterion }) => criterion);
}

export interface CriterionView {
  id: OutcomeCriterionId;
  label: string;
  met: boolean;
  /** The badge's word: "Done" or "Not reached". */
  word: string;
  /** What the evaluator says about it, when it says anything. */
  note: string | null;
  /**
   * The trainee's words that back it: the ones the transcript confirms. When it confirms none of the
   * ones named, one of them stays so the page says "Insufficient evidence" and shows no words.
   */
  quotes: Evidence[];
  /** What the customer said that shows it, from the transcript, when the report names that turn. */
  reply: EvidenceTurn | null;
  /** There is something to show behind "Show details". */
  hasDetails: boolean;
}

const text = (value: string | null | undefined): string | null => {
  const plain = value ? plainUnexpectedTurn(value).trim() : '';
  return plain === '' ? null : plain;
};

export function criterionView(criterion: OutcomeCriterion, turns: TurnLookup): CriterionView {
  const confirmed = verifiedEvidence(turns, criterion.evidence);
  const quotes = confirmed.length > 0 ? confirmed : criterion.evidence.slice(0, 1);
  const turn = criterion.customerTurn === null ? undefined : turns.get(criterion.customerTurn);
  const reply = turn?.role === 'customer' ? turn : null;
  return {
    id: criterion.id,
    label: text(criterion.label) ?? criterion.id,
    met: criterion.met,
    word: criterion.met ? CRITERION_WORDS.met : CRITERION_WORDS.unmet,
    note: text(criterion.note),
    quotes,
    reply,
    hasDetails: quotes.length > 0 || reply !== null,
  };
}

export interface OutcomeGroupView {
  id: OutcomeGroupId;
  title: string;
  criteria: CriterionView[];
  /** How many steps are done, for the line under the title: "2 of 4 done". */
  met: number;
}

export interface OutcomeView {
  status: CallOutcome;
  badge: OutcomeBadge;
  /** The evaluator's sentence about how the call ended. */
  summary: string;
  /** The two checklists; one that has no steps is left out. */
  groups: OutcomeGroupView[];
  /** What stood in the way, as plain sentences. Empty for a resolution. */
  missing: string[];
  /** The calm line for a call that is not resolved, or null. */
  reminder: string | null;
}

export function outcomeView(outcome: OutcomeReport, turns: TurnLookup): OutcomeView {
  const lists: Record<OutcomeGroupId, OutcomeCriterion[]> = {
    resolve: outcome.resolved,
    agree: outcome.agreed,
  };
  const groups = OUTCOME_GROUPS.map(({ id, title }): OutcomeGroupView => {
    const criteria = orderedCriteria(lists[id], id).map((c) => criterionView(c, turns));
    return { id, title, criteria, met: criteria.filter((c) => c.met).length };
  }).filter((group) => group.criteria.length > 0);
  return {
    status: outcome.status,
    badge: outcomeBadge(outcome.status),
    summary: text(outcome.summary) ?? CALL_OUTCOME_LABELS[outcome.status].description,
    groups,
    missing: outcome.missing.map(text).filter((line): line is string => line !== null),
    reminder: outcome.status === 'resolved' ? null : RIGHT_TRACK,
  };
}

/** True when the report says how the call ended. A report saved before outcomes were read does not. */
export const hasOutcome = (
  report: CoachingReport,
): report is CoachingReport & { outcome: OutcomeReport } => report.outcome !== undefined;
