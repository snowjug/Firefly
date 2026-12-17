import { describe, expect, it } from 'vitest';
import type { TunnelVision } from '#shared/domain/report.ts';
import { buildCareContext } from './care/context.ts';
import { buildCallView } from './parts.ts';
import { classified, type Line } from './testing.ts';
import { detectTunnelVision } from './tunnelVision.ts';

// Tunnel vision is only raised for a pattern: one explanation put forward as the cause, followed in
// several turns after the call gave a reason to doubt it, with a relevant alternative never explored.
// A short investigation that finds decisive evidence is good practice, and none of these are flagged.

const HELLO =
  'Hello Maya, this is Sam from the Microsoft support team. What happens when you sign in?';
const open: Line = { say: HELLO, reply: 'It just says my password is wrong.' };
// Lines that ask nothing the case holds an answer to, so what they leave unexplored stays unexplored.
const about = (say: string, reply: string): Line => ({
  say,
  reply,
  cls: { askedQuestion: true, discoveryIntents: [] },
});

const FIXATED: Line[] = [
  open,
  about(
    'It sounds like a VPN problem. Are you connected to the VPN?',
    "I don't use a VPN at home.",
  ),
  about('Please disconnect the VPN and try again.', 'I already tried that and nothing changed.'),
  about("Let's reinstall the VPN client, then.", "I don't think that's it."),
];

const flagged = (lines: Line[], overrides = {}): TunnelVision | null => {
  const call = buildCallView(classified(lines, overrides));
  return detectTunnelVision(call, buildCareContext(call));
};

describe('what is flagged', () => {
  it('flags one explanation followed after the customer said it was not so', () => {
    const found = flagged(FIXATED);
    expect(found).not.toBeNull();
    expect(found).toMatchObject({ topic: 'VPN', basis: 'contradicted' });
    // The trainee's own words, in call order, from where they settled on it.
    expect(found?.followed.map((e) => e.turnIndex)).toEqual([4, 6, 8]);
    expect(found?.followed[0]?.quote).toContain('VPN problem');
    // The customer's replies that pointed the other way.
    expect(found?.customerTurns).toEqual([5, 7, 9]);
  });

  it('names the relevant alternatives left unexplored, the check that tells them apart and a better question', () => {
    const found = flagged(FIXATED);
    // The opening question already asked what the screen says, so only the critical fact is left.
    expect(found?.alternatives.map((a) => a.factId)).toEqual(['hf-phone-old-password']);
    expect(found?.alternatives[0]).toMatchObject({ importance: 'critical' });
    expect(found?.check).toContain('Phone still using the old password');
    expect(found?.check).toContain('VPN');
    expect(found?.betterQuestion).toMatch(/\?$/);
    // Asking nothing the case answers leaves the important fact unexplored too, most important first.
    const both = flagged([about(HELLO, 'It just says my password is wrong.'), ...FIXATED.slice(1)]);
    expect(both?.alternatives.map((a) => [a.factId, a.importance])).toEqual([
      ['hf-phone-old-password', 'critical'],
      ['hf-lockout-message', 'important'],
    ]);
  });

  it('flags an explanation nothing supports after four turns, even when the customer never contradicted it', () => {
    const found = flagged([
      open,
      about('It could be a VPN problem. Do you use the VPN?', 'Sometimes, yes.'),
      about('Is the VPN switched on right now?', 'I think so.'),
      about('And is the VPN client up to date?', 'No idea, sorry.'),
      about('Please open the VPN settings and read me the version.', 'It says version two.'),
    ]);
    expect(found).toMatchObject({ topic: 'VPN', basis: 'unsupported', customerTurns: [] });
  });

  it('is the same every time', () => {
    expect(flagged(FIXATED)).toEqual(flagged(FIXATED));
  });
});

describe('what is not', () => {
  it('does not flag a short call, however fixated', () => {
    expect(flagged(FIXATED.slice(0, 3))).toBeNull();
  });

  it('does not flag an explanation that came back only twice', () => {
    expect(
      flagged([
        open,
        about('It sounds like a VPN problem. Are you connected to the VPN?', "I don't use a VPN."),
        about('What does the sign-in screen say?', 'My password is wrong.'),
        about('When did it last work?', 'This morning.'),
      ]),
    ).toBeNull();
  });

  it('does not flag three turns of an explanation nobody contradicted (it takes four)', () => {
    expect(
      flagged([
        open,
        about('It could be a VPN problem. Do you use the VPN?', 'Sometimes, yes.'),
        about('Is the VPN switched on right now?', 'I think so.'),
        about('When did it last work?', 'This morning.'),
      ]),
    ).toBeNull();
  });

  it('does not flag a trainee who was contradicted and then moved on', () => {
    expect(
      flagged([
        open,
        about('It sounds like a VPN problem. Are you connected to the VPN?', "I don't use a VPN."),
        about(
          'Please disconnect the VPN and try again.',
          'I already tried that and nothing changed.',
        ),
        about('What does the sign-in screen say?', 'My password is wrong.'),
        about('When did it last work?', 'This morning.'),
      ]),
    ).toBeNull();
  });

  it('does not flag a concise investigation that found the decisive evidence', () => {
    const found = flagged([
      open,
      about('It sounds like a VPN problem. Are you connected to the VPN?', "I don't use a VPN."),
      {
        say: 'Is your work email also signed in on your phone or another device?',
        reply: 'Yes, my phone has it, and it keeps asking for the password.',
        cls: { askedQuestion: true, discoveryIntents: ['environment'] },
        finds: { 'hf-phone-old-password': 'discovered' },
      },
      about('Please disconnect the VPN and try again.', 'Nothing changed.'),
      about('Let me look at the VPN again.', 'Okay.'),
    ]);
    expect(found).toBeNull();
  });

  it('does not flag an explanation the case itself supports, even one never confirmed', () => {
    expect(
      flagged([
        open,
        about('It sounds like the phone is still using the old password.', 'Maybe.'),
        about('Is the phone still asking for the password?', "I don't know."),
        about('Please check the phone password for me.', 'Nothing changed.'),
        about('Is the phone password the new one?', 'Not sure.'),
      ]),
    ).toBeNull();
  });

  it('does not flag a trainee who asked about the other things, even without finding them', () => {
    expect(
      flagged([
        open,
        about('It sounds like a VPN problem. Are you connected to the VPN?', "I don't use a VPN."),
        {
          say: 'Is your work email signed in anywhere else?',
          reply: 'Not that I know of.',
          cls: { askedQuestion: true, discoveryIntents: ['environment', 'already_tried'] },
        },
        {
          say: 'What does the message on the screen say exactly?',
          reply: 'Wrong password.',
          cls: { askedQuestion: true, discoveryIntents: ['error_message'] },
        },
        about('Please disconnect the VPN and try again.', 'Nothing changed.'),
      ]),
    ).toBeNull();
  });

  it('does not read questions about a topic, or promises, as an explanation', () => {
    expect(
      flagged([
        open,
        about('Are you on the VPN?', 'No.'),
        about('Is the VPN client installed?', 'No.'),
        about("I'll probably call you back about the VPN at 3 PM.", 'Okay.'),
        about('Did you ever use the VPN?', 'No, never.'),
      ]),
    ).toBeNull();
  });

  it('does not flag a call with no turns of its own to read', () => {
    expect(flagged([])).toBeNull();
  });
});
