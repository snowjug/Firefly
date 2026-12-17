import { act, cleanup, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { CallSnapshot } from '../call/contract.ts';
import { FIXTURES } from './call-fixtures.ts';
import { OUTCOME_CUE_LINE } from './call-model.ts';
import { announced, clearViewport, renderCall, WIDTH } from './test-utils.tsx';

afterEach(() => {
  cleanup();
  clearViewport();
  vi.useRealTimers();
});

const cue = () => document.querySelector<HTMLElement>('.cw-outcome');
const guided = (progress: CallSnapshot['progress']): CallSnapshot => ({
  ...FIXTURES['guided-hints'].snapshot,
  progress,
});
const AGREED = { outcome: 'agreed-next-step', closed: false } as const;
const RESOLVED = { outcome: 'resolved', closed: false } as const;
const UNRESOLVED = { outcome: 'unresolved', closed: false } as const;

describe('the outcome cue of Guided practice', () => {
  it('says what the call reached and one short line, once there is an outcome', () => {
    renderCall('guided-outcome-agreed');
    expect(cue()).toHaveTextContent('Outcome reached: Agreed next step');
    expect(cue()).toHaveTextContent(OUTCOME_CUE_LINE);
    expect(OUTCOME_CUE_LINE).toBe('You can wrap up and end the call, or keep going.');
    cleanup();
    renderCall('guided-outcome-resolved');
    expect(cue()).toHaveTextContent('Outcome reached: Resolved');
    expect(cue()).toHaveAttribute('data-outcome', 'resolved');
  });

  it('is not there before an outcome, for a server that says nothing, or in Assessment practice', () => {
    renderCall(guided(UNRESOLVED));
    expect(cue()).toBeNull();
    cleanup();
    renderCall('guided-hints');
    expect(cue()).toBeNull();
    cleanup();
    // Assessment practice shows no cues, whatever the call has reached.
    renderCall('assessment-outcome-reached');
    expect(cue()).toBeNull();
    expect(screen.queryByText(/Outcome reached/)).toBeNull();
  });

  it('comes and goes with the outcome the server reports', () => {
    const { update } = renderCall(guided(UNRESOLVED));
    expect(cue()).toBeNull();
    update(guided(AGREED));
    expect(cue()).toHaveTextContent('Agreed next step');
    update(guided(RESOLVED));
    expect(cue()).toHaveTextContent('Resolved');
    update(guided(UNRESOLVED));
    expect(cue()).toBeNull();
  });

  it.each([WIDTH.narrow, WIDTH.medium, WIDTH.wide])(
    'sits at the foot of the transcript, above the tips and outside the call controls, at %i px',
    (width) => {
      renderCall('guided-outcome-agreed', { width });
      const block = cue() as HTMLElement;
      const strip = screen.getByRole('region', { name: 'Tips for this call' });
      const controls = screen.getByRole('group', { name: 'Call controls' });
      expect(block.closest('.cw-transcript')).not.toBeNull();
      expect(block.compareDocumentPosition(strip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(controls.contains(block)).toBe(false);
      expect(block.closest('.cw-dock')).toBeNull();
    },
  );

  it('is kept where there is no room for the tips, because the call can still be wrapped up', () => {
    renderCall('guided-outcome-agreed', { width: WIDTH.narrow, height: 568 });
    expect(screen.queryByRole('region', { name: 'Tips for this call' })).toBeNull();
    expect(cue()).not.toBeNull();
  });

  it('is said once, politely, when it first appears, and again only when the outcome changes', () => {
    vi.useFakeTimers();
    const { update } = renderCall(guided(UNRESOLVED));
    expect(announced()).toBe('');
    update(guided(AGREED));
    const sentence =
      'Outcome reached: Agreed next step. You can wrap up and end the call, or keep going.';
    expect(announced()).toBe(sentence);

    // The sentence is read and the region emptied. The call going on is not a reason to say it again.
    act(() => {
      vi.advanceTimersByTime(8000);
    });
    expect(announced()).toBe('');
    update({ ...guided(AGREED), elapsedSeconds: 400 });
    update({ ...guided({ outcome: 'agreed-next-step', closed: false }), micLevel: 0.2 });
    expect(announced()).toBe('');

    // A new outcome is news.
    update(guided(RESOLVED));
    expect(announced()).toBe(
      'Outcome reached: Resolved. You can wrap up and end the call, or keep going.',
    );
  });

  it('takes no focus, is not a live region and asks for nothing to be pressed', async () => {
    const { update } = renderCall(guided(UNRESOLVED));
    const mute = within(screen.getByRole('group', { name: 'Call controls' })).getByRole('button', {
      name: 'Mute',
    });
    mute.focus();
    update(guided(AGREED));
    expect(mute).toHaveFocus();
    const block = cue() as HTMLElement;
    expect(block.querySelector('button, a, input, [tabindex]')).toBeNull();
    expect(block.querySelector('[aria-live], [role="status"], [role="alert"]')).toBeNull();
    // Nothing about it is a command: the keyboard goes through the screen as it did.
    await userEvent.setup().tab();
    expect(block.contains(document.activeElement)).toBe(false);
  });

  it('is an icon and words: calm, and never a score, a count or a mark', () => {
    renderCall('guided-outcome-agreed');
    const block = cue() as HTMLElement;
    expect(block.querySelectorAll('svg')).toHaveLength(1);
    expect(block.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(block.textContent).not.toMatch(/\bscore\b|\bpoints?\b|\bgrade\b|\d/i);
    expect(block.querySelectorAll('p')).toHaveLength(2);
  });

  it('keeps the heading levels of the screen in order with the cue on it', () => {
    renderCall('guided-outcome-agreed');
    const levels = screen.getAllByRole('heading').map((heading) => Number(heading.tagName[1]));
    expect(levels[0]).toBe(1);
    levels
      .slice(1)
      .forEach((level, index) => expect(level - (levels[index] as number)).toBeLessThanOrEqual(1));
  });
});

describe('the outcome cue’s stylesheet', () => {
  const css = readFileSync(resolve('web/src/features/call-ui/outcome.css'), 'utf8').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  );

  it('uses tokens only and no colour of alarm, so it is calm in both themes', () => {
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/);
    const tokens = [...css.matchAll(/var\((--[\w-]+)/g)].map((match) => match[1] as string);
    expect(tokens.length).toBeGreaterThan(8);
    for (const token of tokens) {
      expect(token, 'a colour of alarm in the outcome cue').not.toMatch(
        /danger|error|warning|angry|frustrated|escalat|critical/,
      );
    }
  });

  it('draws its edge for forced colours, and moves nothing of its own', () => {
    expect(css).toMatch(/@media \(forced-colors: active\)/);
    expect(css).not.toMatch(/animation|transition|@keyframes/);
  });
});
