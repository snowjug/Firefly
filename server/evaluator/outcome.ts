import type {
  CoachingReport,
  OutcomeCriterion,
  OutcomeCriterionId,
} from '#shared/domain/report.ts';
import { truncate } from '#shared/domain/text.ts';
import type { EvaluationInput, ReadOutcome } from '#server/engine/types.ts';
import { buildCareContext } from './care/context.ts';
import { readCall, type CallReading, type Detail } from './closingCheck.ts';
import type { Criterion } from './resolution.ts';
import { buildCallView, joinPhrases } from './parts.ts';
import { detectTunnelVision } from './tunnelVision.ts';

// How the call ended, for the report: the three outcomes and what each needs, with the words that
// show every answer. It is built from the same reading the closing check gives the call screen, so
// what the trainee saw at "Ready to close?" and what the report says never disagree.

type Outcome = NonNullable<CoachingReport['outcome']>;

/** What the report may hold: the sentence for a missing step, and the note under a criterion. */
const MISSING_MAX = 200;
const NOTE_MAX = 200;

const LABELS: Record<OutcomeCriterionId, string> = {
  direction: 'The evidence supports the direction',
  action: 'An appropriate action followed the evidence',
  verification: 'The result was checked and it worked',
  confirmation: 'The customer confirmed it',
  'next-action': 'A next action was stated',
  owner: 'An owner was stated',
  'follow-up': 'A time for the next update was given',
  accepted: 'The customer accepted the plan',
};

const NOT_STATED: Partial<Record<OutcomeCriterionId, string>> = {
  'next-action': 'No next action was stated.',
  owner: 'No owner was stated.',
  'follow-up': 'No time for the next update was given.',
  accepted: 'The customer did not accept the plan.',
};

function fromCriterion(id: OutcomeCriterionId, c: Criterion): OutcomeCriterion {
  return {
    id,
    label: LABELS[id],
    met: c.met,
    note: c.note === null ? null : truncate(c.note, NOTE_MAX),
    evidence: c.evidence.slice(0, 2),
    customerTurn: c.customerTurn,
  };
}

function fromDetail(id: OutcomeCriterionId, d: Detail): OutcomeCriterion {
  return {
    id,
    label: LABELS[id],
    met: d.met,
    note: d.met ? null : (NOT_STATED[id] ?? null),
    evidence: d.evidence.slice(0, 2),
    customerTurn: d.customerTurn,
  };
}

/** What stood between the call and the next outcome up, nearest path first. */
function missingOf(reading: CallReading, resolved: OutcomeCriterion[], agreed: OutcomeCriterion[]) {
  const { resolution: r } = reading;
  const out: string[] = [];
  if (reading.outcome === 'resolved') return out;
  if (!r.direction.met) {
    const labels = r.directionMissing.map((l) => `“${l}”`);
    out.push(
      labels.length > 0
        ? `A critical check was not made: ${joinPhrases(labels)}.`
        : 'A critical check was not made.',
    );
  }
  if (reading.outcome === 'agreed-next-step') {
    for (const c of resolved) if (!c.met && c.id !== 'direction' && c.note) out.push(c.note);
    return out;
  }
  for (const c of agreed) if (!c.met && c.id !== 'direction' && c.note) out.push(c.note);
  // A fix that never got as far as the customer's confirmation is worth saying even when no plan was agreed.
  for (const c of resolved) {
    if (!c.met && c.id !== 'direction' && c.id !== 'action' && c.note && r.action.met) {
      out.push(c.note);
    }
  }
  return out;
}

/** One sentence for a call that did not get as far as an agreed next step, said for what was nearest. */
function unresolvedSummary(reading: CallReading): string {
  const { resolution: r, statements: s } = reading;
  if (!r.direction.met) {
    return 'Unresolved: a critical check was not made, so the evidence did not yet support a direction.';
  }
  if (r.action.met && !r.verification.met) {
    return 'Unresolved: the evidence supported a direction and a fix was tried, but the customer did not say it worked.';
  }
  if (r.verification.met && !r.confirmation.met) {
    return 'Unresolved: the fix worked, but the customer did not confirm it was sorted.';
  }
  if (s.plan.met || s.owner.met || s.updateTime.met) {
    return 'Unresolved: the evidence supported a direction, but the customer did not accept the plan.';
  }
  return 'Unresolved: the evidence supported a direction, but no fix or agreed next step followed.';
}

const SUMMARIES: Record<'resolved' | 'agreed-next-step', string> = {
  resolved:
    'Resolved: the fix followed the evidence, the result was checked, and the customer confirmed it.',
  'agreed-next-step':
    'Agreed next step: the evidence supported the direction, and the customer accepted the owner, the next action and the follow-up. The problem itself was not yet fixed and checked.',
};

/** The outcome section of the report. */
export function buildOutcome(reading: CallReading): Outcome {
  const { resolution: r, statements: s } = reading;
  const resolved = [
    fromCriterion('direction', r.direction),
    fromCriterion('action', r.action),
    fromCriterion('verification', r.verification),
    fromCriterion('confirmation', r.confirmation),
  ];
  const agreed = [
    fromCriterion('direction', r.direction),
    fromDetail('next-action', s.plan),
    fromDetail('owner', s.owner),
    fromDetail('follow-up', s.updateTime),
    fromDetail('accepted', s.agreement),
  ];
  const missing = missingOf(reading, resolved, agreed)
    .slice(0, 6)
    .map((line) => truncate(line, MISSING_MAX));
  const summary =
    reading.outcome === 'unresolved' ? unresolvedSummary(reading) : SUMMARIES[reading.outcome];
  return { status: reading.outcome, summary, resolved, agreed, missing };
}

/**
 * What a model that writes the coaching is told about the call: how it ended, and whether the trainee
 * kept to one idea. Both come from the rules, so what the model writes can agree with them.
 */
export function readForModel(input: EvaluationInput): ReadOutcome {
  const reading = readCall(input);
  const call = buildCallView(input);
  const found = call.turns.length === 0 ? null : detectTunnelVision(call, buildCareContext(call));
  return {
    status: reading.outcome,
    missing: buildOutcome(reading).missing,
    tunnelVision: found?.topic ?? null,
  };
}
