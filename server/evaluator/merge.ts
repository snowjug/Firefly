import type { TurnClassification } from '#shared/domain/classification.ts';
import {
  CoachingReportSchema,
  type CoachingReport,
  type DimensionResult,
  type EvaluationDraft,
  type Evidence,
  type ImprovementItem,
  type StrengthItem,
} from '#shared/domain/report.ts';
import { sanitizeModelText, truncate } from '#shared/domain/text.ts';
import { DIMENSION_IDS, DIMENSIONS, scoreLabel, type DimensionId } from '#shared/domain/vocab.ts';
import type { EvaluationInput } from '#server/engine/types.ts';
import {
  addEvidence,
  buildCallView,
  buildCompletion,
  buildCurveball,
  buildDiscovery,
  buildJourney,
  buildNextPractice,
  capScore,
  dimensionSufficiency,
  discoverySentence,
  outcomeSufficiency,
  overallScore,
  phraseContext,
  plural,
  properNouns,
  trainingNote,
  verifiedQuote,
  worseOf,
  type CallView,
  type Scores,
  type Sufficiency,
  type TraineeTurn,
} from './parts.ts';
import { readCall } from './closingCheck.ts';
import { buildOutcome } from './outcome.ts';
import { detectTunnelVision } from './tunnelVision.ts';
import { withoutRawMoodNumbers } from './mood.ts';
import { withoutCbcfMentions } from './cbcf-mapping.ts';
import { conformReport } from './conform.ts';
import { assessRubric } from './rubric.ts';
import { BUDGETS, fitWords, wordCount } from './words.ts';
import {
  improvementText,
  lowerLabel,
  modelImprovementTitle,
  modelStrengthTitle,
  strengthText,
  type ImprovementKind,
  type StrengthKind,
} from './phrasing.ts';

// Merges a model-written judgement (EvaluationDraft) with everything that is computed in code.
// The model supplies scores, rationales, evidence and coaching text. This module checks every
// quote against the trainee turn it cites, keeps scores honest (a 4 needs one verified quote, a 5
// needs two), and builds discovery, journey, curveball, completion and the next-practice
// difficulty itself, so a model can never change a number the engine recorded.

/** The draft cannot be repaired. The message is safe to show to a user. */
export class EvaluationDraftError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EvaluationDraftError';
  }
}

export interface MergeMeta {
  name: string;
  version: string;
  providerLabel: string;
}

export interface MergeResult {
  report: CoachingReport;
  warnings: string[];
}

type DraftDimension = EvaluationDraft['dimensions'][number];

const MAX_MODEL_QUOTE = 240;
const isDimension = (value: unknown): value is DimensionId =>
  typeof value === 'string' && (DIMENSION_IDS as readonly string[]).includes(value);
const isSufficiency = (value: unknown): value is Sufficiency =>
  value === 'sufficient' || value === 'limited' || value === 'insufficient';

function pickDimensions(draft: EvaluationDraft): Map<DimensionId, DraftDimension> {
  const byId = new Map<DimensionId, DraftDimension>();
  for (const d of draft.dimensions ?? []) {
    if (!d || !isDimension(d.id) || !Number.isFinite(d.score)) continue;
    if (byId.has(d.id)) {
      throw new EvaluationDraftError(
        'The model scored the same skill area more than once, so its evaluation could not be used.',
      );
    }
    byId.set(d.id, d);
  }
  if (byId.size < DIMENSION_IDS.length) {
    throw new EvaluationDraftError(
      'The model did not score all six skill areas, so its evaluation could not be used.',
    );
  }
  return byId;
}

/** A verified citation, or the reason it was rejected. */
function checkCitation(call: CallView, turnIndex: unknown, quote: unknown): Evidence | string {
  if (typeof turnIndex !== 'number' || !Number.isInteger(turnIndex))
    return 'no valid turn was cited';
  if (!call.byIndex.has(turnIndex)) return `turn ${turnIndex} is not a trainee turn`;
  const turn = call.byIndex.get(turnIndex) as TraineeTurn;
  const verified =
    typeof quote === 'string' ? verifiedQuote(turn.text, quote, MAX_MODEL_QUOTE) : null;
  return verified ? { turnIndex, quote: verified } : `the quote is not in turn ${turnIndex}`;
}

