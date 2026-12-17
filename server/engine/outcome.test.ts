import { describe, expect, it } from 'vitest';
import { START_TEMPERATURES, STYLES } from '../../shared/domain/vocab.ts';
import {
  confirmsResolved,
  reportsNoProgress,
  reportsWorking,
} from '../evaluator/customerStance.ts';
import { directionFacts, directionReached, directionTurnIndex } from './direction.ts';
import { simulate } from './simulate.ts';
import { makeScenario } from './testing.ts';

// The customer's side of a fix: they say it worked when the fix followed the evidence and the
// engineer asked, they say nothing changed when it did not, and once the call is settled they raise
// nothing new. The scenario does not say which fix suits the cause, so what is judged is when the fix
// came (after every critical fact was found) and that it was not something already tried.

const GREET = "Hi, thanks for calling. My name is Sam. What's been happening?";
const MESSAGE = 'Can you read me exactly what the screen says?';
const DEVICES = 'Is your work email also signed in on your phone or another device?';
const FIX = 'Please remove the old password from your phone.';
const CHECK = 'Is it working now?';

const calm = () =>
  makeScenario({ startingTemperature: 'calm', style: 'talkative', curveballs: [] });
const last = async (lines: string[], overrides = {}) => {
  const scenario = makeScenario({ curveballs: [], ...overrides });
  const sim = await simulate(scenario, lines);
  return { sim, scenario, reply: sim.turns[sim.turns.length - 1]?.customer ?? '' };
};

describe('what has to be found first', () => {
  it('is every critical fact, or the important ones when the call has none', () => {
    const scenario = makeScenario();
    expect(directionFacts(scenario).map((f) => f.id)).toEqual(['hf-phone-old-password']);
    const noCritical = {
      hiddenFacts: scenario.hiddenFacts.filter((f) => f.importance !== 'critical'),
    };
    expect(directionFacts(noCritical).map((f) => f.id)).toEqual(['hf-lockout-message']);
    expect(directionFacts({ hiddenFacts: [] })).toEqual([]);
  });

  it('is reached only when each one has been found in full', () => {
    const scenario = makeScenario();
    const found = (status: 'discovered' | 'partial') => ({
      'hf-phone-old-password': {
        factId: 'hf-phone-old-password',
        status,
        turnIndex: 6,
        question: 'q',
      },
    });
    expect(directionReached(scenario, {})).toBe(false);
    expect(directionReached(scenario, found('partial'))).toBe(false);
    expect(directionReached(scenario, found('discovered'))).toBe(true);
    expect(directionTurnIndex(scenario, found('discovered'))).toBe(6);
    expect(directionTurnIndex(scenario, {})).toBeNull();
  });
});

