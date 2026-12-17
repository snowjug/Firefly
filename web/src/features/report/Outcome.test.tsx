import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import type { CoachingReport } from '#shared/domain/report.ts';
import { OutcomeSection } from './Outcome.tsx';
import { evidenceTurns } from './evidence-model.ts';
import { EvidenceProvider } from './evidence.tsx';
import { CALLS, asVersion1, type CallName } from './fixtures.ts';
import { PrintProvider } from './print.tsx';

afterEach(cleanup);

function show(name: CallName, report: CoachingReport = CALLS[name].report) {
  return render(
    <PrintProvider>
      <EvidenceProvider turns={evidenceTurns(CALLS[name].session)}>
        <OutcomeSection report={report} />
      </EvidenceProvider>
    </PrintProvider>,
  );
}

const section = () => screen.getByRole('region', { name: 'Outcome' });
const list = (name: string) => within(section()).getByRole('list', { name });
/** The step of a checklist with this label. */
const stepOf = (label: string) => {
  const item = within(section())
    .getAllByRole('listitem')
    .find((li) => li.querySelector('.rp-crit__label')?.textContent === label);
  if (!item) throw new Error(`No step named ${label}`);
  return item;
};
const toggleOf = (item: HTMLElement) => within(item).getByRole('button', { name: /details/ });

