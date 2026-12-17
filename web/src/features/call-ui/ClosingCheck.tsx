import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { CallProgressDTO, ClosingCheckDTO } from '#shared/domain/api.ts';
import { CALL_OUTCOME_LABELS, type CallOutcome } from '#shared/domain/vocab.ts';
import { cx, Icon, Skeleton } from '../../design/index.ts';

/** How long the check may take. After this it is left out, quietly: ending never waits for it. */
export const CLOSING_CHECK_DEADLINE_MS = 1000;

export type ClosingChecks = ClosingCheckDTO['checks'];
export type ClosingResolution = NonNullable<ClosingCheckDTO['resolution']>;

/** The four things the check looks at, in the words of the dialog. */
export const CLOSING_ROWS = [
  { key: 'plan', label: 'Plan stated' },
  { key: 'owner', label: 'Owner stated' },
  { key: 'updateTime', label: 'Update time stated' },
  { key: 'agreement', label: 'Customer agreement confirmed' },
] as const satisfies ReadonlyArray<{ key: keyof ClosingChecks; label: string }>;

/**
 * What a server that also reads how a call is resolved adds: first a row of its own, whether the
 * evidence points to a cause, and then what a fix needs on top of the agreed next step above.
 */
export const CLOSING_CAUSE_ROW = {
  key: 'criticalChecks',
  label: 'Evidence points to a cause',
} as const satisfies { key: keyof ClosingResolution; label: string };

export const CLOSING_FIX_ROWS = [
  { key: 'action', label: 'Action taken' },
  { key: 'verification', label: 'Result checked' },
  { key: 'confirmation', label: 'Customer confirmed it works' },
] as const satisfies ReadonlyArray<{ key: keyof ClosingResolution; label: string }>;

/** The headings over the two groups of rows, so a list of "Not yet" is not read as a failed one. */
export const CLOSING_GROUPS = { next: 'Agreed next step', fix: 'Fix' } as const;

/**
 * The yes-or-no answers under `value[name]`, only those of `keys`, or null when any of them is
 * missing or is not a boolean.
 */
function booleans<K extends string>(
  value: unknown,
  name: string,
  keys: readonly K[],
): Record<K, boolean> | null {
  const found = (value as Record<string, Record<string, unknown> | undefined> | null)?.[name];
  if (!found || typeof found !== 'object') return null;
  if (!keys.every((key) => typeof found[key] === 'boolean')) return null;
  return Object.fromEntries(keys.map((key) => [key, found[key] === true])) as Record<K, boolean>;
}

/** The four answers, or null when what came back is not four yes-or-no answers. */
export const readClosingChecks = (value: unknown): ClosingChecks | null =>
  booleans(
    value,
    'checks',
    CLOSING_ROWS.map((row) => row.key),
  );

/** What a fix needs, or null when the server does not say (or does not say all of it). */
export const readClosingResolution = (value: unknown): ClosingResolution | null =>
  booleans(
    value,
    'resolution',
    [CLOSING_CAUSE_ROW, ...CLOSING_FIX_ROWS].map((row) => row.key),
  );

/** Where the call stands, or null when the server does not say or says something this does not know. */
export function readClosingProgress(value: unknown): CallProgressDTO | null {
  const progress = (value as { progress?: { outcome?: unknown; closed?: unknown } } | null)
    ?.progress;
  const outcome = progress?.outcome;
  return typeof outcome === 'string' && Object.hasOwn(CALL_OUTCOME_LABELS, outcome)
    ? { outcome: outcome as CallOutcome, closed: progress?.closed === true }
    : null;
}

export interface ClosingCheckView {
  checks: ClosingChecks;
  resolution: ClosingResolution | null;
  progress: CallProgressDTO | null;
}

/**
 * Everything the check can show, or null when there are not even the four answers. The rest is only
 * there when the server sends it, and an answer with the four alone is the whole check as it was.
 */
export function readClosingCheck(value: unknown): ClosingCheckView | null {
  const checks = readClosingChecks(value);
  if (!checks) return null;
  return {
    checks,
    resolution: readClosingResolution(value),
    progress: readClosingProgress(value),
  };
}

/** The one line before the rows: what they are, and that they are not a mark. */
export const CLOSING_LEAD = 'What the call has covered so far. This is not a score.';

type State =
  { status: 'loading' } | { status: 'ready'; view: ClosingCheckView } | { status: 'gone' };