describe('asked whether the fix worked', () => {
  it('says it works, and says so gladly, when the fix came after the evidence', async () => {
    const { sim, scenario, reply } = await last([GREET, MESSAGE, DEVICES, `${FIX} ${CHECK}`]);
    expect(reportsWorking(reply)).toBe(true);
    expect(confirmsResolved(reply)).toBe(true);
    // The critical fact was found on the engineer's third turn (the conversation's sixth), so a fix
    // on the fourth follows it.
    expect(directionTurnIndex(scenario, sim.runtime.discovery)).toBe(6);
    expect(sim.runtime.pendingFix).toBeNull();
  });

  it('says it works for a fix that was given in one turn and asked about in the next', async () => {
    const { sim, reply } = await last([GREET, MESSAGE, DEVICES, FIX, CHECK]);
    expect(sim.turns[3]?.runtime.pendingFix).toBe('fits');
    expect(reportsWorking(sim.turns[3]?.customer ?? '')).toBe(false);
    expect(reportsWorking(reply)).toBe(true);
    expect(sim.runtime.pendingFix).toBeNull();
  });

  it('takes a fix the engineer did themselves as a fix', async () => {
    const { reply } = await last([
      GREET,
      MESSAGE,
      DEVICES,
      "I've removed the old password from the phone connection. Is it working now?",
    ]);
    expect(reportsWorking(reply)).toBe(true);
  });

  it('says nothing changed when the fix came before the evidence', async () => {
    const { sim, reply } = await last([GREET, 'Please restart your laptop. Is it working now?']);
    expect(reportsNoProgress(reply)).toBe(true);
    expect(reportsWorking(reply)).toBe(false);
    expect(sim.runtime.pendingFix).toBeNull();
  });

  it('says nothing changed when the fix and the finding were in the same turn', async () => {
    const { reply } = await last([GREET, `${DEVICES} ${FIX} ${CHECK}`]);
    expect(reportsNoProgress(reply)).toBe(true);
  });

  it('says nothing changed for something they had already tried, even after the evidence', async () => {
    const { reply } = await last([
      GREET,
      MESSAGE,
      DEVICES,
      'Please restart the laptop again. Is it working now?',
    ]);
    expect(reportsNoProgress(reply)).toBe(true);
    expect(reportsWorking(reply)).toBe(false);
  });

  it('remembers a fix that nobody asked about, and answers for it when asked', async () => {
    const { sim } = await last([GREET, 'Please restart your laptop.']);
    expect(sim.runtime.pendingFix).toBe('misfit');
    const next = await simulate(makeScenario({ curveballs: [] }), [
      GREET,
      'Please restart your laptop.',
      CHECK,
    ]);
    expect(reportsNoProgress(next.turns[2]?.customer ?? '')).toBe(true);
  });

  it('takes a question about the problem, before anything was tried, as a question about the problem', async () => {
    const { sim, reply } = await last([GREET, 'Can you tell me what you see on the screen now?']);
    expect(reportsWorking(reply)).toBe(false);
    expect(reportsNoProgress(reply)).toBe(false);
    expect(sim.runtime.pendingFix).toBeNull();
  });

  it('answers in the customer’s own register, short for a terse customer', async () => {
    const terse = makeScenario({ style: 'terse', curveballs: [] });
    const sim = await simulate(terse, [GREET, MESSAGE, DEVICES, `${FIX} ${CHECK}`]);
    const reply = sim.turns[3]?.customer ?? '';
    expect(reportsWorking(reply)).toBe(true);
    expect(reply.split(/[.!?]\s/).length).toBeLessThanOrEqual(2);
  });

  it('answers a non-native customer in plain words', async () => {
    const sim = await simulate(makeScenario({ style: 'non-native', curveballs: [] }), [
      GREET,
      MESSAGE,
      DEVICES,
      `${FIX} ${CHECK}`,
    ]);
    const reply = sim.turns[3]?.customer ?? '';
    expect(reportsWorking(reply)).toBe(true);
    expect(reply).not.toMatch(/'/);
  });

  it('says it for an angry customer too, without softening into something else', async () => {
    const { reply } = await last([GREET, MESSAGE, DEVICES, `${FIX} ${CHECK}`], {
      startingTemperature: 'angry',
    });
    expect(reportsWorking(reply)).toBe(true);
  });
});

describe('once the call is settled', () => {
  const lines = [
    GREET,
    MESSAGE,
    DEVICES,
    `${FIX} ${CHECK}`,
    'Great. Is there anything else I can help with?',
    'To recap, the old password is removed and it works. Thanks, and goodbye.',
  ];

  it('raises no new problem: no curveball and no ask', async () => {
    const scenario = makeScenario({ startingTemperature: 'angry', style: 'demanding' });
    const open = await simulate(scenario, lines);
    const settled = await simulate(scenario, lines, { settled: () => true });
    // The same call, unsettled, is free to raise one; settled, it raises none.
    expect(open.runtime.firedCurveballs.length).toBeGreaterThan(0);
    expect(settled.runtime.firedCurveballs).toEqual([]);
    for (const said of settled.turns.map((t) => t.customer)) {
      expect(said).not.toMatch(
        /when (?:exactly |will|should)|who (?:exactly|is going)|escalat|manager|cancel/i,
      );
    }
  });

  it('is not settled by the customer alone: the same call, left unsettled, behaves as before', async () => {
    const sim = await simulate(calm(), lines);
    expect(sim.turns).toHaveLength(lines.length);
    expect(sim.turns[4]?.customer).toBeTruthy();
  });
});

describe('closing a call that ended on a fix', () => {
  const upTo = [GREET, MESSAGE, DEVICES, `${FIX} ${CHECK}`];
  const bye = 'Glad that is sorted. Thanks, and goodbye.';

  it('is answered with thanks, never with waiting for an update, whatever the mood and style', async () => {
    for (const startingTemperature of START_TEMPERATURES) {
      for (const style of STYLES) {
        const scenario = makeScenario({ startingTemperature, style, curveballs: [] });
        const sim = await simulate(scenario, [...upTo, bye], {
          settled: (turn) => turn > upTo.length,
          resolved: (turn) => turn > upTo.length,
        });
        const reply = sim.turns[upTo.length]?.customer ?? '';
        const label = `${startingTemperature}/${style}: ${reply}`;
        expect(reply, label).toMatch(
          /\b(?:thanks?|bye|goodbye|good|great|fine|fixed|sorted|relief|needed)\b/i,
        );
        expect(reply, label).not.toMatch(/wait|update|call|hear from/i);
        expect(reply, label).not.toContain('?');
      }
    }
  });

  it('does not say goodbye to an engineer who only wraps up', async () => {
    for (const style of STYLES) {
      const scenario = makeScenario({ startingTemperature: 'calm', style, curveballs: [] });
      const sim = await simulate(
        scenario,
        [...upTo, 'To recap, the old password is gone and the account works again.'],
        { settled: (turn) => turn > upTo.length, resolved: (turn) => turn > upTo.length },
      );
      const reply = sim.turns[upTo.length]?.customer ?? '';
      expect(reply, `${style}: ${reply}`).not.toMatch(/\b(?:bye|goodbye)\b/i);
      expect(reply, `${style}: ${reply}`).not.toMatch(/wait|update/i);
    }
  });
});
