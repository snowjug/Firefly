import { describe, expect, it } from 'vitest';
import { CALL_NAMES } from '../fixtures.ts';
import { quoteMatchesTurn } from '../evidence-model.ts';
import { GALLERY_STATES, galleryScenario } from './states.ts';

const sessionOf = async (state: string) => {
  const { client } = await galleryScenario(state);
  return client.getSession('gallery', new AbortController().signal);
};

describe('the report gallery', () => {
  it('has a state for every call, including the ones that read how the call ended', async () => {
    for (const name of ['resolved', 'agreed', 'unresolved', 'tunnel']) {
      expect(GALLERY_STATES, name).toContain(name);
      expect(CALL_NAMES, name).toContain(name);
    }
    const session = await sessionOf('tunnel');
    expect(session.status).toBe('completed');
    expect(session.report?.tunnelVision?.topic).toBe('VPN');
    expect((await sessionOf('agreed')).report?.outcome?.status).toBe('agreed-next-step');
  });

  it('shows how an older report looks without them: no outcome, no tunnel vision', async () => {
    const report = (await sessionOf('version-1')).report;
    expect(report?.outcome).toBeUndefined();
    expect(report?.tunnelVision).toBeUndefined();
  });

  it('has a state whose outcome and tunnel vision quote words the transcript does not hold', async () => {
    const session = await sessionOf('tampered-tunnel');
    const report = session.report;
    const said = (turnIndex: number, quote: string) => {
      const turn = session.turns.find((t) => t.index === turnIndex);
      return turn !== undefined && quoteMatchesTurn(turn.text, quote);
    };
    const quotes = [
      ...(report?.tunnelVision?.followed ?? []),
      ...[...(report?.outcome?.resolved ?? []), ...(report?.outcome?.agreed ?? [])].flatMap(
        (step) => step.evidence,
      ),
    ];
    expect(quotes.length).toBeGreaterThan(4);
    for (const quote of quotes) expect(said(quote.turnIndex, quote.quote)).toBe(false);
    // The call itself is untouched.
    expect(session.turns).toHaveLength((await sessionOf('tunnel')).turns.length);
  });
});