describe('the outcome section', () => {
  it('is a named region under one heading, with a sub-heading for each checklist and for what was missing', () => {
    show('agreed');
    expect(screen.getByRole('heading', { level: 2, name: 'Outcome' })).toBeInTheDocument();
    expect(
      within(section())
        .getAllByRole('heading')
        .map((h) => [Number(h.tagName[1]), h.textContent]),
    ).toEqual([
      [2, 'Outcome'],
      [3, 'To resolve it'],
      [3, 'To agree a next step'],
      [3, 'What was missing'],
    ]);
    expect(section()).toHaveAttribute('id', 'outcome');
  });

  it('badges the outcome with an icon and its words, and gives the evaluator’s sentence', () => {
    show('agreed');
    const badge = section().querySelector('.ff-badge--info') as HTMLElement;
    expect(badge).toHaveTextContent('Agreed next step');
    expect(badge.querySelector('svg')).not.toBeNull();
    expect(section()).toHaveTextContent(
      'the evidence supported the direction, and the customer accepted the owner',
    );
  });

  it.each([
    ['resolved', 'Resolved', 'success'],
    ['agreed', 'Agreed next step', 'info'],
    ['unresolved', 'Unresolved', 'neutral'],
  ] as const)(
    '%s: a %s badge in a %s tone, and never a warning or an error',
    (name, words, tone) => {
      show(name);
      const badge = section().querySelector('.rp-outcome__head .ff-badge') as HTMLElement;
      expect(badge).toHaveTextContent(words);
      expect(badge).toHaveClass(`ff-badge--${tone}`);
      expect(section().querySelector('.ff-badge--warning, .ff-badge--danger')).toBeNull();
      expect(section().querySelector('[role="alert"]')).toBeNull();
    },
  );

  it('lists the steps of each checklist in order, each with Done or Not reached in words and an icon', () => {
    show('agreed');
    const resolve = within(list('To resolve it')).getAllByRole('listitem');
    expect(resolve.map((li) => li.querySelector('.rp-crit__label')?.textContent)).toEqual([
      'The evidence supports the direction',
      'An appropriate action followed the evidence',
      'The result was checked and it worked',
      'The customer confirmed it',
    ]);
    expect(resolve.map((li) => li.querySelector('.ff-badge')?.textContent)).toEqual([
      'Done',
      'Not reached',
      'Not reached',
      'Not reached',
    ]);
    const agree = within(list('To agree a next step')).getAllByRole('listitem');
    expect(agree).toHaveLength(5);
    expect(agree.every((li) => li.querySelector('.ff-badge')?.textContent === 'Done')).toBe(true);
    // Never colour alone: every badge has an icon beside its word.
    for (const li of [...resolve, ...agree]) {
      expect(li.querySelector('.ff-badge svg')).not.toBeNull();
    }
  });

  it('says how many steps of each checklist are done', () => {
    show('agreed');
    expect(section()).toHaveTextContent('1 of 4 done');
    expect(section()).toHaveTextContent('5 of 5 done');
  });

  it('shows what the evaluator says about a step that is not reached, and nothing where it says nothing', () => {
    show('agreed');
    expect(stepOf('The result was checked and it worked')).toHaveTextContent(
      'Nothing had been tried yet, so there was nothing to check.',
    );
    expect(stepOf('An owner was stated').querySelector('.rp-crit__note')).toBeNull();
  });

  it('keeps the words behind each step closed until asked, and a step with none has nothing to open', () => {
    show('agreed');
    const accepted = stepOf('The customer accepted the plan');
    expect(toggleOf(accepted)).toHaveAttribute('aria-expanded', 'false');
    expect(toggleOf(accepted)).toHaveAccessibleName(
      'Show details for The customer accepted the plan',
    );
    expect(within(stepOf('The customer confirmed it')).queryByRole('button')).toBeNull();
  });

  it('opens a step in place to the trainee’s own words and the customer’s reply, each linked to its turn', async () => {
    show('agreed');
    const accepted = stepOf('The customer accepted the plan');
    await userEvent.click(toggleOf(accepted));
    expect(toggleOf(accepted)).toHaveAttribute('aria-expanded', 'true');
    expect(toggleOf(accepted)).toHaveTextContent('Hide details');
    const quotes = within(accepted).getAllByRole('figure');
    expect(quotes).toHaveLength(2);
    expect(quotes[0]).toHaveTextContent('\u201cDoes that sound right?\u201d');
    expect(quotes[0]).toHaveTextContent('You');
    expect(quotes[1]).toHaveTextContent("\u201cYes, that's right.\u201d");
    expect(quotes[1]).toHaveTextContent('Priya Nair');
    expect(
      within(accepted)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual(['#turn-12', '#turn-13']);
    await userEvent.click(toggleOf(accepted));
    expect(toggleOf(accepted)).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows the customer’s reply for a step that is not reached, when the report names it', async () => {
    show('unresolved');
    const accepted = stepOf('The customer accepted the plan');
    expect(accepted).toHaveTextContent('Not reached');
    await userEvent.click(toggleOf(accepted));
    expect(within(accepted).getByRole('figure')).toHaveTextContent('Soon is not an answer.');
    expect(within(accepted).getByRole('figure')).toHaveTextContent('Marcus Bell');
  });

  it('says "Insufficient evidence" and shows none of the words when the transcript does not back a quote', async () => {
    const report = CALLS.agreed.report;
    const outcome = report.outcome;
    if (!outcome) throw new Error('fixture');
    const tampered: CoachingReport = {
      ...report,
      outcome: {
        ...outcome,
        agreed: outcome.agreed.map((step) => ({
          ...step,
          evidence: step.evidence.map((e) => ({ ...e, quote: 'zebra xylophone quartz' })),
        })),
      },
    };
    show('agreed', tampered);
    const owner = stepOf('An owner was stated');
    await userEvent.click(toggleOf(owner));
    expect(within(owner).getByText('Insufficient evidence')).toBeInTheDocument();
    expect(within(owner).queryByRole('figure')).toBeNull();
    expect(section()).not.toHaveTextContent('zebra xylophone quartz');
    // Where the customer's own turn is named, the transcript's words are still the customer's.
    const accepted = stepOf('The customer accepted the plan');
    await userEvent.click(toggleOf(accepted));
    expect(within(accepted).getAllByRole('figure')).toHaveLength(1);
    expect(within(accepted).getByText('Insufficient evidence')).toBeInTheDocument();
  });

  it('shows one note of insufficient evidence for a step, not one for each quote it names', async () => {
    const report = CALLS.resolved.report;
    const outcome = report.outcome;
    if (!outcome) throw new Error('fixture');
    const [first] = outcome.resolved;
    if (!first) throw new Error('fixture');
    const twice = {
      ...first,
      evidence: [
        { turnIndex: 4, quote: 'not said here' },
        { turnIndex: 4, quote: 'nor here' },
      ],
    };
    show('resolved', { ...report, outcome: { ...outcome, resolved: [twice] } });
    const step = stepOf('The evidence supports the direction');
    await userEvent.click(toggleOf(step));
    expect(within(step).getAllByText('Insufficient evidence')).toHaveLength(1);
  });

  it('adds one calm line to an agreed next step and to an unresolved call: being on the right track is not a fix', () => {
    const line = 'Being on the right track does not mean the issue is solved.';
    show('agreed');
    expect(section()).toHaveTextContent(line);
    expect(section()).toHaveTextContent('It can justify an agreed next step.');
    cleanup();
    show('unresolved');
    expect(section()).toHaveTextContent(line);
    cleanup();
    show('resolved');
    expect(section()).not.toHaveTextContent(line);
  });

  it('lists what was missing as a plain list, and only when something was', () => {
    show('unresolved');
    const missing = within(section()).getByRole('heading', { name: 'What was missing' });
    const items = within(missing.parentElement as HTMLElement).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(CALLS.unresolved.report.outcome?.missing);
    cleanup();
    show('resolved');
    expect(screen.queryByRole('heading', { name: 'What was missing' })).toBeNull();
  });

  it('renders nothing for a report saved before outcomes were read from the call', () => {
    const { container } = show('strong');
    expect(container).toBeEmptyDOMElement();
    cleanup();
    const old = show('resolved', asVersion1(CALLS.resolved.report));
    expect(old.container).toBeEmptyDOMElement();
    expect(screen.queryByRole('region', { name: 'Outcome' })).toBeNull();
  });

  it('writes what the evaluator wrote as text, never as markup', () => {
    const report = CALLS.agreed.report;
    const outcome = report.outcome;
    if (!outcome) throw new Error('fixture');
    const markup = '<b id="injected">bold</b><img src=x onerror=alert(1)>';
    const { container } = show('agreed', {
      ...report,
      outcome: {
        ...outcome,
        summary: `Agreed next step ${markup}`,
        missing: [markup],
        agreed: outcome.agreed.map((step, at) => (at === 0 ? { ...step, note: markup } : step)),
      },
    });
    expect(container.querySelector('#injected, img')).toBeNull();
    expect(section()).toHaveTextContent('<b id="injected">bold</b>');
  });

  it('opens every step for paper, and closes them again afterwards', () => {
    show('agreed');
    const toggles = () => screen.queryAllByRole('button', { name: /^Show details/ });
    expect(toggles().length).toBeGreaterThan(3);
    act(() => {
      window.dispatchEvent(new Event('beforeprint'));
    });
    expect(toggles()).toHaveLength(0);
    for (const button of screen.getAllByRole('button', { name: /^Hide details/ })) {
      expect(button).toHaveAttribute('aria-expanded', 'true');
    }
    act(() => {
      window.dispatchEvent(new Event('afterprint'));
    });
    expect(toggles().length).toBeGreaterThan(3);
  });

  it('names every button and link, and keeps its list items inside its lists', () => {
    show('agreed');
    for (const control of [...screen.getAllByRole('button'), ...screen.queryAllByRole('link')]) {
      expect(control).toHaveAccessibleName();
    }
    for (const item of within(section()).getAllByRole('listitem')) {
      expect(item.closest('ul')).not.toBeNull();
    }
  });
});