/** Model text, cleaned of markup and cut to the report's limit; `fallback` when nothing is left. */
function cleanText(
  text: unknown,
  max: number,
  fallback = '',
): { text: string; scrubbed: boolean; cbcfDropped: boolean } {
  const cleaned = typeof text === 'string' ? sanitizeModelText(text, max) : '';
  // Raw 0-100 values of the customer's state mean nothing to a trainee: such a sentence is dropped.
  const noNumbers = withoutRawMoodNumbers(cleaned);
  // CBCF is not mapped, so a model has nothing true to say about it.
  const scrubbed = withoutCbcfMentions(noNumbers);
  return {
    text: scrubbed.length > 0 ? scrubbed : fallback,
    scrubbed: noNumbers !== cleaned,
    cbcfDropped: scrubbed !== noNumbers,
  };
}

function strengthKindFor(dimension: DimensionId, c: TurnClassification): StrengthKind | null {
  switch (dimension) {
    case 'opening-rapport':
      return c.introduces ? 'introduction' : null;
    case 'empathy-deescalation':
      return c.empathy === 'specific'
        ? 'empathy-specific'
        : c.acknowledgesImpact
          ? 'impact-acknowledged'
          : null;
    case 'clarity':
      return c.summarises
        ? 'summary'
        : c.jargon === 'explained'
          ? 'jargon-explained'
          : c.correctsAssumption
            ? 'corrects-assumption'
            : null;
    case 'ownership-next-steps':
      return c.ownership === 'clear'
        ? 'ownership-clear'
        : c.nextSteps === 'specific'
          ? 'next-steps-specific'
          : c.promise === 'realistic'
            ? 'promise-realistic'
            : null;
    case 'closing':
      return c.summarises || c.wrapsUp
        ? 'recap'
        : c.confirmsNextContact
          ? 'next-contact'
          : c.asksAnythingElse
            ? 'anything-else'
            : null;
    default:
      return null;
  }
}

function improvementKindFor(dimension: DimensionId, c: TurnClassification): ImprovementKind | null {
  switch (dimension) {
    case 'empathy-deescalation':
      return c.blame ? 'blame' : c.dismissive ? 'dismissive' : null;
    case 'clarity':
      return c.jargon === 'unexplained' ? 'jargon' : null;
    case 'ownership-next-steps':
      return c.promise === 'unverified'
        ? 'unverified-promise'
        : c.ownership === 'vague'
          ? 'vague-ownership'
          : c.nextSteps === 'vague'
            ? 'vague-next-steps'
            : null;
    case 'scoping-discovery':
      return c.troubleshooting ? 'premature-troubleshooting' : null;
    default:
      return null;
  }
}

function strengthTitle(
  call: CallView,
  discovery: CoachingReport['discovery'],
  dimension: DimensionId,
  turn: TraineeTurn,
): string {
  if (dimension === 'scoping-discovery') {
    const found = discovery.results.find(
      (r) =>
        r.status === 'discovered' && r.revealedAtTurn === turn.index && r.importance !== 'helpful',
    );
    if (found) {
      return strengthText('discovery', {
        name: call.name,
        factLabel: lowerLabel(found.label, properNouns(call.scenario)),
        importance: found.importance,
      }).title;
    }
  }
  const kind = strengthKindFor(dimension, turn.cls);
  return kind ? strengthText(kind, { name: call.name }).title : modelStrengthTitle(dimension);
}

function improvementTitle(
  call: CallView,
  dimension: DimensionId,
  turn: TraineeTurn | undefined,
  quote: string | null,
): string {
  const kind = turn ? improvementKindFor(dimension, turn.cls) : null;
  if (kind) return improvementText(kind, phraseContext(call, turn?.index), { quote }).title;
  return modelImprovementTitle(dimension, quote !== null);
}

