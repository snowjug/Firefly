import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact, how-to / Advisory). Everything here is fictional: people,
// organisation and case. Outlook is a real product, so the scenario describes only what the
// customer sees and was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Fiona
// turned on automatic replies before her holiday, and colleagues inside Fourth Coffee DO receive
// her message. However, she only typed her reply on the inside-organisation tab and left the
// outside-organisation option turned on for her contacts only with no message filled in. She also
// tested twice from her personal email and expected a second reply each time, not knowing that
// external automatic replies normally send only once per sender.
//
// Fiona is calm, novice and talkative. A strong call listens warmly, asks simple focused questions
// (who is receiving the reply, what she set on both tabs, how she tested it), explains in plain
// everyday words how internal vs external settings and single-reply behaviour work, walks her
// through checking the setting cleanly, and closes with a clear recap.

const scenario = {
  id: 'outlook-out-of-office-not-sending',
  version: 1,
  title: 'Automatic out-of-office replies not reaching external clients',
  shortTitle: 'Out-of-office replies not reaching clients',
  listSummary:
    'An account executive asks why her Outlook automatic out-of-office replies miss external clients.',
  summary:
    'Advisory how-to call. Fiona Gallagher manages wholesale coffee accounts at Fourth Coffee. She is calling to ask why her Microsoft Outlook automatic out-of-office replies are not reaching external clients before her holiday. She is cheerful, talkative and not technical. Practise active listening, clear how-to guidance and plain-language explanation.',
  tags: ['outlook', 'automatic replies', 'advisory', 'foundation', 'how-to'],
  estimatedMinutes: 8,

  product: { id: 'outlook', area: 'Automatic replies' },
  caseReference: 'SIM-510006',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'how-to',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'talkative',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Fiona Gallagher',
    speaker: 'female',
    role: 'Account Executive',
    organisation: 'Fourth Coffee',
    background:
      'Fiona looks after independent cafe and hotel buyers for Fourth Coffee. She is preparing for a week of annual leave and wants her clients to receive a polite cover contact automatically. She is cheerful, chatty and prefers plain everyday steps over technical terms.',
    voice:
      'Friendly, upbeat and talkative. Shares stories about her holiday plans and favourite cafe clients before getting to the menu she clicked, then laughs and brings herself back. Follows along gladly when guided one clear step at a time.',
  },
  environment: {
    details: [
      'Fiona uses Outlook on her work laptop to manage orders and queries from external cafe clients.',
      'She works in a small commercial account team where colleagues cover each other during leave.',
      'Her clients email her directly from outside companies rather than inside Fourth Coffee.',
      'The IT team manages company email policies; Fiona only adjusts everyday personal settings.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Fiona only, setting up her own holiday cover.' },
    medium: { count: 3, summary: 'Fiona and two account executives preparing for holiday cover.' },
    high: {
      count: 10,
      summary: 'Ten sales staff preparing automatic cover before a regional bank holiday.',
    },
  },
  customerObjective:
    'Understand in plain words why external clients are not getting her automatic reply and get it configured cleanly before she goes on leave.',
  customerExpectation:
    'A warm engineer who takes charge of walking her through it in plain words, checks her settings step by step and confirms what to do in the meantime and if she needs any follow-up.',
  desiredOutcome:
    'Fiona understands in plain words how inside and outside automatic reply tabs work, knows why repeat tests only send once, and leaves confident her holiday cover is ready.',
  previousTroubleshooting: [
    'Fiona turned automatic replies off and back on again in Outlook, and her test email still got nothing back.',
    'Fiona checked the start and end dates twice to make sure she had picked the right week.',
  ],
  recentChanges: [
    'Fiona turned on automatic replies for the first time this morning ahead of her holiday.',
  ],

  publicBrief: {
    issue:
      'Fiona is asking why her Outlook automatic out-of-office replies are not reaching external clients.',
    impact: {
      low: 'External buyers might not see who covers her desk while she is on leave.',
      medium:
        'Three account managers risk leaving wholesale clients without cover contact details.',
      high: 'Ten account executives need working client cover replies before a busy holiday week.',
    },
    objective:
      'Listen warmly, check what she configured and explain external automatic replies in plain words.',
    knownContext:
      'Fiona Gallagher is an Account Executive at Fourth Coffee. She is cheerful, talkative and not technical.',
    environment:
      'Microsoft Outlook used for external wholesale client emails. You cannot view her screen in this call.',
  },
  brief: {
    situation:
      'An account executive is calling with a how-to question because her Microsoft Outlook automatic out-of-office replies are not reaching external clients during her tests. She is cheerful, talkative and not technical.',
    goal: 'Let her explain what she tried, ask focused questions about what she configured and how she tested it, explain how external replies work in plain words, and confirm clear next steps.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her Outlook screen in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'I set up my automatic out-of-office reply in Outlook, yet external clients are not getting it when I test it.',
  impactVariants: {
    low: {
      summary:
        'Nothing is broken right now, I just want my clients to know who covers my desk before I head off.',
      detail:
        'My cafe buyers are used to quick replies, so if they do not see a cover name they might worry their roast order was missed.',
      deadline:
        'I head off on leave on Friday evening, so there is plenty of time to get it right.',
    },
    medium: {
      summary:
        'Three of us on the accounts desk are off next week and all ran into the same question.',
      detail:
        'Three account executives tried setting up holiday replies together and none of our external tests came back. We want our buyers looked after.',
      deadline: 'We all finish up before the weekend, so sorting it tomorrow would be ideal.',
    },
    high: {
      summary:
        'Ten of us across wholesale accounts need working holiday replies before a regional closure.',
      detail:
        'Ten executives cover all our hotel and cafe accounts, and everyone needs clients routed to the emergency order desk automatically.',
      deadline: 'The regional break starts tomorrow afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I rang yesterday to ask about my automatic holiday reply not reaching outside clients, and I wanted to check back with you.',
      brief:
        'Fiona called yesterday with a question about external automatic replies in Outlook and is following up.',
    },
    escalated: {
      opening:
        'I called before about getting my out-of-office reply to reach clients, and I still have not been walked through it clearly.',
      brief:
        'Fiona felt rushed on an earlier call about her automatic replies and wants patient, plain-language guidance.',
    },
    closure: {
      opening:
        'I am calling back about my holiday reply question because my outside test worked straight away now.',
      brief:
        'Fiona expects to confirm everything is set cleanly for her holiday and check she has not missed anything.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Fiona asked why her Outlook automatic replies were not reaching external clients. She was sent a brief note she found hard to follow.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-external-silent',
      text: 'I switched on automatic replies and tried emailing myself from outside work, and no automatic reply came back.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'There was no warning or bounce message at all, just silence.',
      simple: 'I turned on automatic replies, emailed from outside work, and nothing came back.',
    },
    {
      id: 'kf-test-worked',
      text: 'My fresh test from an outside address received the holiday message straight away with my cover contact.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'My outside test received the holiday message right away.',
    },
    {
      id: 'kf-outlook-laptop',
      text: 'I am setting it up in Outlook on my work laptop at the office.',
      intents: ['environment'],
      simple: 'I am using Outlook on my work laptop.',
    },
    {
      id: 'kf-checked-dates',
      text: 'I turned automatic replies off and back on, and double-checked the start and end dates, and that all looked right.',
      intents: ['already_tried'],
      simple: 'I turned it off and on and checked the dates.',
    },
    {
      id: 'kf-asked-before',
      text: 'I asked about this yesterday and got a hurried reply full of settings names I could not find.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I asked yesterday and found the steps confusing.',
    },
    {
      id: 'kf-want-clear-steps',
      text: 'I would love someone to explain in plain words what I missed so my clients get the cover contact.',
      intents: ['expected_outcome'],
      simple: 'I want plain steps so my clients receive my cover contact.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-setup-morning',
      intents: ['timing_onset'],
      text: 'I only turned it on earlier today so I could test it before going away.',
      confirmedText:
        'Yes, I typed the message around ten this morning and tried testing straight away.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-company-rule',
      intents: ['account_details', 'environment'],
      cues: [
        'domain policy',
        'remote domain',
        'exchange setting',
        'organisation policy',
        'admin blocked',
        'external blocked',
      ],
      text: 'I would not know if our company IT settings allow or block external automatic replies. IT looks after those rules.',
      whoKnows: 'our IT team',
    },
    {
      id: 'uf-outlook-edition',
      intents: ['environment'],
      cues: ['classic outlook', 'new outlook', 'which version', 'edition', 'build'],
      text: 'I could not tell you which edition of Outlook is installed. It is just the blue icon IT put on my laptop.',
      whoKnows: 'our IT desk',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-cornwall-trip',
      text: 'We rented a little stone cottage near the coast for the week, so I am hoping the rain stays away.',
    },
    {
      id: 'if-seasonal-blend',
      text: 'Our roasters just launched a spiced winter blend that half our cafes are raving about.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-internal-replies-work',
      importance: 'critical',
      label: 'Colleagues inside the company receive her reply',
      statement:
        'Oh yes, my colleague down the hall sent me a test email five minutes ago and she received my automatic reply straight away. It is only outside addresses that get nothing.',
      partialStatement: 'At least one colleague mentioned seeing my holiday message.',
      revealWhen:
        'Asks whether colleagues inside Fourth Coffee receive her automatic reply, or whether nobody gets it at all.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['problem_description'],
      cues: [
        'inside',
        'internal',
        'colleagues',
        'coworkers',
        'workmates',
        'same company',
        'anyone get',
        'anyone receive',
        'only external',
        'outside only',
      ],
      hint: 'People inside our office seem to get my holiday note just fine.',
      minDifficulty: 'starter',
      statementTerse:
        'Colleagues inside the company get my reply fine. Only outside addresses get nothing.',
      statementSimple:
        'Colleagues inside my company get my automatic reply right away. Only outside senders get nothing.',
      missedConsequence:
        'Without confirming internal replies work, the engineer may waste time checking dates or whether automatic replies are switched on at all.',
      betterQuestion:
        'Do colleagues inside your company receive your automatic reply when they email you?',
    },
    {
      id: 'hf-outside-tab-contacts-only',
      importance: 'critical',
      label: 'Outside-organisation tab blank and set to contacts only',
      knowledge: 'after-checking',
      checking: 'Give me a second to open the automatic replies window and look at the second tab.',
      statement:
        'Aha! I only typed my message on the Inside My Organisation tab. On the Outside My Organisation tab, the box is set to My Contacts Only and the text area is completely blank.',
      revealWhen:
        'Asks her to check the Outside My Organisation tab or setting, including whether a message is typed there and who is allowed to receive it.',
      intents: ['environment', 'already_tried', 'reproducibility'],
      cues: [
        'outside my organisation',
        'outside my organization',
        'second tab',
        'two tabs',
        'outside tab',
        'contacts only',
        'anyone outside',
        'external tab',
        'message box',
        'both tabs',
      ],
      hint: 'I only remember typing my holiday note into one box, actually.',
      minDifficulty: 'starter',
      statementTerse:
        'I only filled in the inside tab. The outside tab is set to contacts only and has no message.',
      statementSimple:
        'I only filled in the inside tab. The outside tab is set to contacts only and the message box is empty.',
      missedConsequence:
        'The exact configuration gap is missed, so external clients still receive no reply while she is away.',
      betterQuestion:
        'Could you check the Outside My Organisation tab to see if there is a message typed there and whether it is set to anyone outside or contacts only?',
    },
    {
      id: 'hf-once-per-sender',
      importance: 'important',
      label: 'Tested twice from the same personal account',
      statement:
        'I also sent two test emails in a row from my own personal account, expecting a reply back every single time. Does it not answer every email you send?',
      revealWhen:
        'Asks how she tested the external reply or explains that automatic replies only send once per sender.',
      intents: ['already_tried', 'reproducibility'],
      cues: [
        'how did you test',
        'personal email',
        'personal account',
        'same address',
        'same sender',
        'more than once',
        'twice',
        'once per sender',
        'every email',
        'test again',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'I sent two tests from my same personal account expecting a reply every time.',
      statementSimple:
        'I sent two test emails from my same personal account, expecting a reply each time.',
      missedConsequence:
        'Even after fixing the outside tab, Fiona may think it broke again if she tests twice from the same address without knowing replies send once per sender.',
      betterQuestion:
        'How did you test it from outside, and did you send more than one message from the same address?',
    },
    {
      id: 'hf-leave-starts-friday',
      importance: 'helpful',
      label: 'Wholesale clients need a backup contact before Friday',
      statement:
        'My leave starts Friday evening, and my main cafe buyers really need my colleague’s name and phone extension in the reply so orders do not stall while I am away.',
      revealWhen: 'Asks when her leave starts or what details her clients need while she is away.',
      intents: ['urgency_deadline', 'business_impact', 'workaround'],
      cues: [
        'when do you leave',
        'when does your leave',
        'holiday start',
        'cover',
        'clients need',
        'deadline',
        'what should it say',
        'in the meantime',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'My leave starts Friday evening and buyers need my cover colleague’s details.',
      statementSimple:
        'My leave starts Friday evening, and buyers need my colleague’s cover details in the reply.',
      missedConsequence:
        'The engineer misses the timing window for a quick re-test before Fiona goes offline.',
      betterQuestion:
        'When does your leave start, and what cover details do your clients need in the meantime?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-one-box-for-all',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I thought typing my holiday message in the first box sent it to everybody automatically, inside and outside.',
      truth:
        'Outlook keeps separate tabs for inside and outside the organisation, and lets you choose contacts only or anyone outside. External replies also send once per sender rather than on every message.',
    },
  ],

  curveballs: [
    {
      id: 'cb-lost-in-menus',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Hang on... I clicked back out of the box and lost my place.',
      followUp: 'Sorry! Could you talk me through just one click at a time?',
      expectedResponse:
        'Reassure her warmly, slow down, and guide her one plain step at a time while checking she is on the right screen.',
      minDifficulty: 'standard',
      effects: { patience: -2 },
    },
    {
      id: 'cb-second-question',
      type: 'change-issue',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Oh, while I have you, can I also ask how to colour-code my calendar appointments for cafe visits?',
      followUp: 'Or should we finish my holiday reply first so I do not muddle myself?',
      expectedResponse:
        'Smile through your tone, confirm finishing and testing the automatic reply first, and offer either a quick pointer afterwards or a follow-up note.',
      minDifficulty: 'standard',
      effects: { temperature: 2 },
    },
  ],
  allowedCurveballs: ['go-silent', 'change-issue', 'previous-bad-experience', 'deadline'],

  expectedDiscoveryAreas: [
    'Whether internal colleagues get the reply',
    'What is set on both reply tabs',
    'How she tested external replies',
    'When her leave starts',
    'What she has already checked',
  ],
  successCriteria: [
    'Welcomes Fiona warmly and lets her chat briefly before guiding her with simple questions.',
    'Checks whether internal colleagues receive the reply before inspecting the outside-organisation tab.',
    'Discovers the outside tab is blank and set to contacts only, and explains both tabs in plain words.',
    'Explains clearly that external automatic replies normally send only once per sender when testing.',
    'Checks her understanding, suggests a clean single test from an outside address and confirms any follow-up if company policy still blocks external replies.',
  ],
  coachingFocus: ['clarity', 'scoping-discovery', 'closing'],
  careExpectations: {
    communicate: [
      'Uses warm, everyday language and walks through one setting at a time without rushing a talkative novice customer.',
    ],
    accountable: [
      'Takes ownership of checking the outcome, mentions that IT may need to check company rules if a clean test still fails, and agrees when she will hear back if needed.',
    ],
    resourceful: [
      'Separates internal from external behaviour, checks both reply tabs and flags the once-per-sender testing quirk.',
    ],
    empathetic: [
      'Keeps a patient, friendly tone so Fiona feels confident rather than embarrassed about missing the second tab.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Assuming IT blocked external replies before checking whether the outside tab was filled in.',
    'Rushing through multiple menu steps at once so she loses her place.',
    'Forgetting to mention that automatic replies send only once per sender during testing.',
    'Making her feel silly for overlooking the second tab.',
  ],
  goodBehaviours: [
    'Asking warmly whether colleagues inside the company receive her automatic reply.',
    'Guiding her one step at a time to check the Outside My Organisation tab and recipient choice.',
    'Explaining in plain words that automatic replies send once per sender so repeat tests stay silent.',
    'Checking how she will test before Friday and agreeing a recap before closing.',
  ],
  expectedOutcome:
    'Fiona understands in plain words how the inside and outside automatic reply tabs work, knows why repeat tests only send once, knows how to update and test her cover message cleanly before Friday and knows when she will hear back if IT needs to check company rules.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): colleagues inside Fourth Coffee receive Fiona’s automatic reply normally. She only completed the Inside My Organisation tab and left the Outside My Organisation tab blank and set to contacts only, and she tested twice from the same personal account without knowing external replies send once per sender. Fiona is calm, novice and talkative on a how-to Advisory call. A strong call listens warmly, scopes internal vs external behaviour, walks her calmly through the outside tab in plain words, explains the once-per-sender rule and closes with a clear test and recap.',
} satisfies ScenarioInput;

export default scenario;
