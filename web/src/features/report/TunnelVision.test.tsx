import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { CoachingReport } from '#shared/domain/report.ts';
import { TunnelVisionSection } from './TunnelVision.tsx';
import { evidenceTurns } from './evidence-model.ts';
import { EvidenceProvider } from './evidence.tsx';
import { CALLS, asVersion1, type CallName } from './fixtures.ts';
import { PrintProvider } from './print.tsx';

afterEach(cleanup);

function show(name: CallName, report: CoachingReport = CALLS[name].report) {
  return render(
    <PrintProvider>
      <EvidenceProvider turns={evidenceTurns(CALLS[name].session)}>
        <TunnelVisionSection report={report} />
      </EvidenceProvider>
    </PrintProvider>,
  );
}

const section = () => screen.getByRole('region', { name: 'Tunnel vision' });
/** The part of the section under this sub-heading. */
const part = (title: string) =>
  within(section()).getByRole('heading', { level: 3, name: title }).parentElement as HTMLElement;
const found = () => {
  const value = CALLS.tunnel.report.tunnelVision;
  if (!value) throw new Error('fixture');
  return value;
};

describe('the tunnel vision section', () => {
  it('opens with one calm sentence that names the explanation, under the section’s heading', () => {
    show('tunnel');
    expect(screen.getByRole('heading', { level: 2, name: 'Tunnel vision' })).toBeInTheDocument();
    expect(section()).toHaveAttribute('id', 'tunnel-vision');
    expect(section().querySelector('.rp-section__lead')).toHaveTextContent(
      'You kept coming back to one explanation (\u201cVPN\u201d) while the call gave reasons to doubt it.',
    );
  });

  it('has its five parts in order, each under a sub-heading', () => {
    show('tunnel');
    expect(
      within(section())
        .getAllByRole('heading')
        .map((h) => [Number(h.tagName[1]), h.textContent]),
    ).toEqual([
      [2, 'Tunnel vision'],
      [3, 'The explanation you chose'],
      [3, 'Why it did not hold'],
      [3, 'Alternatives never explored'],
      [3, 'A check that would tell them apart'],
      [3, 'A better question for next time'],
    ]);
  });

  it('shows the explanation they chose in their own words: where they settled on it first, then where they kept to it', () => {
    show('tunnel');
    const chosen = part('The explanation you chose');
    expect(chosen.querySelector('.rp-field__label')).toHaveTextContent('Where you settled on it');
    const quotes = within(chosen).getAllByRole('figure');
    expect(quotes.map((q) => q.querySelector('blockquote')?.textContent)).toEqual(
      found().followed.map((e) => `\u201c${e.quote}\u201d`),
    );
    expect(chosen.querySelectorAll('.rp-field__label')[1]).toHaveTextContent(
      'Where you kept to it',
    );
    expect(quotes.map((q) => within(q).getByRole('link').getAttribute('href'))).toEqual([
      '#turn-2',
      '#turn-4',
      '#turn-6',
      '#turn-8',
    ]);
    for (const quote of quotes) expect(quote).toHaveTextContent('You');
  });

  it('shows the customer’s replies that pointed the other way, whole and linked to their turns, when they did', () => {
    show('tunnel');
    const why = part('Why it did not hold');
    expect(why).toHaveTextContent('What the customer said pointed the other way.');
    const replies = within(why).getAllByRole('figure');
    expect(replies.map((r) => r.querySelector('blockquote')?.textContent)).toEqual([
      '\u201cNo, they are on the office network. There is no VPN on those PCs at all.\u201d',
      '\u201cI am quite sure there is no VPN client on them. Nobody has set one up. Can we look at something else?\u201d',
      '\u201cI just told you, there is no VPN. We did get a Windows update last week, if that matters.\u201d',
    ]);
    for (const reply of replies) expect(reply).toHaveTextContent('Aisha Rahman');
    expect(replies.map((r) => within(r).getByRole('link').getAttribute('href'))).toEqual([
      '#turn-3',
      '#turn-5',
      '#turn-7',
    ]);
  });

  it('says plainly that nothing backed it, and shows no customer words, when the customer never contradicted it', () => {
    const report = {
      ...CALLS.tunnel.report,
      tunnelVision: { ...found(), basis: 'unsupported' as const, customerTurns: [] },
    };
    show('tunnel', report);
    const why = part('Why it did not hold');
    expect(why).toHaveTextContent('Nothing the customer told you in the call backed it.');
    expect(within(why).queryByRole('figure')).toBeNull();
    expect(why).not.toHaveTextContent('pointed the other way');
  });

  it('lists the alternatives never explored, critical first, with how much each mattered in words', () => {
    show('tunnel');
    const items = within(part('Alternatives never explored')).getAllByRole('listitem');
    expect(
      items.map((item) => [
        item.querySelector('.rp-tunnel__alt-label')?.textContent,
        item.querySelector('.ff-tag')?.textContent,
      ]),
    ).toEqual([
      ['A headset driver was updated on Monday', 'Importance: Critical'],
      ['A Windows update was pushed last week', 'Importance: Important'],
      ['All the affected PCs are shared desktops', 'Importance: Important'],
    ]);
  });

  it('gives the check that would tell them apart, and a better question as a quote-style block with what it is', () => {
    show('tunnel');
    expect(part('A check that would tell them apart')).toHaveTextContent(found().check);
    const question = within(part('A better question for next time')).getByRole('figure');
    expect(question.querySelector('blockquote')).toHaveTextContent(
      `\u201c${found().betterQuestion}\u201d`,
    );
    expect(question).toHaveTextContent(
      'Wording to try for this call, written by the coaching. Use your own words.',
    );
    // It is a suggestion, not words that were said: it carries no turn and no "You".
    expect(within(question).queryByRole('link')).toBeNull();
    expect(question).not.toHaveTextContent(/\bYou\b(?! own)/);
  });

  it('ends with the footnote that a short, decisive investigation is good practice and not this', () => {
    show('tunnel');
    const note = section().querySelector('.rp-tunnel__note') as HTMLElement;
    expect(note).toHaveTextContent(
      'A short investigation that finds decisive evidence is good practice, not tunnel vision. This is only raised when the same explanation was followed again and again.',
    );
    expect(note.querySelector('svg')).not.toBeNull();
    expect(section().lastElementChild).toBe(note);
  });

  it('is calm: no warning or error colour, no alert, no accusation, no score', () => {
    show('tunnel');
    expect(
      section().querySelector('.ff-badge--warning, .ff-badge--danger, .ff-message'),
    ).toBeNull();
    expect(section().querySelector('[role="alert"], [role="status"]')).toBeNull();
    expect(section().textContent).not.toMatch(
      /\bfail|\bwrong\b|\bfault\b|\bblame|\bscore\b|\d\s?%/i,
    );
  });

  it('says "Insufficient evidence" and shows none of the words when the transcript does not back their quotes', () => {
    const tampered: CoachingReport = {
      ...CALLS.tunnel.report,
      tunnelVision: {
        ...found(),
        followed: found().followed.map((e) => ({ ...e, quote: 'zebra xylophone quartz' })),
      },
    };
    show('tunnel', tampered);
    expect(section()).not.toHaveTextContent('zebra xylophone quartz');
    expect(
      within(part('The explanation you chose')).getAllByText('Insufficient evidence'),
    ).toHaveLength(4);
    // The customer's words are the transcript's own, so they are still there.
    expect(within(part('Why it did not hold')).getAllByRole('figure')).toHaveLength(3);
  });

  it('shows no quote at a turn that is not the trainee’s, however the report names it', () => {
    const wrongTurn: CoachingReport = {
      ...CALLS.tunnel.report,
      tunnelVision: {
        ...found(),
        followed: [{ turnIndex: 3, quote: 'There is no VPN on those PCs at all.' }],
      },
    };
    show('tunnel', wrongTurn);
    expect(
      within(part('The explanation you chose')).getByText('Insufficient evidence'),
    ).toBeVisible();
    expect(within(part('The explanation you chose')).queryByRole('figure')).toBeNull();
  });

  it('is drawn for no report that did not find it: absent, null, or one saved before it was read', () => {
    const { container } = show('strong');
    expect(container).toBeEmptyDOMElement();
    cleanup();
    expect(
      show('tunnel', { ...CALLS.tunnel.report, tunnelVision: null }).container,
    ).toBeEmptyDOMElement();
    cleanup();
    expect(show('tunnel', asVersion1(CALLS.tunnel.report)).container).toBeEmptyDOMElement();
    cleanup();
    for (const name of ['resolved', 'agreed', 'unresolved'] as const) {
      expect(show(name).container, name).toBeEmptyDOMElement();
      cleanup();
    }
  });

  it('writes what the evaluator wrote as text, never as markup', () => {
    const markup = '<b id="injected">bold</b><img src=x onerror=alert(1)>';
    const { container } = show('tunnel', {
      ...CALLS.tunnel.report,
      tunnelVision: { ...found(), check: markup, betterQuestion: markup, topic: 'VPN' },
    });
    expect(container.querySelector('#injected, img')).toBeNull();
    expect(section()).toHaveTextContent('<b id="injected">bold</b>');
  });

  it('names every link and keeps its list items inside its lists', () => {
    show('tunnel');
    for (const link of screen.getAllByRole('link')) expect(link).toHaveAccessibleName();
    for (const item of within(section()).getAllByRole('listitem')) {
      expect(item.closest('ul')).not.toBeNull();
    }
  });
});
