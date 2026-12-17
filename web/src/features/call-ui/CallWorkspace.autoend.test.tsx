import { act, cleanup, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { CallSnapshot } from '../call/contract.ts';
import { describeProblem } from '../call/problems.ts';
import { FIXTURES, type FixtureName } from './call-fixtures.ts';
import { clearViewport, fakeActions, renderCall } from './test-utils.tsx';

// When the customer closes the call (the outcome is reached, the engineer said goodbye and the
// customer answered) the screen ends it for the trainee, by the road End and review takes. These
// tests drive the screen with snapshots and fake actions; the same thing on the real engine, with a
// fake server, is in CallWorkspace.integration.test.tsx.

afterEach(() => {
  cleanup();
  clearViewport();
});

const SESSION = 'ses_fixture_priya';
const CLOSED = { outcome: 'agreed-next-step', closed: true } as const;
const NOT_CLOSED = { outcome: 'resolved', closed: false } as const;

/** A fixture with the server's word on where the call stands (closed, unless said otherwise). */
const call = (name: FixtureName, progress: CallSnapshot['progress'] = CLOSED): CallSnapshot => ({
  ...FIXTURES[name].snapshot,
  progress,
});

const settle = () => act(async () => undefined);
const header = () => document.querySelector('header') as HTMLElement;

describe('a call the customer has closed', () => {
  it('ends by itself, by the road End and review takes, and opens the report once', async () => {
    const onEnded = vi.fn();
    const onEndingChange = vi.fn();
    const { actions, update } = renderCall(call('mic-ready', NOT_CLOSED), {
      onEnded,
      onEndingChange,
    });
    await settle();
    expect(actions.endCall).not.toHaveBeenCalled();

    update(call('mic-ready'));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
    // The page is told ending began, so it holds back its own way to the report; the screen opens it.
    expect(onEndingChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(onEnded).toHaveBeenCalledExactlyOnceWith(SESSION);
  });

  it('does the same in Guided practice and in Assessment practice', async () => {
    for (const name of ['guided-hints', 'mic-ready'] as const) {
      const { actions } = renderCall(call(name));
      await settle();
      expect(actions.endCall, name).toHaveBeenCalledTimes(1);
      cleanup();
    }
  });

  it('ends one that was already closed when the screen first drew it, once it has settled', async () => {
    const { actions } = renderCall(call('hands-free-ready'));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
  });

  it('does not end a call the customer has not closed, whatever it has reached', async () => {
    for (const progress of [
      { outcome: 'resolved', closed: false },
      { outcome: 'agreed-next-step', closed: false },
      { outcome: 'unresolved', closed: false },
      null,
    ] as const) {
      const { actions } = renderCall(call('mic-ready', progress));
      await settle();
      expect(actions.endCall, JSON.stringify(progress)).not.toHaveBeenCalled();
      cleanup();
    }
  });

  it('waits until the customer has finished speaking, and until nothing is in flight', async () => {
    const { actions, update } = renderCall(call('customer-speaking'));
    await settle();
    expect(actions.endCall).not.toHaveBeenCalled();
    // Their words are heard, a message is being turned into text, sent, or sent again, or the line is down.
    for (const name of [
      'processing-speech',
      'transcript-available',
      'retrying',
      'offline',
      'hands-free-customer-speaking',
    ] as const) {
      update(call(name));
      await settle();
      expect(actions.endCall, name).not.toHaveBeenCalled();
    }
    update(call('mic-ready'));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
  });

  it('does not cut off a goodbye that was paused: the reply is still to be heard', async () => {
    const paused = { ...call('paused'), phase: 'customer-speaking' as const };
    const { actions, update } = renderCall(paused);
    await settle();
    expect(actions.endCall).not.toHaveBeenCalled();
    update(call('paused'));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
  });

  it('ends exactly once: a new snapshot, a re-render or an end that failed does not end it again', async () => {
    const endCall = vi.fn(async () => null);
    const onEndingChange = vi.fn();
    const { actions, update } = renderCall(call('mic-ready'), {
      actions: fakeActions({ endCall }),
      onEndingChange,
    });
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
    expect(onEndingChange.mock.calls).toEqual([[true], [false]]);

    update({ ...call('mic-ready'), elapsedSeconds: 99, micLevel: 0.3 });
    update(call('hands-free-ready'));
    update(call('mic-ready'));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
  });

  it('takes the trainee to the end dialog when it could not end, where the failure is told and they decide', async () => {
    const user = userEvent.setup();
    const endCall = vi.fn(async () => null);
    const failed = { ...call('mic-ready'), problem: describeProblem('end-failed') };
    const { actions } = renderCall(failed, { actions: fakeActions({ endCall }) });
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
    const question = screen.getByRole('dialog', { name: 'End the call?' });
    expect(within(question).getByText('We could not end the call.')).toBeInTheDocument();
    // They can carry on, and the screen does not end the call over them.
    await user.click(within(question).getByRole('button', { name: 'Continue call' }));
    await settle();
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
  });

  it('ends a call that goes on and is closed again, as a new close', async () => {
    const { actions, update } = renderCall(call('mic-ready'));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
    // The trainee carried on (the server no longer says it is closed), and the customer closed it again.
    update(call('mic-ready', NOT_CLOSED));
    await settle();
    update(call('mic-ready'));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(2);
  });

  it('holds off while a problem blocks the call, and ends when it is gone; a smaller one does not hold it', async () => {
    const blocked = { ...call('mic-ready'), problem: describeProblem('reply-failed') };
    const { actions, update } = renderCall(blocked);
    await settle();
    expect(blocked.problem?.severity).toBe('blocking');
    expect(actions.endCall).not.toHaveBeenCalled();
    update(call('mic-ready'));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
    cleanup();

    const degraded = { ...call('mic-ready'), problem: describeProblem('voice-generation-failed') };
    expect(degraded.problem?.severity).toBe('degraded');
    const again = renderCall(degraded);
    await settle();
    expect(again.actions.endCall).toHaveBeenCalledTimes(1);
  });

  it('never ends a call that is already ending or over', async () => {
    for (const name of ['ending', 'evaluating', 'completed'] as const) {
      const { actions } = renderCall(call(name));
      await settle();
      expect(actions.endCall, name).not.toHaveBeenCalled();
      cleanup();
    }
  });

  it('never ends a call before it has begun: the pre-flight is not a call', async () => {
    const { actions } = renderCall(call('preflight-voice'));
    await settle();
    expect(actions.endCall).not.toHaveBeenCalled();
  });
});

describe('the end dialog and the trainee’s own decision', () => {
  it('does not end the call over the dialog the trainee has open, or after they chose to carry on', async () => {
    const user = userEvent.setup();
    const { actions, update } = renderCall(call('mic-ready'), { initialUi: { endOpen: true } });
    await settle();
    expect(screen.getByRole('dialog', { name: 'End the call?' })).toBeInTheDocument();
    expect(actions.endCall).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Continue call' }));
    await settle();
    expect(screen.queryByRole('dialog', { name: 'End the call?' })).toBeNull();
    // They chose to carry on: the screen does not overrule them.
    expect(actions.endCall).not.toHaveBeenCalled();
    update({ ...call('mic-ready'), elapsedSeconds: 120 });
    await settle();
    expect(actions.endCall).not.toHaveBeenCalled();
  });

  it('leaves the manual End call as it was: the dialog asks, and End and review ends the call once', async () => {
    const user = userEvent.setup();
    const onEnded = vi.fn();
    const { actions } = renderCall(call('mic-ready', NOT_CLOSED), { onEnded });
    await user.click(within(header()).getByRole('button', { name: 'End call' }));
    expect(screen.getByRole('dialog', { name: 'End the call?' })).toBeInTheDocument();
    expect(actions.endCall).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'End and review' }));
    await settle();
    expect(actions.endCall).toHaveBeenCalledTimes(1);
    expect(onEnded).toHaveBeenCalledExactlyOnceWith(SESSION);
  });

  it('keeps End call in the bar while the customer has closed the call, until the call is over', async () => {
    const endCall = vi.fn(async () => null);
    renderCall(call('mic-ready'), { actions: fakeActions({ endCall }) });
    await settle();
    const end = within(header()).getByRole('button', { name: 'End call' });
    expect(end).not.toHaveAttribute('aria-disabled', 'true');
  });
});

