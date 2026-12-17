import type { HiddenFact } from '#shared/domain/scenario.ts';
import type { DiscoveryMap } from './types.ts';

// "The evidence supports the direction": what has to have been found before the call can be said to
// be on the right track. It is the hidden facts that matter most to the case, read from the scenario
// itself: every critical fact, or, when this call has none at its difficulty and stage, the
// important ones. The engine uses it to tell a fix that follows the evidence from a guess, and the
// evaluator uses it for the outcome, so the two always agree.

/** The facts that have to be found for the evidence to support a direction. */
export function directionFacts(scenario: { hiddenFacts: readonly HiddenFact[] }): HiddenFact[] {
  const critical = scenario.hiddenFacts.filter((f) => f.importance === 'critical');
  if (critical.length > 0) return critical;
  return scenario.hiddenFacts.filter((f) => f.importance === 'important');
}

/**
 * Whether every one of them has been found in full. A fact found only in part is not enough: the
 * customer gave a hint of it, and the engineer has not yet asked the question that settles it. A call
 * with nothing to find has nothing to wait for.
 */
export function directionReached(
  scenario: { hiddenFacts: readonly HiddenFact[] },
  discovery: DiscoveryMap,
): boolean {
  return directionFacts(scenario).every((f) => discovery[f.id]?.status === 'discovered');
}

/**
 * The conversation index of the trainee turn whose question found the last of them, 0 when there is
 * nothing to find, null while something is still missing.
 */
export function directionTurnIndex(
  scenario: { hiddenFacts: readonly HiddenFact[] },
  discovery: DiscoveryMap,
): number | null {
  if (!directionReached(scenario, discovery)) return null;
  return directionFacts(scenario).reduce(
    (latest, f) => Math.max(latest, discovery[f.id]?.turnIndex ?? 0),
    0,
  );
}
