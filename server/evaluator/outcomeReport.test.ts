import { describe, expect, it } from 'vitest';
import { CoachingReportSchema } from '#shared/domain/report.ts';
import { DIMENSION_IDS } from '#shared/domain/vocab.ts';
import { closingCheck } from './closingCheck.ts';
import { mergeModelDraft } from './merge.ts';
import {
  classified,
  classifiedFor,
  evaluate,
  expectQuotesVerified,
  makeScenario,
  NOW,
  strongCall,
  type Line,
} from './testing.ts';

// How the call ended, and what that does to the report: the outcome is read from what happened, a
// short call that reached one is a successful call, and a skill the call gave no evidence for is left
// out of the signal rather than scored on nothing.

const HELLO =
  'Hello Maya, this is Sam from the Microsoft support team. What happens when you sign in?';
const turn = (say: string, reply = 'Okay, thank you.'): Line => ({ say, reply });
const ASK_DEVICES: Line = {
  say: 'Is your work email also signed in on your phone or another device?',
  reply: 'Yes, my work email is on my phone, and it keeps asking for the password.',
  finds: { 'hf-phone-old-password': 'discovered' },
};
const FIX = 'Please remove the old password from your phone. Is it working now?';
const WORKS = "Yes, it's working now, thank you. That's sorted.";
const META = { name: 'Model', version: 'evaluator-3', providerLabel: 'Test model' };

// Three turns, resolved. The trainee pressed End without a wrap-up, which on its own is "ended early".
const SHORT_RESOLVED = classified(
  [turn(HELLO, 'It just says my password is wrong.'), ASK_DEVICES, turn(FIX, WORKS)],
  {},
  { endedEarly: true },
);

describe('the outcome in the report', () => {
  it('reads a short resolved call as resolved, with the words that show each step', () => {
    const report = evaluate(SHORT_RESOLVED);
    expect(CoachingReportSchema.safeParse(report).success).toBe(true);
    expect(report.outcome?.status).toBe('resolved');
    expect(report.outcome?.resolved.map((c) => [c.id, c.met])).toEqual([
      ['direction', true],
      ['action', true],
      ['verification', true],
      ['confirmation', true],
    ]);
    expect(report.outcome?.missing).toEqual([]);
    // The trainee's words are verified quotes and the customer's reply is named by its turn.
    expectQuotesVerified(report, SHORT_RESOLVED);
    const verification = report.outcome?.resolved.find((c) => c.id === 'verification');
    expect(verification?.evidence[0]?.quote).toContain('Is it working now');
    expect(verification?.customerTurn).toBe(7);
    // The same reading, and the same answer, as the closing check gave the call screen.
    expect(closingCheck(SHORT_RESOLVED).outcome).toBe('resolved');
  });

  it('counts a short call that reached its outcome as completed, never as ended early', () => {
    const { completion } = evaluate(SHORT_RESOLVED);
    expect(completion).toMatchObject({ status: 'completed', traineeTurns: 3, evidence: 'limited' });
    expect(completion.note).toMatch(/reached its outcome in 3 trainee turns/);
    expect(completion.note).not.toMatch(/ended early|limited evidence/i);
  });

  it('still calls a short unresolved call ended early', () => {
    const early = classified(
      [turn(HELLO), turn('Okay, I have to go now.')],
      {},
      { endedEarly: true },
    );
    const report = evaluate(early);
    expect(report.outcome?.status).toBe('unresolved');
    expect(report.completion.status).toBe('ended-early');
  });

  it('scores a short successful call only on the skills it showed', () => {
    const report = evaluate(SHORT_RESOLVED);
    const scored = report.dimensions.filter((d) => d.sufficiency !== 'insufficient');
    const left = report.dimensions.filter((d) => d.sufficiency === 'insufficient');
    expect(left.length).toBeGreaterThan(0);
    // Whatever it left out had nothing to quote.
    expect(left.every((d) => d.evidence.length === 0)).toBe(true);
    expect(scored.length).toBeGreaterThan(0);
    expect(report.summary.scoredSkills).toBe(scored.length);
    const mean = scored.reduce((sum, d) => sum + d.score, 0) / scored.length;
    expect(report.summary.overallScore).toBe(Math.round(mean * 10) / 10);
    // What to practise next is one of the skills it showed.
    expect(scored.map((d) => d.id)).toContain(report.nextPractice.dimension);
    // And the summary says it reached its outcome first, in place of saying it rests on limited evidence.
    expect(report.summary.overall).toMatch(/^Resolved in 3 turns\./);
    expect(report.summary.overall).not.toMatch(/limited evidence/);
  });

  it('does not leave skills out of a call long enough to have shown them all', () => {
    const report = evaluate(strongCall());
    expect(report.outcome?.status).toBe('agreed-next-step');
    expect(report.summary.scoredSkills).toBeUndefined();
    expect(report.dimensions.every((d) => d.sufficiency !== 'insufficient')).toBe(true);
  });

  it('reads an agreed next step, and says what stood between it and a fix', () => {
    const report = evaluate(strongCall());
    expect(report.outcome?.agreed.every((c) => c.met)).toBe(true);
    expect(report.outcome?.resolved.find((c) => c.id === 'verification')?.met).toBe(false);
    expect(report.outcome?.missing.join(' ')).toMatch(/customer/i);
    expect(report.outcome?.summary).toMatch(/^Agreed next step/);
    expectQuotesVerified(report, strongCall());
  });

  it('does not credit a long call for its length', () => {
    const long = classified([
      turn(HELLO, 'It just says my password is wrong.'),
      ...Array.from({ length: 14 }, (_, i) =>
        turn(`Can you tell me more about the sign-in, part ${i + 1}?`, 'Not really, sorry.'),
      ),
    ]);
    const report = evaluate(long);
    expect(report.completion).toMatchObject({ traineeTurns: 15, evidence: 'sufficient' });
    expect(report.outcome?.status).toBe('unresolved');
    expect(report.outcome?.missing.length).toBeGreaterThan(0);
    expect(report.outcome?.summary).toMatch(/^Unresolved: a critical check was not made/);
  });

  it('says which critical checks were not made, and never what they were hiding', () => {
    const report = evaluate(classified([turn(HELLO), turn('What else?')]));
    expect(report.outcome?.missing[0]).toContain('Phone still using the old password');
    const hidden = report.discovery.results.find((r) => r.factId === 'hf-phone-old-password');
    expect(JSON.stringify(report.outcome)).not.toContain(hidden?.whatWasHidden ?? 'never present');
  });

  it('still builds a valid report when a scenario has many critical checks with long labels', () => {
    // The sentence that names what was not checked has a limit of its own: a case with five
    // critical facts must be shortened, not fail the report.
    const base = makeScenario();
    const [template] = base.hiddenFacts;
    const crowded = {
      ...base,
      hiddenFacts: Array.from({ length: 5 }, (_, i) => ({
        ...(template as (typeof base.hiddenFacts)[number]),
        id: `hf-crowded-${i}`,
        importance: 'critical' as const,
        label: `Critical check number ${i + 1} with a label that runs to the full sixty`.slice(
          0,
          60,
        ),
      })),
    };
    const report = evaluate(classifiedFor(crowded, [turn(HELLO), turn('What else?')]));
    expect(CoachingReportSchema.safeParse(report).success).toBe(true);
    const first = report.outcome?.missing[0] ?? '';
    expect(first).toMatch(/^A critical check was not made: /);
    expect(first.length).toBeLessThanOrEqual(200);
    expect(first.endsWith('\u2026')).toBe(true);
  });
});

