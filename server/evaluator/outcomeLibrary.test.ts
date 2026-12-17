import { describe, expect, it } from 'vitest';
import { applyConfig, type EffectiveScenario } from '#shared/domain/config.ts';
import type { TurnClassification } from '#shared/domain/classification.ts';
import { startingState } from '#shared/domain/state.ts';
import { directionFacts } from '#server/engine/direction.ts';
import { simulate } from '#server/engine/simulate.ts';
import type { EvaluationInput } from '#server/engine/types.ts';
import { getScenarioLibrary } from '../scenarios/index.ts';
import { closingCheck, readCall } from './closingCheck.ts';
import { reportsNoProgress, reportsWorking } from './customerStance.ts';
import { evaluate, expectQuotesVerified } from './testing.ts';

// Whether a call can really reach an outcome, against every scenario in the shipped library with the
// real demo customer: a fix that follows the evidence is confirmed, a guess is not, and the report
// agrees with what the customer said. What the scenario authors wrote is not changed, so what is
// checked is the property that must hold whatever they wrote.

const LIBRARY = getScenarioLibrary();

const GREET =
  "Good morning, this is Sam from Microsoft support. I understand this is urgent, and I'll treat it as a priority because it is affecting your team and the business. How can I help?";
const FIX = 'Please try it once more now. Is it working now?';
const LIST = LIBRARY.map((definition) => [definition.id, definition] as const);

const configured = (
  definition: (typeof LIBRARY)[number],
  overrides: Parameters<typeof applyConfig>[1] = {},
): EffectiveScenario =>
  applyConfig(
    definition,
    { difficulty: 'standard', startingTemperature: 'calm', curveballs: [], ...overrides },
    { seed: 7, timeOfDay: 'morning' },
  );

/** A call run through the real engine in demo mode, as the evaluator is given it. */
async function callFor(scenario: EffectiveScenario, lines: string[]): Promise<EvaluationInput> {
  const sim = await simulate(scenario, lines);
  const classifications: Record<number, TurnClassification> = {};
  sim.turns.forEach((t, i) => (classifications[2 + 2 * i] = t.classification));
  const cfg = scenario.config;
  return {
    scenario,
    turns: sim.transcript,
    classifications,
    stateEvents: sim.events,
    discovery: sim.runtime.discovery,
    startState: startingState({
      startingTemperature: cfg.startingTemperature,
      difficulty: cfg.difficulty,
      callStage: cfg.callStage,
      impact: cfg.impact,
    }),
    finalState: sim.runtime.customer,
    endedEarly: false,
    durationSeconds: 300,
    provider: { kind: 'mock', label: 'Demo mode (no live model)' },
    library: [],
  };
}

const lastCustomer = (input: EvaluationInput): string =>
  input.turns.filter((t) => t.role === 'customer').at(-1)?.text ?? '';

describe('a fix, in every scenario', () => {
  const reached = { resolved: 0, total: 0 };

  it.each(LIST)('%s: the customer says what happened, and the outcome agrees', async (_id, def) => {
    const scenario = configured(def);
    const facts = directionFacts(scenario);
    const input = await callFor(scenario, [GREET, ...facts.map((f) => f.betterQuestion), FIX]);
    const found = facts.every((f) => input.discovery[f.id]?.status === 'discovered');
    const reply = lastCustomer(input);
    const reading = readCall(input);

    reached.total += 1;
    if (found) {
      // The evidence was in before the fix: the customer says it works, and the call is resolved.
      expect(reportsWorking(reply), `${def.id}: ${reply}`).toBe(true);
      expect(reading.outcome, def.id).toBe('resolved');
      reached.resolved += 1;
    } else {
      // The evidence was not in: the fix was a guess, nothing changed, and the call is not resolved.
      expect(reportsNoProgress(reply), `${def.id}: ${reply}`).toBe(true);
      expect(reading.outcome, def.id).toBe('unresolved');
    }
    expect(closingCheck(input).outcome).toBe(reading.outcome);
  });

  it('is reachable for most of the library with a plain, polite script', () => {
    // Some critical facts need wording the rules classifier does not know, or trust the call has not
    // built yet: those are not reached by this one script, and are not resolved. Most are.
    expect(reached.total).toBe(LIBRARY.length);
    expect(reached.resolved / reached.total).toBeGreaterThan(0.75);
  });
});

describe('a guess, in every scenario', () => {
  it.each(LIST)('%s: a fix before any evidence is never resolved', async (_id, def) => {
    const scenario = configured(def);
    const input = await callFor(scenario, [
      'Good morning, this is Sam from Microsoft support. How can I help?',
      FIX,
    ]);
    expect(reportsNoProgress(lastCustomer(input)), lastCustomer(input)).toBe(true);
    expect(readCall(input).outcome).toBe('unresolved');
  });
});

describe('a closure call, in every scenario', () => {
  const CLOSE = [
    'The cause was a change on the account side, which is what we put right. Are you happy for me to close the case?',
  ];

  it.each(LIST)(
    '%s: resolved when the evidence is in and the customer agrees',
    async (_id, def) => {
      const scenario = configured(def, { callStage: 'closure' });
      const facts = directionFacts(scenario);
      const input = await callFor(scenario, [
        GREET,
        ...facts.map((f) => f.betterQuestion),
        'Is it working now?',
        ...CLOSE,
      ]);
      const found = facts.every((f) => input.discovery[f.id]?.status === 'discovered');
      const { outcome } = readCall(input);
      // A closure call is resolved only with the evidence behind it, and never without the customer.
      if (!found) expect(outcome, def.id).toBe('unresolved');
      if (outcome === 'resolved') expect(found, def.id).toBe(true);
    },
  );
});

describe('what the report says, for a call run by the real engine', () => {
  it('names the outcome and quotes only what the trainee said, in the first scenario that resolves', async () => {
    for (const def of LIBRARY) {
      const scenario = configured(def);
      const facts = directionFacts(scenario);
      const input = await callFor(scenario, [GREET, ...facts.map((f) => f.betterQuestion), FIX]);
      if (readCall(input).outcome !== 'resolved') continue;
      const report = evaluate(input);
      expect(report.outcome?.status).toBe('resolved');
      expect(report.completion.status).toBe('completed');
      expectQuotesVerified(report, input);
      // A short call that resolved is not described as short of evidence.
      expect(report.completion.note ?? '').not.toMatch(/limited evidence|ended early/i);
      return;
    }
    throw new Error('no scenario in the library reached an outcome');
  });
});
