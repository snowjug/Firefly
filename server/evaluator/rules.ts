import {
  CoachingReportSchema,
  type CoachingReport,
  type DimensionResult,
} from '#shared/domain/report.ts';
import { truncate } from '#shared/domain/text.ts';
import { DIMENSION_IDS, DIMENSIONS, scoreLabel } from '#shared/domain/vocab.ts';
import type { EvaluationInput } from '#server/engine/types.ts';
import { readCall } from './closingCheck.ts';
import { buildImprovements } from './improvements.ts';
import { scoreDimensions, type Outcome } from './dimensions.ts';
import { buildOutcome } from './outcome.ts';
import { buildStrengths } from './strengths.ts';
import { buildSummary } from './summary.ts';
import {
  buildCallView,
  buildCompletion,
  buildCurveball,
  buildDiscovery,
  buildJourney,
  buildNextPractice,
  capScore,
  dimensionSufficiency,
  outcomeSufficiency,
  overallScore,
  phraseContext,
  trainingNote,
  type CallView,
  type Scores,
} from './parts.ts';
import { dimensionGuidance } from './phrasing.ts';
import { conformReport } from './conform.ts';
import { assessRubric } from './rubric.ts';
import { stageGapsOf } from './stage-gaps.ts';
import { detectTunnelVision } from './tunnelVision.ts';

// The rules evaluator: scores the six dimensions from the turn classifications and the recorded
// state events by the explicit rules in docs/care-cbcf-rubric.md, and reads CARE, the customer
// journey milestones and the CBCF status from the transcript (see rubric.ts). It also reads how the
// call ended (resolved, an agreed next step, or unresolved) and whether the trainee kept to one
// explanation against the evidence. It is deterministic: the same input always produces the same
// report (apart from `generatedAt`).

export const EVALUATOR_NAME = 'Firefly rules evaluator';
export const EVALUATOR_VERSION = 'rules-2.1.0';

function judge(call: CallView, outcomes: Outcome[], sparse: boolean): DimensionResult[] {
  const context = phraseContext(call);
  return outcomes.map((outcome): DimensionResult => {
    const score = capScore(outcome.score, outcome.support);
    const note =
      score < outcome.score
        ? ` Capped at ${score}: a higher score needs more quoted evidence.`
        : '';
    return {
      id: outcome.id,
      score,
      label: scoreLabel(score),
      rationale: truncate(`${outcome.rationale}${note}`, 600),
      evidence: outcome.evidence,
      // A short call that reached its outcome scores only the skills it showed (see `outcomeSufficiency`).
      sufficiency: outcomeSufficiency(
        dimensionSufficiency(call, outcome.id),
        sparse,
        outcome.evidence.length > 0,
      ),
      guidance: truncate(
        dimensionGuidance(outcome.id, outcome.gap, { ...context, fact: outcome.fact }),
        500,
      ),
    };
  });
}

function emptyCall(): DimensionResult[] {
  return DIMENSION_IDS.map((id) => ({
    id,
    score: 1,
    label: scoreLabel(1),
    rationale: 'The call ended before you said anything, so there is nothing to score.',
    evidence: [],
    sufficiency: 'insufficient',
    guidance: `Once a call is under way, this looks at: ${DIMENSIONS[id].description}`,
  }));
}

export function evaluateWithRules(
  input: EvaluationInput,
  options: { now?: Date } = {},
): CoachingReport {
  const call = buildCallView(input);
  const reading = readCall(input);
  // How the call ended is read from what happened. A call that reached an outcome is judged on it,
  // however few turns it took. A short one is not short of evidence for being brief, and a skill it
  // gave no evidence for is left out of the signal.
  const reached = reading.outcome !== 'unresolved' && call.turns.length > 0;
  const completion = buildCompletion(call, reading.outcome);
  const sparse = reached && completion.evidence !== 'sufficient';
  const discovery = buildDiscovery(call);
  const rubric = assessRubric(call, discovery);

  const nothingSaid = call.turns.length === 0;
  const outcomes = nothingSaid ? [] : scoreDimensions(call, discovery);
  const dimensions = nothingSaid ? emptyCall() : judge(call, outcomes, sparse);
  const scores = Object.fromEntries(dimensions.map((d) => [d.id, d.score])) as Scores;
  const scored = sparse
    ? dimensions.filter((d) => d.sufficiency !== 'insufficient').map((d) => d.id)
    : undefined;
  const overall = overallScore(scores, completion.evidence, scored);

  const strengths = nothingSaid ? [] : buildStrengths(call, discovery, scores);
  const improvements = nothingSaid
    ? []
    : buildImprovements(
        call,
        discovery,
        scores,
        completion.evidence,
        outcomes,
        stageGapsOf(rubric.assessment),
      );

  const report = CoachingReportSchema.parse({
    version: 2,
    generatedAt: (options.now ?? new Date()).toISOString(),
    evaluator: {
      kind: 'rules',
      name: EVALUATOR_NAME,
      version: EVALUATOR_VERSION,
      providerLabel: input.provider.label,
    },
    completion,
    summary: {
      overall: buildSummary({
        call,
        completion,
        discovery,
        strengths,
        improvements,
        outcome: reading.outcome,
      }),
      overallScore: overall,
      ...(scored && scored.length > 0 && scored.length < DIMENSION_IDS.length
        ? { scoredSkills: scored.length }
        : {}),
      coachingFocus: [...new Set(input.scenario.coachingFocus)],
    },
    dimensions,
    care: rubric.care,
    cbcf: rubric.cbcf,
    outcome: buildOutcome(reading),
    tunnelVision: nothingSaid ? null : detectTunnelVision(call, rubric.assessment.context),
    strengths: strengths.map((s) => s.item),
    improvements: improvements.map((i) => i.item),
    discovery,
    journey: { ...buildJourney(call), milestones: rubric.milestones },
    curveball: buildCurveball(call),
    nextPractice: buildNextPractice(call, scores, overall, discovery, undefined, scored),
    trainingNote: trainingNote(EVALUATOR_NAME),
  });
  // The last step: word budgets, and every quote checked against the turn it cites.
  return CoachingReportSchema.parse(conformReport(report, { turns: input.turns }));
}
