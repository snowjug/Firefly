import { describe, expect, it } from 'vitest';
import { ASKS_RESULT, OWN_FIX } from '#server/engine/lexicon.ts';
import * as phrasebank from '#server/engine/mock/phrasebank.ts';
import {
  confirmsResolved,
  customerStance,
  reportsNoProgress,
  reportsWorking,
  signsOff,
} from './customerStance.ts';

// What the customer's words say about a fix. These are read conservatively: a hope, a plan, a
// question or a sentence with a "not" in it is never a report that it works, because a check that
// guessed would tell a trainee their fix had worked when the customer said nothing of the kind.

describe('reportsWorking', () => {
  it.each([
    // The demo customer's own words after a fix that followed the evidence.
    "Yes, it's working now, thank you. That's sorted.",
    "Oh good, it's working now, thanks. That's sorted.",
    "Yes, that did it, thank you. It's working now.",
    "It's working now, thank goodness. Thanks, that's sorted.",
    'Yes, it is working now, thank you. It is sorted.',
    // The closure customer's words when asked.
    'Yes, it seems to be working fine now.',
    "Yes, it's working. I just want to know why.",
    // What a live model might say.
    'That worked, thanks.',
    'I can open it again now.',
    'The problem has gone.',
    'My status is green now.',
    'It looks fixed on my side.',
    'It is back to normal.',
  ])('%s', (reply) => {
    expect(reportsWorking(reply)).toBe(true);
  });

  it.each([
    // Hopes, plans and conditions.
    'I hope it works.',
    "I'll let you know if it works.",
    'It should be working now, I think.',
    "I'll try it now and tell you.",
    'If that works, I will be happy.',
    // Still wrong.
    "It's still not working.",
    "I tried that, but it's still the same.",
    "It's working on the tablet but not on my laptop.",
    "It's only working sometimes.",
    "Nothing's changed.",
    // Questions and things that are not about a result.
    'Is it working now?',
    'Can you tell me what the error says?',
    'I can see the cloud icon on my laptop.',
    'I work on my laptop every day.',
    '',
  ])('%s', (reply) => {
    expect(reportsWorking(reply)).toBe(false);
  });
});

describe('reportsNoProgress', () => {
  it.each([
    "Hmm, I tried that and it's still the same.",
    "I've done that, but there's no change, I'm afraid.",
    'I tried it, but it looks exactly the same.',
    "I did that and nothing has changed, I'm afraid.",
    'I tried it. No change.',
    "I've done that and it's exactly the same. Nothing has changed.",
    "I tried it and it's no better.",
    'I already tried that.',
    "That's not it, I'm sure.",
    "It didn't help.",
  ])('%s', (reply) => {
    expect(reportsNoProgress(reply)).toBe(true);
  });

  it.each([
    "Yes, it's working now, thank you.",
    'Okay, I will try that.',
    'Did that help?',
    'Is it still the same for you?',
    '',
  ])('%s', (reply) => {
    expect(reportsNoProgress(reply)).toBe(false);
  });
});

describe('confirmsResolved', () => {
  it.each([
    "Yes, it's working now, thank you.",
    "That's sorted, thank you.",
    "Yes, I'm happy to close it.",
    "Yes, I think that's fine to close. Thank you.",
    'Yes, you can close it. Just make sure it stays working.',
    "It's working now, thank goodness.",
    "That's a real relief, it's working now.",
  ])('%s', (reply) => {
    expect(confirmsResolved(reply)).toBe(true);
  });

  it.each([
    "It's working now.",
    "I'd just like to understand what changed first, if that's okay.",
    "I'm not happy to close it yet.",
    "I'll close it if it works.",
    'Is it okay to close it?',
    'I hope that is sorted.',
    "It's not working, thanks anyway.",
    'Okay.',
  ])('%s', (reply) => {
    expect(confirmsResolved(reply)).toBe(false);
  });
});

describe('signsOff', () => {
  it.each([
    'Thanks, bye.',
    "That's a relief, thank you.",
    "Brilliant, that's sorted then. Bye for now.",
    'Good, that is fixed. Thank you.',
    'Thank you. I will wait for your update.',
    'Take care.',
    'Cheers, speak to you soon.',
  ])('answers a goodbye in kind: %s', (reply) => {
    expect(signsOff(reply)).toBe(true);
  });

  it.each([
    'Actually, one more thing. My printer has stopped too.',
    'Thanks, but before you go, there is another problem.',
    'There is also the matter of my laptop.',
    'Wait, when exactly will I hear from you?',
    "Hold on, it's still not working.",
    'Hm.',
  ])('does not end a call on a reply that is not a farewell: %s', (reply) => {
    expect(signsOff(reply)).toBe(false);
  });

  // The screen ends a call on the demo customer's goodbye, so every goodbye it can say, in every mood
  // and style and with or without a time, has to read as one.
  const FAREWELLS = Object.entries(phrasebank).filter(([name]) =>
    name.startsWith('CLOSING_FAREWELL'),
  ) as [string, Record<string, string[]>][];

  it('finds the goodbyes the demo customer says', () => {
    expect(FAREWELLS.length).toBeGreaterThanOrEqual(9);
  });

  it.each(FAREWELLS)('%s: every line reads as a sign-off', (_name, bank) => {
    for (const line of Object.values(bank).flat()) {
      const said = line.replace('{Time}', 'At three o’clock').replace('{time}', 'at three o’clock');
      expect(signsOff(said), said).toBe(true);
    }
  });
});

describe('the words that ask for a result', () => {
  it.each([
    'Is it working now?',
    'Is your sign-in working now?',
    'Does that fix it?',
    'Did that help?',
    'Let me know if it comes back.',
    'Tell me what you see.',
    'Can you try signing in again and tell me what happens?',
    'Please try again now.',
    'Any change?',
    'What do you see now?',
  ])('asks for a result: %s', (said) => {
    expect(ASKS_RESULT.test(said.toLowerCase())).toBe(true);
  });

  it.each([
    'Can you tell me what the message says?',
    'When did it start?',
    'Who else is affected?',
    "I'll call you back at 3 PM.",
    'Is there anything else I can help with?',
  ])('does not: %s', (said) => {
    expect(ASKS_RESULT.test(said.toLowerCase())).toBe(false);
  });
});

describe('the engineer doing something themselves', () => {
  it.each([
    "I've unlocked your account.",
    "I'm resetting the sign-in now.",
    "I've just removed the old session.",
    "I'll restore the mailbox now.",
    'I have re-enabled the policy.',
  ])('%s', (said) => {
    expect(OWN_FIX.test(said.toLowerCase())).toBe(true);
  });

  it.each([
    "I'll look into it.",
    "I'll call you back at 3 PM.",
    "I'll check on it and update you.",
    "I'll own this.",
  ])('is not a fix: %s', (said) => {
    expect(OWN_FIX.test(said.toLowerCase())).toBe(false);
  });
});

describe('a reply can say it works and still be read as acceptance', () => {
  it('reads thanks for a fix as agreement, not as pushing back', () => {
    expect(customerStance("Yes, it's working now, thank you. That's sorted.")).toBe('accept');
  });
});
