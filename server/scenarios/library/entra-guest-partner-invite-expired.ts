import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Microsoft Entra ID is a real product, so the scenario describes only what the customer sees and
// was told, never how guest redemption internals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): the
// guest invitation was sent to Kofi's old agency address from before his company renamed. He is
// trying to sign in with his new work address instead. A colleague from his agency who received a
// fresh invitation yesterday entered the client project workspace straight away. The client project
// coordinator sent the original invite last month and can send a fresh one if asked.
//
// Kofi is calm, polite and not technical, and English is his second language. A strong call uses
// short, plain sentences, checks that he has understood, asks which address the invite went to and
// which one he uses to sign in, checks whether colleagues got in, avoids jargon, and agrees simple
// next steps and when he will hear back.

const scenario = {
  id: 'entra-guest-partner-invite-expired',
  version: 1,
  title: 'External partner cannot open a guest invitation link',
  shortTitle: 'Cannot open guest invitation link',
  listSummary:
    'An external brand partner cannot open a guest invitation link to enter a client project workspace.',
  summary:
    'Kofi Mensah is an external brand partner at Graphic Design Institute calling on a Sev C case. He cannot open a guest invitation link to enter a client project workspace. English is his second language and he is not technical. Practise plain language, patient scoping and clear next steps.',
  tags: ['guest access', 'sign-in', 'non-native speaker', 'sev c', 'foundation', 'plain language'],
  estimatedMinutes: 9,

  product: { id: 'entra-id', area: 'External collaboration' },
  caseReference: 'SIM-510025',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'sign-in-access',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'non-native',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Kofi Mensah',
    speaker: 'male',
    role: 'External Brand Partner',
    organisation: 'Graphic Design Institute',
    background:
      'Kofi designs campaign artwork for outside clients at Graphic Design Institute. He is calm, thoughtful and skilled with creative tools, though sign-in systems are unfamiliar to him. He works in English every day as his second language and prefers clear, simple steps.',
    voice:
      'Polite, calm and unhurried. Speaks in short, plain sentences without contractions or slang. Occasionally pauses to confirm he understood an unfamiliar word. Appreciates patience and one question at a time, and gets confused when given rapid technical terms.',
  },
  environment: {
    details: [
      'Kofi works at an external design agency collaborating with a client company on a brand refresh.',
      'The client uses Microsoft Entra ID to invite outside partners into its shared project workspace.',
      'Kofi opens the invitation link in a web browser on his agency laptop.',
      'The client project team manages invitations to its workspace.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Kofi only, trying to enter the client project workspace.' },
    medium: {
      count: 3,
      summary: 'Three designers at the agency who need to upload brand drafts this week.',
    },
    high: {
      count: 10,
      summary: 'Ten agency designers and reviewers preparing files for a campaign launch.',
    },
  },
  customerObjective:
    'Enter the client project workspace so he can view the design brief and upload artwork, and understand in plain words what went wrong.',
  customerExpectation:
    'Someone patient who explains in plain words what is going on, takes charge of the next step, and says when he will hear back.',
  desiredOutcome:
    'Kofi understands in plain words why the invitation link did not work, knows what to ask the client project coordinator in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Kofi clicked the invitation link three times in two different web browsers.',
    'Kofi signed out of his browser and tried again, with the same message.',
  ],
  recentChanges: [
    'Kofi opened the invitation email this morning to start work on the new brand project.',
  ],

  publicBrief: {
    issue:
      'An external partner cannot open a guest invitation link to enter a client project workspace.',
    impact: {
      low: 'Kofi cannot see the project folder yet, though his first draft is not due today.',
      medium: 'Three agency designers are waiting to upload drafts before a review meeting.',
      high: 'Ten agency partners cannot reach project files ahead of a campaign launch.',
    },
    objective:
      'Use plain words, check understanding, find out what happened during sign-in, and agree next steps.',
    knownContext:
      'Kofi Mensah is an external brand partner at Graphic Design Institute. English is his second language and he is calm and not technical.',
    environment:
      'External partner opening a Microsoft Entra ID guest invitation in a web browser. You cannot see his screen during this call.',
  },
  brief: {
    situation:
      'An external brand partner is calling for the first time because he cannot open a guest invitation link to enter a client project workspace. English is his second language, and he is calm and polite.',
    goal: 'Use simple words and one question at a time, check what he sees and how he is signing in, and agree clear next steps and when he will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask simple questions to find out what you need; he will not volunteer everything.',
      'You cannot see his browser or the client tenant in this call, so rely on what he tells you.',
      'Keep your wording plain and check that he has understood each step.',
    ],
  },

  openingCore:
    'I am trying to open a guest invitation link for a client project workspace, and it will not let me in.',
  impactVariants: {
    low: {
      summary: 'It is only me right now, and my first design draft is not due until next week.',
      detail:
        'Only I am trying to enter today. I can still sketch ideas on my laptop, so there is no rush, though I want to read the full brief soon.',
      deadline: 'My first draft is due next Wednesday.',
    },
    medium: {
      summary: 'Three of us at the agency need to upload artwork before our client review.',
      detail:
        'Three designers are working on this brand refresh and need access to the shared brief and upload folder before our review call.',
      deadline: 'Our client review meeting is on Thursday afternoon.',
    },
    high: {
      summary:
        'Ten designers and reviewers cannot reach the client workspace before campaign launch.',
      detail:
        'Ten people on our agency team are waiting to place final campaign files into the client workspace ahead of sign-off.',
      deadline: 'The client campaign files must be uploaded by tomorrow afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I called earlier about the client workspace link that will not let me in. I still cannot enter and I have not had an update.',
      brief:
        'Kofi called earlier about the guest invitation link and has not heard back yet. He remains calm and polite.',
    },
    escalated: {
      opening:
        'This is my second call about the client invitation link. I still cannot enter the workspace and I do not know what step to take next.',
      brief:
        'Kofi has called before without resolution. He is polite but needs someone to take clear ownership.',
    },
    closure: {
      opening:
        'I am calling back about the client invitation link. I can enter the workspace now, and I want to check before you close the case.',
      brief:
        'Kofi can now enter the client project workspace and wants to confirm what happened before closure.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Kofi called to report that a client guest invitation link would not let him enter the project workspace. A case was logged without follow-up.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-invite-fails',
      text: 'When I click the guest invitation link in my email, it asks me to sign in and then stops with an error saying the invitation cannot be used.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'It never opens the project folder. It stops right after I enter my sign-in details.',
      simple:
        'I click the link in the email. I sign in. Then it says the invitation cannot be used.',
    },
    {
      id: 'kf-browsers-tried',
      text: 'I tried clicking the link three times, in two different web browsers, and I signed out first. It always gives the same stop screen.',
      intents: ['already_tried'],
      simple: 'I tried three times in two browsers. The same stop screen appeared.',
    },
    {
      id: 'kf-client-workspace',
      text: 'The workspace belongs to our client company. I work at an outside design agency.',
      intents: ['environment', 'account_details'],
      simple: 'The workspace belongs to my client. I work at an outside design agency.',
    },
    {
      id: 'kf-outcome',
      text: 'I want to enter the client project workspace and understand in simple words what went wrong.',
      intents: ['expected_outcome'],
      simple: 'I want to enter the workspace and know in simple words what went wrong.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-sent',
      intents: ['timing_onset'],
      cues: ['when', 'how old', 'sent', 'received', 'date'],
      text: 'The invitation email arrived a few weeks ago, before we started the actual design work.',
      confirmedText:
        'I checked the date on the email. It arrived about three weeks ago, when the contract was first agreed.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-message-line',
      intents: ['error_message'],
      cues: ['exact', 'words', 'message', 'screen', 'says'],
      checking: 'Please wait a moment while I look at the screen.',
      text: 'It says the signed-in account does not match the invited email address, or the link is no longer valid.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-client-settings',
      intents: ['environment', 'account_details'],
      cues: ['tenant', 'client settings', 'guest policy', 'client admin', 'directory'],
      text: 'I do not know how the client sets up its security or guest rules. I only see the email link.',
      whoKnows: 'the client IT administrator',
    },
    {
      id: 'uf-agency-mail-forwarding',
      intents: ['environment'],
      cues: ['forwarding', 'alias', 'mail server', 'dns', 'domain setup'],
      text: 'I do not know how our agency email forwarding works behind the scenes. Our office manager set that up.',
      whoKnows: 'our agency IT support',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-colour-palette',
      text: 'We are creating a completely new green and gold colour palette for their autumn catalogue.',
    },
    {
      id: 'if-train-delay',
      text: 'My morning train was delayed by rain, so I am working from my home desk today.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-old-agency-address',
      importance: 'critical',
      label: 'Invitation went to his previous company address',
      statement:
        'Our design agency changed its company name two weeks ago. The client sent this invitation to my previous agency email address, which still forwards mail into my inbox.',
      partialStatement:
        'My agency changed its company name recently, so we have two email addresses.',
      revealWhen:
        'Asks which email address the invitation was sent to, or whether anything changed with his email address or agency recently.',
      intents: ['account_details', 'recent_changes'],
      partialIntents: ['environment'],
      cues: [
        'which email',
        'what email',
        'email address',
        'sent to',
        'old address',
        'same address',
        'changed',
        'rename',
        'company name',
        'account',
        'forwarded',
      ],
      hint: 'Our agency did change its name not long ago, so mail from my older address still lands in my inbox.',
      minDifficulty: 'starter',
      statementTerse:
        'Our agency renamed recently. The invitation was sent to my previous address, which forwards to me.',
      statementSimple:
        'My agency changed its name two weeks ago. The client sent the invite to my older address, and it forwards to my inbox.',
      missedConsequence:
        'Without noticing that the invitation was addressed to his older agency address, the engineer cannot spot the address mismatch.',
      betterQuestion:
        'Which email address was the invitation sent to, and has anything changed with your address recently?',
    },
    {
      id: 'hf-new-work-address',
      importance: 'important',
      label: 'Signing in with his renamed work address',
      statement:
        'When the sign-in box opens, I type my renamed work email address, because that is the account I now use every day.',
      revealWhen:
        'Asks which email address or account he enters on the sign-in screen when opening the link.',
      intents: ['account_details', 'reproducibility'],
      cues: [
        'sign in with',
        'signing in with',
        'which account',
        'type in',
        'enter',
        'log in with',
        'same email',
        'different email',
        'address you use',
      ],
      hint: 'I always sign in with the address I use every day now.',
      minDifficulty: 'starter',
      statementTerse: 'I sign in using my renamed work address, not the older one.',
      statementSimple:
        'When the sign-in page opens, I type my renamed work address instead of the older one.',
      missedConsequence:
        'The engineer never confirms that Kofi is signing in with a different address than the one on the invitation.',
      betterQuestion:
        'Which email address are you typing in when the sign-in page asks for your account?',
    },
    {
      id: 'hf-colleague-got-in',
      importance: 'important',
      label: 'A colleague with a fresh invite entered cleanly',
      statement:
        'My colleague at the agency received a fresh invitation from the client yesterday to her renamed address, and she entered the workspace straight away.',
      byImpact: {
        medium: {
          statement:
            'Three of us still have the older invitations and are stuck, while another colleague at the agency got a fresh invitation yesterday and entered straight away.',
          statementTerse:
            'Three of us with older invites are stuck; a colleague with a fresh invite yesterday got in.',
          statementSimple:
            'Three of us have older invites and cannot enter. One colleague got a fresh invite yesterday and entered right away.',
        },
        high: {
          statement:
            'Ten of us received older invitations before the rename and are stuck, while a colleague who received a fresh invitation yesterday entered straight away.',
          statementTerse:
            'Ten of us with older invites are stuck; one colleague with a fresh invite yesterday got in.',
          statementSimple:
            'Ten of us have older invites and cannot enter. One colleague got a fresh invite yesterday and entered straight away.',
        },
      },
      revealWhen:
        'Asks whether anyone else at his agency can enter the workspace, or whether other partners have the same issue.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'anyone else',
        'colleague',
        'other people',
        'others',
        'team',
        'agency',
        'only you',
        'got in',
        'worked for',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'A colleague who received a fresh invite yesterday got into the workspace straight away.',
      statementSimple:
        'One colleague at my agency got a fresh invitation yesterday and entered the workspace right away.',
      missedConsequence:
        'Missing the working colleague makes the issue look like a broad client workspace outage instead of an individual invitation mismatch.',
      betterQuestion:
        'Has anyone else from your agency tried entering the workspace, and did it work for them?',
    },
    {
      id: 'hf-client-coordinator',
      importance: 'helpful',
      label: 'Client coordinator can send a fresh invite',
      statement:
        'The client project coordinator sent the original invitation, and I have her contact details so I can ask her to send a fresh invitation to my current address.',
      revealWhen:
        'Asks who sent the invitation on the client side, or who can issue a new invitation or help while waiting.',
      intents: ['account_details', 'workaround'],
      cues: [
        'who sent',
        'who invited',
        'coordinator',
        'contact at the client',
        'new invite',
        'fresh invite',
        'resend',
        're-invite',
        'ask the client',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'The client project coordinator sent the invite, and I can ask her to send a fresh one.',
      statementSimple:
        'The client project coordinator sent the invite. I can contact her to ask for a fresh invitation.',
      missedConsequence:
        'Kofi leaves the call without knowing the simplest action he can take with his client contact right away.',
      betterQuestion:
        'Who at the client company sent the invitation, and are you able to ask them for a fresh one?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-laptop-broken',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I wondered if my laptop browser is too old or broken, because the link stops every time I click it.',
      truth:
        'Nothing suggests his laptop or browser is broken. The issue matches an email address mismatch after his agency renamed, while a colleague with a fresh invite got straight in.',
    },
  ],

  curveballs: [
    {
      id: 'cb-lost-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Sorry... I am not sure I followed that word.',
      followUp: 'Could you please explain that again in simpler words?',
      expectedResponse:
        'Slow down warmly, never make him feel awkward about English, rephrase in short plain words, and check that it makes sense.',
      minDifficulty: 'starter',
      effects: { patience: -2 },
    },
    {
      id: 'cb-previous-rushed-call',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Last time I asked for technical help on another project, the person spoke very fast and I left still confused.',
      followUp: 'Please tell me the exact steps slowly so I can write them down.',
      expectedResponse:
        'Acknowledge that experience gently without criticising anyone, keep sentences short, and give him one simple step at a time to note down.',
      minDifficulty: 'standard',
      effects: { temperature: 4, trust: -4 },
    },
  ],
  allowedCurveballs: ['go-silent', 'previous-bad-experience', 'deadline'],

  expectedDiscoveryAreas: [
    'Exact message shown after signing in',
    'Which email address received the invitation',
    'Which account he uses to sign in',
    'Whether colleagues can enter the workspace',
    'Who on the client side sent the invite',
  ],
  successCriteria: [
    'Greets Kofi warmly and uses short, plain sentences while checking understanding.',
    'Discovers that the invitation went to his previous agency address while he signs in with his renamed work address.',
    'Confirms that a colleague with a fresh invitation entered the workspace without trouble.',
    'Reassures him in plain words that his laptop is not broken and explains what the mismatch means.',
    'Gives him one clear sentence to ask the client coordinator for a fresh invite and agrees when he will hear back.',
  ],
  coachingFocus: ['clarity', 'scoping-discovery', 'opening-rapport'],
  careExpectations: {
    communicate: [
      'Uses short plain sentences, avoids identity jargon, and checks that Kofi has understood before moving on.',
    ],
    accountable: [
      'Takes clear ownership of follow-up, states honestly what only the client team can resend, and agrees when Kofi will hear back.',
    ],
    resourceful: [
      'Compares the invited address against the sign-in address and checks whether agency colleagues succeeded.',
    ],
    empathetic: [
      'Treats his pace and second-language questions with warmth and reassurance, never making language feel like a problem.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using unexplained identity jargon like "B2B redemption", "UPN mismatch" or "federated tenant".',
    'Speaking in long multi-part instructions without checking whether Kofi followed.',
    'Assuming the link expired without asking which email addresses were involved.',
    'Telling Kofi to reinstall his browser or clear all work settings.',
    'Ending the call without checking what he will say to his client coordinator or when he will hear back.',
  ],
  goodBehaviours: [
    'Keeping questions short, friendly and one topic at a time.',
    'Asking which email address received the invite and which one he types when signing in.',
    'Asking whether anyone else from his agency managed to enter.',
    'Explaining the address mismatch in simple everyday words.',
    'Helping him note down what to ask the client coordinator and agreeing a follow-up time.',
  ],
  expectedOutcome:
    'Kofi understands in plain words that the invitation was sent to his previous agency address while he is signing in with his renamed one, knows what to ask his client coordinator in the meantime, and knows when the engineer will check back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): Kofi agency renamed two weeks ago; the client invitation was sent to his previous agency address (still forwarding), while he signs in with his renamed work address. A colleague who got a fresh invite yesterday entered straight away. The client project coordinator can send a fresh invite. Kofi is calm, polite, novice and speaks English as a second language. A strong call uses plain words, checks understanding, scopes invited vs sign-in address and colleague experience, avoids jargon, gives clear next steps with the client coordinator and agrees when he will hear back.',
} satisfies ScenarioInput;

export default scenario;