export function mergeModelDraft(
  draft: EvaluationDraft,
  input: EvaluationInput,
  meta: MergeMeta,
  options: { now?: Date } = {},
): MergeResult {
  const call = buildCallView(input);
  const warnings: string[] = [];
  const drafted = pickDimensions(draft);
  // How the call ended is read from the transcript, never from the model. A call that reached an
  // outcome is judged on it however few turns it took. A short one is not short of evidence for being
  // brief, and a skill it gave no evidence for is left out of the signal.
  const reading = readCall(input);
  const reached = reading.outcome !== 'unresolved' && call.turns.length > 0;
  const completion = buildCompletion(call, reading.outcome);
  const sparse = reached && completion.evidence !== 'sufficient';
  const discovery = buildDiscovery(call);

  const clean = (text: unknown, max: number, what: string, fallback = ''): string => {
    const result = cleanText(text, max, fallback);
    if (result.scrubbed)
      warnings.push(`${what}: dropped a sentence that gave a raw score for the customer's mood.`);
    if (result.cbcfDropped) warnings.push(`${what}: dropped a sentence that named CBCF.`);
    return result.text;
  };

  const dimensions = DIMENSION_IDS.map((id): DimensionResult => {
    const d = drafted.get(id) as DraftDimension;
    const label = DIMENSIONS[id].label;

    const evidence: Evidence[] = [];
    for (const item of d.evidence ?? []) {
      const checked = checkCitation(call, item?.turnIndex, item?.quote);
      if (typeof checked === 'string') warnings.push(`${label}: dropped a quote (${checked}).`);
      else addEvidence(evidence, checked);
    }
    const kept = evidence.slice(0, 4).sort((a, b) => a.turnIndex - b.turnIndex);

    const given = Math.round(d.score);
    const score = Math.min(5, Math.max(1, given));
    if (score !== d.score) warnings.push(`${label}: score ${d.score} was adjusted to ${score}.`);
    const capped = capScore(score, kept.length);
    if (capped < score) {
      warnings.push(
        `${label}: score lowered from ${score} to ${capped} because it had too little verified evidence.`,
      );
    }

    const baseline = outcomeSufficiency(dimensionSufficiency(call, id), sparse, kept.length > 0);
    let sufficiency = isSufficiency(d.sufficiency) ? worseOf(d.sufficiency, baseline) : baseline;
    if ((d.evidence?.length ?? 0) > 0 && kept.length === 0 && sufficiency === 'sufficient') {
      sufficiency = 'limited';
    }

    return {
      id,
      score: capped,
      label: scoreLabel(capped),
      rationale: clean(
        d.rationale,
        600,
        `${label} rationale`,
        `Scored ${capped} of 5 from the transcript.`,
      ),
      evidence: kept,
      sufficiency,
      guidance: clean(d.guidance, 500, `${label} guidance`, DIMENSIONS[id].description),
    };
  });
  const scores = Object.fromEntries(dimensions.map((d) => [d.id, d.score])) as Scores;
  const scored = sparse
    ? dimensions.filter((d) => d.sufficiency !== 'insufficient').map((d) => d.id)
    : undefined;

  const strengths: StrengthItem[] = [];
  for (const s of draft.strengths ?? []) {
    if (strengths.length >= 3) break;
    if (!isDimension(s?.dimension)) {
      warnings.push('A strength was dropped: it named an unknown skill area.');
      continue;
    }
    const checked = checkCitation(call, s.turnIndex, s.quote);
    if (typeof checked === 'string') {
      warnings.push(`A ${DIMENSIONS[s.dimension].label} strength was dropped (${checked}).`);
      continue;
    }
    if (strengths.some((x) => x.turnIndex === checked.turnIndex && x.quote === checked.quote))
      continue;
    const why = clean(s.whyItHelped, 400, `A ${DIMENSIONS[s.dimension].label} strength`);
    if (!why) {
      warnings.push(`A ${DIMENSIONS[s.dimension].label} strength was dropped (no explanation).`);
      continue;
    }
    strengths.push({
      dimension: s.dimension,
      title: strengthTitle(
        call,
        discovery,
        s.dimension,
        call.byIndex.get(checked.turnIndex) as TraineeTurn,
      ),
      turnIndex: checked.turnIndex,
      quote: checked.quote,
      whyItHelped: why,
    });
  }

  const improvements: ImprovementItem[] = [];
  for (const i of draft.improvements ?? []) {
    if (improvements.length >= 3) break;
    if (!isDimension(i?.dimension)) {
      warnings.push('An improvement was dropped: it named an unknown skill area.');
      continue;
    }
    const label = DIMENSIONS[i.dimension].label;
    let cited: Evidence | null = null;
    if (typeof i.quote === 'string' && i.quote.trim() !== '') {
      const checked = checkCitation(call, i.turnIndex, i.quote);
      if (typeof checked === 'string') {
        warnings.push(`A ${label} improvement was dropped (${checked}).`);
        continue;
      }
      cited = checked;
    }
    const what = `A ${label} improvement`;
    const risk = clean(i.risk, 400, what);
    const betterPhrasing = clean(i.betterPhrasing, 500, what);
    if (!risk || !betterPhrasing) {
      warnings.push(
        `A ${label} improvement was dropped (it had no risk or no suggested phrasing).`,
      );
      continue;
    }
    improvements.push({
      dimension: i.dimension,
      title: improvementTitle(
        call,
        i.dimension,
        cited ? call.byIndex.get(cited.turnIndex) : undefined,
        cited?.quote ?? null,
      ),
      turnIndex: cited?.turnIndex ?? null,
      quote: cited?.quote ?? null,
      risk,
      betterPhrasing,
      whyItWorks: clean(
        i.whyItWorks,
        400,
        what,
        'It gives the customer a clearer, more useful reply.',
      ),
    });
  }

  const overall = overallScore(scores, completion.evidence, scored);
  // CARE, the milestones and the CBCF status are read from the transcript by the rubric layer, for
  // every report. A model never decides them, so nothing it wrote can change them.
  const rubric = assessRubric(call, discovery);

  // Keep the model's chosen focus only if it is a genuinely weak area.
  const lowest = Math.min(...DIMENSION_IDS.map((id) => scores[id]));
  const wanted = draft.nextPractice?.dimension;
  const recommendation = clean(draft.nextPractice?.recommendation, 500, 'The practice suggestion');
  const keep = isDimension(wanted) && scores[wanted] <= lowest + 1 && recommendation !== '';
  if (!keep)
    warnings.push('The suggested practice focus was replaced by one computed from the scores.');

  const n = completion.traineeTurns;
  let summary = clean(
    draft.summary,
    1200,
    'The summary',
    `${discoverySentence(discovery, call.scenario)}.`,
  );
  if (completion.evidence !== 'sufficient' && !reached) {
    // The note that the call was too short to judge has to survive the word budget, which keeps
    // whole sentences from the front. So the model's summary is cut to leave room for it, and
    // whether the model already said so is judged on the words that will be kept.
    const kept = fitWords(summary, BUDGETS.summaryWords);
    if (!/\b(limited|too short|too few|ended early)\b/i.test(kept)) {
      const note =
        completion.evidence === 'insufficient'
          ? `Only ${plural(n, 'trainee turn')} were recorded, so treat this as a first look rather than a full evaluation.`
          : `With only ${plural(n, 'trainee turn')}, this rests on limited evidence.`;
      const room = BUDGETS.summaryWords - wordCount(note);
      summary = `${truncate(fitWords(summary, room), 1200 - note.length - 1)} ${note}`;
    }
  }

  const candidate = {
    version: 2,
    generatedAt: (options.now ?? new Date()).toISOString(),
    evaluator: {
      kind: 'model',
      name: meta.name,
      version: meta.version,
      providerLabel: meta.providerLabel,
    },
    completion,
    summary: {
      overall: summary,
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
    tunnelVision: detectTunnelVision(call, rubric.assessment.context),
    strengths,
    improvements,
    discovery,
    journey: { ...buildJourney(call), milestones: rubric.milestones },
    curveball: buildCurveball(call),
    nextPractice: buildNextPractice(
      call,
      scores,
      overall,
      discovery,
      keep && isDimension(wanted) ? { dimension: wanted, recommendation } : undefined,
      scored,
    ),
    trainingNote: trainingNote(meta.name),
  };

  const parsed = CoachingReportSchema.safeParse(candidate);
  if (!parsed.success) {
    throw new EvaluationDraftError(
      'The model\u2019s evaluation could not be turned into a valid report, so it was not used.',
    );
  }
  // The last step, the same one the rules evaluator takes: word budgets, and every quote checked
  // against the turn it cites. A report that no longer holds together after it is not used.
  const conformed = CoachingReportSchema.safeParse(
    conformReport(parsed.data, { turns: input.turns }),
  );
  if (!conformed.success) {
    throw new EvaluationDraftError(
      'The model\u2019s evaluation could not be turned into a valid report, so it was not used.',
    );
  }
  return { report: conformed.data, warnings };
}
