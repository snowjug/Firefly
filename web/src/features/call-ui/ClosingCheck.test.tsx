import { act, render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ClosingCheckDTO } from '#shared/domain/api.ts';
import {
  CLOSING_CAUSE_ROW,
  CLOSING_CHECK_DEADLINE_MS,
  CLOSING_FIX_ROWS,
  CLOSING_LEAD,
  CLOSING_ROWS,
  ClosingCheck,
  readClosingCheck,
  readClosingChecks,
  readClosingProgress,
  readClosingResolution,
} from './ClosingCheck.tsx';

afterEach(() => {
  vi.useRealTimers();
});

const answer = (checks: Partial<ClosingCheckDTO['checks']> = {}): ClosingCheckDTO => ({
  sessionId: 'ses_check',
  traineeTurns: 6,
  checks: { plan: false, owner: false, updateTime: false, agreement: false, ...checks },
});

/** The answer of a server that also reads how a call is resolved. */
const fuller = (
  more: Pick<ClosingCheckDTO, 'resolution' | 'progress'>,
  checks: Partial<ClosingCheckDTO['checks']> = {},
): ClosingCheckDTO => ({ ...answer(checks), ...more });

const NOTHING_FIXED = {
  criticalChecks: true,
  action: false,
  verification: false,
  confirmation: false,
};

const never = () => new Promise<ClosingCheckDTO>(() => undefined);

