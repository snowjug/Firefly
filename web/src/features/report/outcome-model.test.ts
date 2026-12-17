import { describe, expect, it } from 'vitest';
import type { OutcomeCriterion, OutcomeCriterionId } from '#shared/domain/report.ts';
import { CALLS, type CallName } from './fixtures.ts';
import { evidenceTurns, turnLookup } from './evidence-model.ts';
import {
  CRITERION_WORDS,
  MISSING_TITLE,
  OUTCOME_GROUPS,
  RIGHT_TRACK,
  criterionView,
  hasOutcome,
  orderedCriteria,
  outcomeBadge,
  outcomeView,
} from './outcome-model.ts';

const lookup = (name: CallName) => turnLookup(evidenceTurns(CALLS[name].session));
const outcomeOf = (name: CallName) => {
  const outcome = CALLS[name].report.outcome;
  if (!outcome) throw new Error(`The ${name} fixture has no outcome`);
  return outcome;
};

const step = (
  id: OutcomeCriterionId,
  met = true,
  rest: Partial<OutcomeCriterion> = {},
): OutcomeCriterion => ({
  id,
  label: `Step ${id}`,
  met,
  note: null,
  evidence: [],
  customerTurn: null,
  ...rest,
});

describe('outcomeBadge', () => {
  it('is an icon and the outcome in words, a different icon for each, so colour is never the only cue', () => {
    const badges = (['resolved', 'agreed-next-step', 'unresolved'] as const).map(outcomeBadge);
    expect(badges.map((b) => b.label)).toEqual(['Resolved', 'Agreed next step', 'Unresolved']);
    expect(new Set(badges.map((b) => b.icon)).size).toBe(3);
  });

  it('is success for a resolution, info for an agreed next step and neutral for the rest: calm, never a warning', () => {
    expect(outcomeBadge('resolved').tone).toBe('success');
    expect(outcomeBadge('agreed-next-step').tone).toBe('info');
    expect(outcomeBadge('unresolved').tone).toBe('neutral');
  });
});

describe('orderedCriteria', () => {
  it('puts the steps of each checklist in the order a call takes them, whatever order they were sent in', () => {
    const resolve = orderedCriteria(
      [step('confirmation'), step('direction'), step('verification'), step('action')],
      'resolve',
    );
    expect(resolve.map((c) => c.id)).toEqual([
      'direction',
      'action',
      'verification',
      'confirmation',
    ]);
    const agree = orderedCriteria(
      [step('accepted'), step('owner'), step('direction'), step('follow-up'), step('next-action')],
      'agree',
    );
    expect(agree.map((c) => c.id)).toEqual([
      'direction',
      'next-action',
      'owner',
      'follow-up',
      'accepted',
    ]);
  });

  it('shows each step once, and puts one it does not know after the rest, as it was sent', () => {
    const unknown = { ...step('direction'), id: 'something-new' as OutcomeCriterionId };
    const list = orderedCriteria(
      [unknown, step('action'), step('direction'), step('direction', false), step('verification')],
      'resolve',
    );
    expect(list.map((c) => c.id)).toEqual(['direction', 'action', 'verification', 'something-new']);
    expect(list[0]?.met).toBe(true);
  });

  it('does not change the list it was given', () => {
    const given = [step('confirmation'), step('direction')];
    orderedCriteria(given, 'resolve');
    expect(given.map((c) => c.id)).toEqual(['confirmation', 'direction']);
  });
});

describe('criterionView', () => {
  const turns = lookup('agreed');

  it('says Done or Not reached, and nothing else of a step that is not met', () => {
    expect(criterionView(step('owner', true), turns).word).toBe(CRITERION_WORDS.met);
    expect(CRITERION_WORDS).toEqual({ met: 'Done', unmet: 'Not reached' });
    const open = criterionView(step('owner', false), turns);
    expect(open).toMatchObject({ word: 'Not reached', met: false, hasDetails: false });
    expect(open.quotes).toEqual([]);
    expect(open.reply).toBeNull();
  });

  it('keeps the trainee’s words the transcript says, and drops the ones it does not', () => {
    const view = criterionView(
      step('owner', true, {
        evidence: [
          { turnIndex: 8, quote: "I'll take ownership of this case" },
          { turnIndex: 8, quote: 'words nobody said' },
        ],
      }),
      turns,
    );
    expect(view.quotes).toEqual([{ turnIndex: 8, quote: "I'll take ownership of this case" }]);
    expect(view.hasDetails).toBe(true);
  });

  it('keeps one of the words named when the transcript says none of them, so the page can say it has no evidence', () => {
    const view = criterionView(
      step('owner', true, {
        evidence: [
          { turnIndex: 8, quote: 'zebra xylophone' },
          { turnIndex: 10, quote: 'quartz' },
        ],
      }),
      turns,
    );
    expect(view.quotes).toEqual([{ turnIndex: 8, quote: 'zebra xylophone' }]);
    expect(view.hasDetails).toBe(true);
  });

  it('shows the customer’s reply from the transcript, and never a trainee turn or a turn that is not there', () => {
    expect(criterionView(step('accepted', true, { customerTurn: 13 }), turns).reply).toMatchObject({
      index: 13,
      role: 'customer',
      text: "Yes, that's right.",
    });
    expect(criterionView(step('accepted', true, { customerTurn: 12 }), turns).reply).toBeNull();
    expect(criterionView(step('accepted', true, { customerTurn: 99 }), turns).reply).toBeNull();
    expect(criterionView(step('accepted', true, { customerTurn: null }), turns).reply).toBeNull();
  });

  it('has details only when there is something behind them: a quote or the customer’s reply', () => {
    expect(criterionView(step('accepted', true, { customerTurn: 13 }), turns).hasDetails).toBe(
      true,
    );
    expect(criterionView(step('owner', true, { note: 'Said it plainly.' }), turns).hasDetails).toBe(
      false,
    );
  });

  it('speaks to the trainee in one voice, and leaves an empty note as no note', () => {
    expect(
      criterionView(step('follow-up', false, { note: 'The engineer never gave a time.' }), turns)
        .note,
    ).toBe('You never gave a time.');
    expect(criterionView(step('follow-up', false, { note: '  ' }), turns).note).toBeNull();
  });
});

