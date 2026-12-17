import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../lib/api.ts';
import { flush, Harness } from './testing.ts';

vi.mock('../../lib/api.ts', async (importOriginal) => {
  const actual = await importOriginal<Record<string, unknown>>();
  return {
    ...actual,
    api: {
      getSession: vi.fn(),
      sendMessage: vi.fn(),
      endSession: vi.fn(),
      transcribe: vi.fn(),
      speakTurn: vi.fn(),
    },
  };
});

const h = new Harness(vi.mocked(api));

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-03-02T10:00:30.000Z'));
  vi.clearAllMocks();
  h.setup();
});

afterEach(() => {
  h.teardown();
  vi.useRealTimers();
});

const send = async (text: string) => {
  h.do(() => void h.actions().sendText(text));
  await flush();
};

describe('where the call stands', () => {
  it('is nothing until the server says, so a server that does not read it changes nothing', async () => {
    await h.mount();
    expect(h.snap().progress).toBeNull();
    await h.begin(false);
    await send('Hello, this is Microsoft support.');
    expect(h.snap().progress).toBeNull();
  });

  it('starts from what the session says when it loads', async () => {
    h.server.progress = { outcome: 'agreed-next-step', closed: false };
    await h.mount();
    expect(h.snap().progress).toEqual({ outcome: 'agreed-next-step', closed: false });
  });

  it('follows every reply, and says the customer closed the call with the reply that closes it', async () => {
    h.server.progress = { outcome: 'unresolved', closed: false };
    await h.mount();
    await h.begin(false);
    expect(h.snap().progress).toEqual({ outcome: 'unresolved', closed: false });

    h.server.progress = { outcome: 'resolved', closed: false };
    await send('I have unlocked the account. Could you try signing in?');
    expect(h.snap().progress).toEqual({ outcome: 'resolved', closed: false });

    h.server.progress = { outcome: 'resolved', closed: true };
    await send('Glad that is sorted. Goodbye.');
    expect(h.snap().progress).toEqual({ outcome: 'resolved', closed: true });
  });

  it('keeps the last answer when a reply leaves it out, and never invents one', async () => {
    h.server.progress = { outcome: 'agreed-next-step', closed: false };
    await h.mount();
    await h.begin(false);
    h.server.progress = undefined;
    await send('Thanks, I will call you at three.');
    expect(h.snap().progress).toEqual({ outcome: 'agreed-next-step', closed: false });
    expect(h.snap().turns.at(-1)?.role).toBe('customer');
  });

  it('has nothing to say about a call that has already ended', async () => {
    h.server.status = 'completed';
    h.server.progress = { outcome: 'resolved', closed: true };
    await h.mount();
    expect(h.snap().session?.status).toBe('completed');
    expect(h.snap().progress).toBeNull();
  });
});