describe('the closing check', () => {
  it('asks once when it appears, and says nothing in words while it waits', () => {
    const load = vi.fn(never);
    const { container } = render(<ClosingCheck load={load} />);
    expect(load).toHaveBeenCalledTimes(1);
    const waiting = container.querySelector('.cw-close--loading') as HTMLElement;
    // A skeleton of the same four rows, drawn but not read: nothing to announce, nothing to focus.
    expect(waiting).toHaveAttribute('aria-hidden', 'true');
    expect(waiting.querySelectorAll('li')).toHaveLength(CLOSING_ROWS.length);
    expect(waiting.textContent).toBe('');
    // And the room of the line that comes before them, so the rows do not move when it arrives.
    expect(container.querySelector('.cw-closing__skeleton')).not.toBeNull();
    expect(container.textContent).toBe('');
  });

  it('says what the rows are in one neutral line before them, and that it is not a score', async () => {
    render(<ClosingCheck load={() => Promise.resolve(answer({ plan: true }))} />);
    const list = await screen.findByRole('list', { name: 'Closing check' });
    expect(CLOSING_LEAD).toBe('What the call has covered so far. This is not a score.');
    const lead = screen.getByText(CLOSING_LEAD);
    expect(lead.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // The line is not one of the rows: they hold the four things and no talk of a score.
    expect(list).not.toContainElement(lead);
    expect(within(list).getAllByRole('listitem')).toHaveLength(CLOSING_ROWS.length);
  });

  it('gives a covered row its mark and leaves the others plain: one tick, and no tick, never a count', async () => {
    render(
      <ClosingCheck
        load={() => Promise.resolve(answer({ plan: true, owner: false, updateTime: false }))}
      />,
    );
    const list = await screen.findByRole('list', { name: 'Closing check' });
    const rows = within(list).getAllByRole('listitem');
    expect(rows.filter((row) => row.classList.contains('cw-close__row--done'))).toHaveLength(1);
    // Each row has one icon whichever it is: the clock for what is not yet covered, the tick for what is.
    for (const row of rows) expect(row.querySelectorAll('svg')).toHaveLength(1);
    expect(within(list).getAllByText('Not yet')).toHaveLength(3);
    expect(within(list).getAllByText('Done')).toHaveLength(1);
  });

  it('lists the four things in order, each by words and not colour alone', async () => {
    render(
      <ClosingCheck
        load={() => Promise.resolve(answer({ plan: true, owner: true, updateTime: false }))}
      />,
    );
    const list = await screen.findByRole('list', { name: 'Closing check' });
    const rows = within(list).getAllByRole('listitem');
    expect(rows.map((row) => row.textContent)).toEqual([
      'Plan statedDone',
      'Owner statedDone',
      'Update time statedNot yet',
      'Customer agreement confirmedNot yet',
    ]);
    expect(list.querySelectorAll('svg')).toHaveLength(4);
    expect(rows.map((row) => row.classList.contains('cw-close__row--done'))).toEqual([
      true,
      true,
      false,
      false,
    ]);
  });

  it('is calm when nothing is done yet: no warning, no alert, no advice about what to say', async () => {
    const { container } = render(<ClosingCheck load={() => Promise.resolve(answer())} />);
    const list = await screen.findByRole('list', { name: 'Closing check' });
    expect(within(list).getAllByText('Not yet')).toHaveLength(4);
    expect(container.querySelector('[role="alert"], [role="status"], [aria-live]')).toBeNull();
    expect(list.textContent).not.toMatch(/should|try|say |must|score|\d/i);
  });

  it('shows nothing at all when the check fails, and no message about it', async () => {
    const load = vi.fn(() => Promise.reject(new Error('The server said no.')));
    const { container } = render(<ClosingCheck load={load} />);
    await act(async () => undefined);
    expect(container).toBeEmptyDOMElement();
  });

  it('shows nothing when what came back is not four yes-or-no answers', async () => {
    const wrong = { sessionId: 's', traineeTurns: 2, checks: { plan: 'yes', owner: true } };
    const { container } = render(
      <ClosingCheck load={() => Promise.resolve(wrong as unknown as ClosingCheckDTO)} />,
    );
    await act(async () => undefined);
    expect(container).toBeEmptyDOMElement();
  });

  it('shows nothing, and asks nothing, when it was given no way to ask', () => {
    const { container } = render(<ClosingCheck />);
    expect(container).toBeEmptyDOMElement();
  });

  it('gives up after a second: it is told to stop, and a late answer is not shown', async () => {
    vi.useFakeTimers();
    let signal!: AbortSignal;
    let respond!: (value: ClosingCheckDTO) => void;
    const load = (given: AbortSignal) => {
      signal = given;
      return new Promise<ClosingCheckDTO>((resolve) => {
        respond = resolve;
      });
    };
    const { container } = render(<ClosingCheck load={load} />);
    act(() => {
      vi.advanceTimersByTime(CLOSING_CHECK_DEADLINE_MS - 1);
    });
    expect(container.querySelector('.cw-close--loading')).not.toBeNull();
    expect(signal.aborted).toBe(false);
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(signal.aborted).toBe(true);
    expect(container).toBeEmptyDOMElement();
    await act(async () => {
      respond(answer({ plan: true }));
    });
    expect(container).toBeEmptyDOMElement();
  });

  it('is told to stop when the dialog goes away before the answer comes', () => {
    let signal!: AbortSignal;
    const { unmount } = render(
      <ClosingCheck
        load={(given) => {
          signal = given;
          return never();
        }}
      />,
    );
    expect(signal.aborted).toBe(false);
    unmount();
    expect(signal.aborted).toBe(true);
  });

  it('is never red: its stylesheet uses no danger, warning or customer-state colour', () => {
    const css = readFileSync(resolve('web/src/features/call-ui/dialogs.css'), 'utf8');
    const rules = [...css.matchAll(/([^{}]*\.cw-close[^{}]*)\{([^}]*)\}/g)];
    expect(rules.length).toBeGreaterThan(3);
    const tokens = rules.flatMap((rule) => [...(rule[2] ?? '').matchAll(/var\((--[\w-]+)/g)]);
    expect(tokens.length).toBeGreaterThan(5);
    for (const [, token] of tokens) {
      expect(token, 'a colour of alarm in the closing check').not.toMatch(
        /danger|error|warning|angry|frustrated|escalat|critical/,
      );
    }
  });
});

describe('reading the closing check', () => {
  it('keeps the four answers and nothing else', () => {
    expect(
      readClosingChecks({
        checks: { plan: true, owner: false, updateTime: true, agreement: false, extra: true },
      }),
    ).toEqual({ plan: true, owner: false, updateTime: true, agreement: false });
  });

  it('refuses anything that is not four booleans', () => {
    expect(readClosingChecks(null)).toBeNull();
    expect(readClosingChecks({})).toBeNull();
    expect(readClosingChecks({ checks: 'done' })).toBeNull();
    expect(readClosingChecks({ checks: { plan: true, owner: true, updateTime: true } })).toBeNull();
    expect(
      readClosingChecks({
        checks: { plan: 1, owner: true, updateTime: true, agreement: true },
      }),
    ).toBeNull();
  });

  it('still reads an answer with only the four booleans, and has nothing more to say about it', () => {
    expect(readClosingCheck(answer({ plan: true }))).toEqual({
      checks: { plan: true, owner: false, updateTime: false, agreement: false },
      resolution: null,
      progress: null,
    });
    expect(readClosingCheck({ checks: { plan: true } })).toBeNull();
  });

  it('reads what a fix needs only when all four of its answers are there', () => {
    expect(readClosingResolution({ resolution: NOTHING_FIXED })).toEqual(NOTHING_FIXED);
    expect(
      readClosingResolution({ resolution: { criticalChecks: true, action: true } }),
    ).toBeNull();
    expect(readClosingResolution({ resolution: { ...NOTHING_FIXED, action: 'yes' } })).toBeNull();
    expect(readClosingResolution({})).toBeNull();
    expect(readClosingResolution(null)).toBeNull();
  });

  it('reads where the call stands only when it names an outcome this knows', () => {
    expect(readClosingProgress({ progress: { outcome: 'resolved', closed: true } })).toEqual({
      outcome: 'resolved',
      closed: true,
    });
    expect(readClosingProgress({ progress: { outcome: 'resolved' } })).toEqual({
      outcome: 'resolved',
      closed: false,
    });
    expect(readClosingProgress({ progress: { outcome: 'on-fire', closed: false } })).toBeNull();
    expect(readClosingProgress({ progress: 'resolved' })).toBeNull();
    expect(readClosingProgress({})).toBeNull();
  });
});

describe('the closing check from a server that also reads how a call is resolved', () => {
  const listOf = () => screen.findByRole('list', { name: 'Closing check' });
  const rowsOf = (list: HTMLElement) =>
    [...list.querySelectorAll('.cw-close__row')].map((row) => row.textContent);

  it('puts one row for the evidence first, then the four rows it always had, then what a fix needs', async () => {
    render(
      <ClosingCheck
        load={() =>
          Promise.resolve(
            fuller(
              { resolution: NOTHING_FIXED },
              { plan: true, owner: true, updateTime: true, agreement: false },
            ),
          )
        }
      />,
    );
    const list = await listOf();
    expect(rowsOf(list)).toEqual([
      'Evidence points to a causeDone',
      'Plan statedDone',
      'Owner statedDone',
      'Update time statedDone',
      'Customer agreement confirmedNot yet',
      'Action takenNot yet',
      'Result checkedNot yet',
      'Customer confirmed it worksNot yet',
    ]);
    expect(CLOSING_CAUSE_ROW.label).toBe('Evidence points to a cause');
    expect(CLOSING_FIX_ROWS.map((row) => row.label)).toEqual([
      'Action taken',
      'Result checked',
      'Customer confirmed it works',
    ]);
  });

  it('keeps the same icon and words for every row, whichever group it is in', async () => {
    render(<ClosingCheck load={() => Promise.resolve(fuller({ resolution: NOTHING_FIXED }))} />);
    const list = await listOf();
    const rows = [...list.querySelectorAll('.cw-close__row')];
    expect(rows).toHaveLength(8);
    for (const row of rows) {
      expect(row.querySelectorAll('svg')).toHaveLength(1);
      expect(row.querySelector('.cw-close__state')?.textContent).toMatch(/^(Done|Not yet)$/);
    }
    expect(rows.filter((row) => row.classList.contains('cw-close__row--done'))).toHaveLength(1);
  });

  it('groups the rows under small headings, so a list of "Not yet" does not read as a failed one', async () => {
    render(<ClosingCheck load={() => Promise.resolve(fuller({ resolution: NOTHING_FIXED }))} />);
    const list = await listOf();
    const next = within(list).getByRole('list', { name: 'Agreed next step' });
    const fix = within(list).getByRole('list', { name: 'Fix' });
    expect(rowsOf(next)).toHaveLength(4);
    expect(rowsOf(fix)).toHaveLength(3);
    // The headings are real headings below the dialog's own, and the first row has none of its own.
    expect(within(list).getByRole('heading', { level: 3, name: 'Agreed next step' })).toBeVisible();
    expect(within(list).getByRole('heading', { level: 3, name: 'Fix' })).toBeVisible();
    expect(within(list).getAllByRole('heading')).toHaveLength(2);
    expect(next).not.toContainElement(
      within(list).getByText(CLOSING_CAUSE_ROW.label, { selector: '.cw-close__label' }),
    );
  });

  it('says where the call stands in one neutral line, with the outcome in words', async () => {
    for (const [outcome, said] of [
      ['resolved', 'Where it stands: Resolved'],
      ['agreed-next-step', 'Where it stands: Agreed next step'],
      ['unresolved', 'Where it stands: Not agreed yet'],
    ] as const) {
      const { container, unmount } = render(
        <ClosingCheck
          load={() =>
            Promise.resolve(
              fuller({ resolution: NOTHING_FIXED, progress: { outcome, closed: false } }),
            )
          }
        />,
      );
      await listOf();
      expect(screen.getByText(said)).toBeInTheDocument();
      expect(container.querySelectorAll('.cw-closing__stands')).toHaveLength(1);
      unmount();
    }
  });

  it('says where it stands even when the rows are only the four, and says nothing when the server does not', async () => {
    const { unmount } = render(
      <ClosingCheck
        load={() =>
          Promise.resolve(fuller({ progress: { outcome: 'agreed-next-step', closed: false } }))
        }
      />,
    );
    const list = await listOf();
    expect(rowsOf(list)).toHaveLength(4);
    expect(within(list).queryAllByRole('heading')).toHaveLength(0);
    expect(screen.getByText('Where it stands: Agreed next step')).toBeInTheDocument();
    unmount();

    const old = render(<ClosingCheck load={() => Promise.resolve(answer({ plan: true }))} />);
    await listOf();
    expect(old.container.querySelector('.cw-closing__stands')).toBeNull();
  });

  it('is as calm as the four rows alone: no alert, no score, no count and nothing about what to say', async () => {
    const { container } = render(
      <ClosingCheck
        load={() =>
          Promise.resolve(
            fuller({
              resolution: {
                criticalChecks: false,
                action: false,
                verification: false,
                confirmation: false,
              },
              progress: { outcome: 'unresolved', closed: false },
            }),
          )
        }
      />,
    );
    await listOf();
    expect(within(container).getAllByText('Not yet')).toHaveLength(8);
    expect(container.querySelector('[role="alert"], [role="status"], [aria-live]')).toBeNull();
    // Apart from the lead line, which says it is not a score, nothing talks of one.
    const lead = container.querySelector('.cw-closing__lead')?.textContent ?? '';
    expect((container.textContent ?? '').replace(lead, '')).not.toMatch(
      /should|try|say |must|score|\d/i,
    );
  });

  it('shows the four rows as they were when the resolution it sends is not all four answers', async () => {
    render(
      <ClosingCheck
        load={() =>
          Promise.resolve({
            ...answer({ plan: true }),
            resolution: { criticalChecks: true, action: true },
          } as unknown as ClosingCheckDTO)
        }
      />,
    );
    const list = await listOf();
    expect(rowsOf(list)).toHaveLength(4);
    expect(within(list).queryAllByRole('heading')).toHaveLength(0);
  });
});