describe('outcomeView', () => {
  it('has the two checklists in order, "To resolve it" and then "To agree a next step", each step in its order', () => {
    const view = outcomeView(outcomeOf('agreed'), lookup('agreed'));
    expect(OUTCOME_GROUPS.map((g) => g.title)).toEqual(['To resolve it', 'To agree a next step']);
    expect(view.groups.map((g) => g.title)).toEqual(['To resolve it', 'To agree a next step']);
    expect(view.groups[0]?.criteria.map((c) => c.id)).toEqual([
      'direction',
      'action',
      'verification',
      'confirmation',
    ]);
    expect(view.groups[1]?.criteria.map((c) => c.id)).toEqual([
      'direction',
      'next-action',
      'owner',
      'follow-up',
      'accepted',
    ]);
  });

  it('counts the steps done in each checklist', () => {
    const view = outcomeView(outcomeOf('agreed'), lookup('agreed'));
    expect(view.groups.map((g) => g.met)).toEqual([1, 5]);
    const none = outcomeView(outcomeOf('unresolved'), lookup('unresolved'));
    expect(none.groups.map((g) => g.met)).toEqual([0, 0]);
  });

  it('badges the status and gives the evaluator’s sentence', () => {
    const view = outcomeView(outcomeOf('resolved'), lookup('resolved'));
    expect(view.status).toBe('resolved');
    expect(view.badge).toEqual(outcomeBadge('resolved'));
    expect(view.summary).toBe(outcomeOf('resolved').summary);
  });

  it('adds the calm line about being on the right track to an agreed next step and to an unresolved call, never to a resolution', () => {
    expect(RIGHT_TRACK).toBe(
      'Being on the right track does not mean the issue is solved. It can justify an agreed next step.',
    );
    expect(outcomeView(outcomeOf('resolved'), lookup('resolved')).reminder).toBeNull();
    expect(outcomeView(outcomeOf('agreed'), lookup('agreed')).reminder).toBe(RIGHT_TRACK);
    expect(outcomeView(outcomeOf('unresolved'), lookup('unresolved')).reminder).toBe(RIGHT_TRACK);
  });

  it('lists what was missing, and nothing for a resolution', () => {
    expect(MISSING_TITLE).toBe('What was missing');
    expect(outcomeView(outcomeOf('resolved'), lookup('resolved')).missing).toEqual([]);
    const missing = outcomeView(outcomeOf('unresolved'), lookup('unresolved')).missing;
    expect(missing).toEqual(outcomeOf('unresolved').missing);
    expect(missing[0]).toMatch(/^A critical check was not made/);
  });

  it('leaves out a checklist that has no steps, and falls back to the outcome’s own words for an empty summary', () => {
    const base = outcomeOf('resolved');
    const view = outcomeView({ ...base, agreed: [], summary: ' ' }, lookup('resolved'));
    expect(view.groups.map((g) => g.title)).toEqual(['To resolve it']);
    expect(view.summary).toMatch(/^An appropriate action was taken/);
  });

  it('shows the quotes the transcript backs and the customer’s reply for each step that has them', () => {
    const view = outcomeView(outcomeOf('agreed'), lookup('agreed'));
    const accepted = view.groups[1]?.criteria.find((c) => c.id === 'accepted');
    expect(accepted?.quotes).toEqual([{ turnIndex: 12, quote: 'Does that sound right?' }]);
    expect(accepted?.reply?.text).toBe("Yes, that's right.");
  });
});

describe('hasOutcome', () => {
  it('is true for a report that read how the call ended, and false for one saved before it did', () => {
    expect(hasOutcome(CALLS.resolved.report)).toBe(true);
    expect(hasOutcome(CALLS.strong.report)).toBe(false);
    expect(hasOutcome(CALLS.legacy.report)).toBe(false);
  });
});