describe('what a screen reader hears when the customer closes the call', () => {
  const said = 'The customer closed the call. Preparing your review.';
  const momentOf = () => screen.getByRole('dialog', { name: 'Ending and preparing your review' });
  const regionOf = (dialog: HTMLElement) =>
    dialog.querySelector('[role="status"][aria-live="polite"]');

  it('says it once, politely, in the call-ended moment: the page behind a dialog is silent', async () => {
    vi.useFakeTimers();
    try {
      const { update } = renderCall(call('mic-ready'));
      await settle();
      // The engine has begun ending, and the screen shows the moment.
      update(call('ending'));
      expect(regionOf(momentOf())).toHaveTextContent(said);
      expect(momentOf().textContent).toContain('Call ended');
      // It is not said a second time when the moment moves on to the next step.
      act(() => {
        vi.advanceTimersByTime(8000);
      });
      update(call('evaluating'));
      expect(regionOf(momentOf())).toBeEmptyDOMElement();
    } finally {
      vi.useRealTimers();
    }
  });

  it('says nothing of the kind when the trainee ended the call themselves', async () => {
    const { update } = renderCall('end-confirm');
    update(FIXTURES.ending.snapshot);
    expect(regionOf(momentOf())).toBeEmptyDOMElement();
    expect(momentOf().textContent).not.toContain('The customer closed');
  });
});