describe('on the model path', () => {
  const draft = (evidence: boolean) => ({
    summary: 'You found the cause and fixed it.',
    dimensions: DIMENSION_IDS.map((id) => ({
      id,
      score: 4,
      rationale: 'Scored from the transcript.',
      evidence: evidence
        ? [{ turnIndex: 2, quote: 'Hello Maya, this is Sam from the Microsoft support team.' }]
        : [],
      sufficiency: 'sufficient' as const,
      guidance: 'Keep going.',
    })),
    strengths: [],
    improvements: [],
    nextPractice: { dimension: 'clarity' as const, recommendation: 'Explain it in one sentence.' },
  });

  it('reads the outcome from the transcript, whatever the model said', () => {
    const { report } = mergeModelDraft(draft(true), SHORT_RESOLVED, META, { now: NOW });
    expect(report.outcome).toEqual(evaluate(SHORT_RESOLVED).outcome);
    expect(report.completion).toMatchObject({ status: 'completed', evidence: 'limited' });
  });

  it('leaves a skill the model could not back with a quote out of a short successful call', () => {
    const { report } = mergeModelDraft(draft(false), SHORT_RESOLVED, META, { now: NOW });
    expect(report.dimensions.every((d) => d.sufficiency === 'insufficient')).toBe(true);
    expect(report.summary.overallScore).toBeNull();
    expect(report.summary.scoredSkills).toBeUndefined();
    expect(CoachingReportSchema.safeParse(report).success).toBe(true);
  });

  it('scores the skills it could back, and says how many', () => {
    const { report } = mergeModelDraft(draft(true), SHORT_RESOLVED, META, { now: NOW });
    expect(report.dimensions.every((d) => d.sufficiency !== 'insufficient')).toBe(true);
    expect(report.summary.overallScore).toBe(4);
  });
});
