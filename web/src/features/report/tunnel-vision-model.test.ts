import { describe, expect, it } from 'vitest';
import type { TunnelVision } from '#shared/domain/report.ts';
import { CALLS } from './fixtures.ts';
import { evidenceTurns, turnLookup } from './evidence-model.ts';
import {
  CONTRADICTED_SENTENCE,
  TUNNEL_FOOTNOTE,
  TUNNEL_PARTS,
  UNSUPPORTED_SENTENCE,
  customerReplies,
  hasTunnelVision,
  orderedAlternatives,
  tunnelLead,
  tunnelVisionView,
} from './tunnel-vision-model.ts';

const turns = turnLookup(evidenceTurns(CALLS.tunnel.session));
const found = (): TunnelVision => {
  const value = CALLS.tunnel.report.tunnelVision;
  if (!value) throw new Error('The tunnel vision fixture has none');
  return value;
};

describe('tunnelLead', () => {
  it('is one calm sentence that names the explanation in quotes and says the call gave reasons to doubt it', () => {
    expect(tunnelLead('VPN')).toBe(
      'You kept coming back to one explanation (\u201cVPN\u201d) while the call gave reasons to doubt it.',
    );
  });
});

describe('the words of the section', () => {
  it('names its five parts in the order they read', () => {
    expect(Object.values(TUNNEL_PARTS)).toEqual([
      'The explanation you chose',
      'Why it did not hold',
      'Alternatives never explored',
      'A check that would tell them apart',
      'A better question for next time',
    ]);
  });

  it('says what it is not: a short, decisive investigation is good practice', () => {
    expect(TUNNEL_FOOTNOTE).toBe(
      'A short investigation that finds decisive evidence is good practice, not tunnel vision. This is only raised when the same explanation was followed again and again.',
    );
    expect(UNSUPPORTED_SENTENCE).toBe('Nothing the customer told you in the call backed it.');
  });
});

describe('orderedAlternatives', () => {
  it('lists critical before important before helpful, keeping the report’s order among equals, with the importance in words', () => {
    const list = orderedAlternatives([
      { factId: 'a', label: 'Helpful one', importance: 'helpful' },
      { factId: 'b', label: 'Important one', importance: 'important' },
      { factId: 'c', label: 'Critical one', importance: 'critical' },
      { factId: 'd', label: 'Important two', importance: 'important' },
    ]);
    expect(list.map((a) => [a.factId, a.word])).toEqual([
      ['c', 'Critical'],
      ['b', 'Important'],
      ['d', 'Important'],
      ['a', 'Helpful'],
    ]);
  });

  it('keeps the label as the report wrote it, in the page’s voice', () => {
    const [first] = orderedAlternatives([
      { factId: 'x', label: 'The engineer never asked about drivers', importance: 'critical' },
    ]);
    expect(first?.label).toBe('You never asked about drivers');
  });
});

describe('customerReplies', () => {
  it('gives the customer’s turns from the transcript, once each, in call order', () => {
    const replies = customerReplies(turns, [7, 3, 3, 5]);
    expect(replies.map((r) => r.index)).toEqual([3, 5, 7]);
    expect(replies.every((r) => r.role === 'customer')).toBe(true);
    expect(replies[0]?.text).toBe(
      'No, they are on the office network. There is no VPN on those PCs at all.',
    );
  });

  it('never quotes the trainee as the customer, and skips a turn the call does not have', () => {
    expect(customerReplies(turns, [2, 4, 99])).toEqual([]);
    expect(customerReplies(turns, [])).toEqual([]);
  });
});

describe('tunnelVisionView', () => {
  it('starts with the lead, and puts where they settled on it first and where they kept to it after', () => {
    const view = tunnelVisionView(found(), turns);
    expect(view.lead).toBe(tunnelLead('VPN'));
    expect(view.settled).toEqual({
      turnIndex: 2,
      quote: 'That sounds like the VPN dropping the connection.',
    });
    expect(view.kept.map((e) => e.turnIndex)).toEqual([4, 6, 8]);
  });

  it('puts their words in call order even if they were sent out of it, so the first is where they settled', () => {
    const shuffled = { ...found(), followed: [...found().followed].reverse() };
    const view = tunnelVisionView(shuffled, turns);
    expect(view.settled?.turnIndex).toBe(2);
    expect(view.kept.map((e) => e.turnIndex)).toEqual([4, 6, 8]);
  });

  it('shows the customer’s replies that pointed the other way, when they did', () => {
    const view = tunnelVisionView(found(), turns);
    expect(view.why.sentence).toBe(CONTRADICTED_SENTENCE);
    expect(view.why.replies.map((r) => r.index)).toEqual([3, 5, 7]);
  });

  it('says plainly that nothing backed it, and shows no customer words, when the customer never contradicted it', () => {
    const view = tunnelVisionView({ ...found(), basis: 'unsupported', customerTurns: [3] }, turns);
    expect(view.why.sentence).toBe('Nothing the customer told you in the call backed it.');
    expect(view.why.replies).toEqual([]);
  });

  it('keeps the sentence for a contradicted explanation even when none of the replies can be shown', () => {
    const view = tunnelVisionView({ ...found(), customerTurns: [99, 2] }, turns);
    expect(view.why.sentence).toBe(CONTRADICTED_SENTENCE);
    expect(view.why.replies).toEqual([]);
  });

  it('orders the alternatives, and carries the check and the better question as they were written', () => {
    const view = tunnelVisionView(found(), turns);
    expect(view.alternatives.map((a) => a.word)).toEqual(['Critical', 'Important', 'Important']);
    expect(view.check).toBe(found().check);
    expect(view.betterQuestion).toBe(found().betterQuestion);
    expect(view.topic).toBe('VPN');
  });

  it('has no place where they settled for a report that names none of their words, and does not fail', () => {
    const view = tunnelVisionView({ ...found(), followed: [] }, turns);
    expect(view.settled).toBeNull();
    expect(view.kept).toEqual([]);
  });
});

describe('hasTunnelVision', () => {
  it('is true only for a report that found it: absent and null both mean it did not', () => {
    expect(hasTunnelVision(CALLS.tunnel.report)).toBe(true);
    expect(hasTunnelVision(CALLS.strong.report)).toBe(false);
    expect(hasTunnelVision({ ...CALLS.tunnel.report, tunnelVision: null })).toBe(false);
    expect(hasTunnelVision({ ...CALLS.tunnel.report, tunnelVision: undefined })).toBe(false);
  });
});