export interface ClosingCheckProps {
  /**
   * Asks the server for the check. Left out, there is no check and nothing is shown. It is called
   * once, when this mounts (the dialog opens), and is told to stop when this unmounts or after the
   * deadline.
   */
  load?: (signal: AbortSignal) => Promise<ClosingCheckDTO>;
}

/** One thing the check looks at: an icon and the word "Done" or "Not yet", never colour alone. */
function Row({ label, done }: { label: string; done: boolean }) {
  return (
    <li className={cx('cw-close__row', done && 'cw-close__row--done')}>
      <Icon name={done ? 'check-circle' : 'clock'} size={18} className="cw-close__icon" />
      <span className="cw-close__label">{label}</span>
      <span className="cw-close__state">{done ? 'Done' : 'Not yet'}</span>
    </li>
  );
}

/** A few rows under a small heading of their own, as one item of the check's list. */
function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="cw-close__group">
      <h3 className="cw-close__heading">{title}</h3>
      <ul className="cw-close__rows" role="list" aria-label={title}>
        {children}
      </ul>
    </li>
  );
}

/**
 * A neutral look at the call as it stands, shown when ending a guided call: one line saying what it
 * is, then a plan, an owner, an update time and the customer's agreement, each "Done" or "Not yet".
 * From a server that also reads how a call is resolved, the rows come in two small groups, the
 * agreed next step and the fix, after one row for whether the evidence points to a cause, and a
 * line says where the call stands. Only a row that is covered has a mark; the rest are quiet, so a
 * list of them does not read as a failed one. It is not a score, it is not red, and it never says
 * what to say. It must never get in the way of ending, so it asks once, shows a short skeleton
 * while it waits, and shows nothing at all (no message) when it fails or is slow.
 */
export function ClosingCheck({ load }: ClosingCheckProps) {
  const [state, setState] = useState<State>(load ? { status: 'loading' } : { status: 'gone' });
  const latest = useRef(load);
  useEffect(() => {
    latest.current = load;
  });

  useEffect(() => {
    const ask = latest.current;
    if (!ask) return;
    const controller = new AbortController();
    let over = false;
    const finish = (next: State) => {
      if (over) return;
      over = true;
      window.clearTimeout(timer);
      setState(next);
    };
    const timer = window.setTimeout(() => {
      controller.abort();
      finish({ status: 'gone' });
    }, CLOSING_CHECK_DEADLINE_MS);
    ask(controller.signal).then(
      (dto) => {
        const view = readClosingCheck(dto);
        finish(view ? { status: 'ready', view } : { status: 'gone' });
      },
      () => finish({ status: 'gone' }),
    );
    return () => {
      over = true;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  if (state.status === 'gone') return null;
  if (state.status === 'loading') {
    return (
      <div className="cw-closing" aria-hidden="true">
        <Skeleton className="cw-closing__skeleton" />
        <ul className="cw-close cw-close--loading" role="list" aria-hidden="true">
          {CLOSING_ROWS.map(({ key }) => (
            <li className="cw-close__row" key={key}>
              <Skeleton className="cw-close__skeleton" />
            </li>
          ))}
        </ul>
      </div>
    );
  }
  const { checks, resolution, progress } = state.view;
  const next = CLOSING_ROWS.map(({ key, label }) => (
    <Row key={key} label={label} done={checks[key]} />
  ));
  return (
    <div className="cw-closing">
      <p className="cw-closing__lead">{CLOSING_LEAD}</p>
      <ul className="cw-close" role="list" aria-label="Closing check">
        {resolution ? (
          <>
            <Row label={CLOSING_CAUSE_ROW.label} done={resolution.criticalChecks} />
            <Group title={CLOSING_GROUPS.next}>{next}</Group>
            <Group title={CLOSING_GROUPS.fix}>
              {CLOSING_FIX_ROWS.map(({ key, label }) => (
                <Row key={key} label={label} done={resolution[key]} />
              ))}
            </Group>
          </>
        ) : (
          next
        )}
      </ul>
      {progress ? (
        <p className="cw-closing__stands">
          Where it stands:{' '}
          {progress.outcome === 'unresolved'
            ? 'Not agreed yet'
            : CALL_OUTCOME_LABELS[progress.outcome].label}
        </p>
      ) : null}
    </div>
  );
}
