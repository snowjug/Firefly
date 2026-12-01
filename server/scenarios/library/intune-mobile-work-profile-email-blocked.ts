import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Microsoft Intune is a real product, so the scenario describes only what the customer sees and was
// told, never how mobile work profile internals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Imogen
// is trying to add her work account inside the phone's built-in mail app instead of setting up the
// managed work profile with Outlook. She skipped the Company Portal setup step because she worried
// IT could read her personal family photos and private messages. Her work email still opens and
// sends fine on the laptop inside her service van. An IT technician set up her previous phone in
// person two years ago, so she has never set up a work phone herself.
//
// Imogen is anxious, talkative and not technical. A strong call listens warmly without rushing her,
// reassures her privacy worry in plain everyday words without lecturing, uncovers that she is using
// the phone's built-in mail app and skipped Company Portal, confirms her van laptop still works as
// a calm interim route, gives one simple step at a time, and agrees when she will hear back.

const scenario = {
  id: 'intune-mobile-work-profile-email-blocked',
  version: 1,
  title: 'Cannot open work email on a replacement mobile phone',
  shortTitle: 'Cannot open work email on phone',
  listSummary:
    'A field service engineer cannot open her work email on her newly replaced mobile phone.',
  summary:
    'Imogen Watts is a field service engineer at City Water Utilities calling on a Sev C case. She cannot open her work email on her newly replaced mobile phone. She is anxious, talkative and not technical. Practise warm reassurance, gentle scoping, plain language and simple next steps.',
  tags: ['mobile email', 'intune', 'talkative customer', 'sev c', 'foundation', 'plain language'],
  estimatedMinutes: 10,

  product: { id: 'intune', area: 'Mobile device management' },
  caseReference: 'SIM-510030',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'setup-deployment',
  impact: 'low',
  startingTemperature: 'anxious',
  proficiency: 'novice',
  style: 'talkative',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Imogen Watts',
    speaker: 'female',
    role: 'Field Service Engineer',
    organisation: 'City Water Utilities',
    background:
      'Imogen spends her days driving between pumping stations and burst-pipe repairs for City Water Utilities. She is practical and conscientious with machinery, yet nervous around phone settings and security prompts. She dropped her old phone last week and feels worried she has broken something on the replacement.',
    voice:
      'Warm, anxious and chatty. Shares plenty of everyday context about her van rounds and worries aloud about pressing the wrong button. Apologises when she wanders off track. Relaxes visibly when someone listens kindly, explains things in plain everyday words and takes one step at a time.',
  },
  environment: {
    details: [
      'Imogen works on the road maintaining water mains and pumping stations for City Water Utilities.',
      'She recently received a replacement mobile phone after her previous phone broke.',
      'City Water Utilities manages mobile access to work email with Microsoft Intune.',
      'Imogen also carries a company laptop in her service van for job sheets.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Imogen only, setting up her replacement phone.' },
    medium: {
      count: 6,
      summary: 'Six field engineers who received replacement handsets this week.',
    },
    high: {
      count: 24,
      summary:
        'Twenty-four regional field engineers replacing older handsets ahead of winter rota.',
    },
  },
  customerObjective:
    'Get her work email working on her replacement phone safely and understand in plain words what the setup prompts actually mean.',
  customerExpectation:
    'Someone kind and patient who explains in plain words what is going on, reassures her privacy worries, takes charge of next steps, and says when she will hear back.',
  desiredOutcome:
    'Imogen understands in plain words why her email was blocked, feels reassured about her personal privacy, knows she can rely on her existing access in the meantime, has one simple step to follow, and knows when she will hear back.',
  previousTroubleshooting: [
    'Imogen typed her work password three times and restarted her replacement phone twice.',
    'Imogen checked that her mobile data signal works fine for maps and regular web pages.',
  ],
  recentChanges: [
    'Imogen switched to a replacement mobile phone yesterday after her previous handset cracked.',
  ],

  publicBrief: {
    issue: 'A field engineer cannot open her work email on her newly replaced mobile phone.',
    impact: {
      low: 'Imogen misses quick job alerts on the move, though nothing urgent is stopped today.',
      medium: 'Six field engineers with new handsets cannot check job alerts while out on site.',
      high: 'Twenty-four field engineers cannot receive urgent rota alerts ahead of winter cover.',
    },
    objective:
      'Listen warmly, uncover how she is setting up email, address worries plainly, and agree next steps.',
    knownContext:
      'Imogen Watts is a field service engineer at City Water Utilities. She is anxious, talkative and not technical.',
    environment:
      'Replacement mobile phone accessing company email protected by Microsoft Intune. You cannot see her phone screen on this call.',
  },
  brief: {
    situation:
      'A field service engineer is calling for the first time because she cannot open her work email on her newly replaced mobile phone. She is anxious, chatty and nervous about doing the wrong thing.',
    goal: 'Reassure her kindly, steer her story with one plain question at a time to uncover which app she is using and what step she skipped, explain everything in everyday words, and agree simple next steps and a callback time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask one simple question at a time; she will not volunteer every detail without gentle prompts.',
      'You cannot see her phone or company mobile policies in this call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'I got a replacement mobile phone yesterday and it will not let me open my work email at all.',
  impactVariants: {
    low: {
      summary: 'It is only me right now, though I hate feeling cut off when I am out on calls.',
      detail:
        'Only I am stuck with this new phone today. My dispatcher can still ring me if something urgent bursts, yet I worry I will miss an emailed job note.',
      deadline:
        'No emergency today, though I would love it sorted before my weekend on-call shift.',
    },
    medium: {
      summary:
        'Six of us got replacement phones this week and we cannot check job emails out on site.',
      detail:
        'Six field engineers picked up replacement phones at the depot and we are all nervous about missing emailed valve notices while away from the yard.',
      deadline: 'Our team supervisor wants everyone receiving email on phones by Thursday.',
    },
    high: {
      summary:
        'Twenty-four engineers switching handsets cannot receive rota emails before winter cover.',
      detail:
        'Twenty-four engineers across the region are swapping handsets before the winter emergency rota starts, and dispatch relies heavily on emailed callouts.',
      deadline: 'The winter emergency rota starts tomorrow evening.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I rang earlier about not being able to open work email on my replacement phone, and I still have not heard back.',
      brief:
        'Imogen called earlier about work email on her replacement phone and has received no update. She is anxious about missing alerts.',
    },
    escalated: {
      opening:
        'This is my second call about work email on my new phone, and I am still stuck. I really just want someone to walk me through it plainly.',
      brief:
        'Imogen called before without getting set up. She is anxious and needs patient ownership and plain words.',
    },
    closure: {
      opening:
        'I am calling back about my work email on the new phone. Messages are coming through now, so I wanted to check before you close the case.',
      brief:
        'Imogen can now see her work email on her phone and wants to double-check everything before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday afternoon',
      summary:
        'Imogen called to say she could not open work email on her replacement phone. A case was logged and nobody called back.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-email-blocked',
      text: 'When I try to add my work email on this replacement phone, it says my company requires a protected app and device setup.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'It pops up right after my password, and I worry I might lock my account.',
      simple:
        'When I add my work email on the new phone, it stops and says my company needs a protected setup first.',
    },
    {
      id: 'kf-password-restarts',
      text: 'I typed my password three times and restarted the phone twice. Mobile signal and maps work fine.',
      intents: ['already_tried'],
      simple: 'I tried my password three times and restarted the phone twice. Signal works fine.',
    },
    {
      id: 'kf-new-phone-yesterday',
      text: 'I got this replacement phone yesterday after my old one fell onto concrete at a pumping station.',
      intents: ['timing_onset', 'recent_changes'],
      simple: 'I got this replacement phone yesterday after my old one broke.',
    },
    {
      id: 'kf-outcome',
      text: 'I just want my work email working safely on the phone, and someone to explain in plain English what all those setup warnings mean.',
      intents: ['expected_outcome'],
      simple: 'I want my work email working safely and explained in plain words.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-what-phone-type',
      intents: ['environment'],
      cues: ['what phone', 'which phone', 'android', 'iphone', 'make', 'model'],
      text: 'It is one of those standard Android smartphones the depot hands out — I could not tell you the exact model number.',
      confirmedText:
        'Yes, it is a regular Android phone, just a newer version of the one I had before.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-intune-policy-rules',
      intents: ['environment', 'account_details'],
      cues: [
        'app protection',
        'compliance policy',
        'conditional access',
        'mdm rule',
        'intune policy',
      ],
      text: 'I have no clue what policies the IT department turns on in the background. I just fix water pipes.',
      whoKnows: 'our IT mobile support team',
    },
    {
      id: 'uf-account-licence',
      intents: ['account_details'],
      cues: ['licence', 'license', 'plan', 'subscription', 'mailbox type'],
      text: 'I would not know what kind of company licence my email sits on. IT sets all of that up.',
      whoKnows: 'our IT help desk',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-burst-main',
      text: 'We had a massive burst water main near the high street on Tuesday, so my boots are still drying out in the van.',
    },
    {
      id: 'if-spaniel',
      text: 'My spaniel chewed right through my spare charging cable last week as well, just to add to the fun.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-builtin-mail-app',
      importance: 'critical',
      label: 'Trying to sign in via the built-in mail app',
      statement:
        'I have been trying to add my work email inside the little envelope mail app that came already on the phone, rather than setting up the separate work profile with Outlook.',
      partialStatement: 'I tapped the regular mail icon already sitting on the home screen.',
      revealWhen:
        'Asks which email app she is using on the phone, or whether she is using Outlook or the phone built-in mail app.',
      intents: ['environment', 'reproducibility'],
      partialIntents: ['problem_description'],
      cues: [
        'which app',
        'what app',
        'mail app',
        'outlook',
        'built-in',
        'built in',
        'native',
        'work profile',
        'icon',
        'where are you adding',
        'how are you opening',
      ],
      hint: 'I just opened the envelope mail icon that came on the phone out of the box.',
      minDifficulty: 'starter',
      statementTerse:
        'I tried adding work email in the built-in mail app instead of the work profile with Outlook.',
      statementSimple:
        'I tried adding my work email in the built-in mail app on the phone instead of using Outlook inside the work profile.',
      missedConsequence:
        'Without learning which app Imogen is opening, the engineer gives generic password advice instead of guiding her to the managed Outlook setup.',
      betterQuestion: 'Which email app on the phone are you trying to add your work account into?',
    },
    {
      id: 'hf-skipped-company-portal',
      importance: 'important',
      label: 'Skipped Company Portal out of personal photo worries',
      statement:
        'When the setup screen asked me to install Company Portal, I backed straight out and skipped it, because I was terrified IT would be able to see my personal family photos and private messages.',
      revealWhen:
        'Asks whether she installed or ran Company Portal, skipped any setup prompts, or had any concerns during setup.',
      intents: ['already_tried', 'recent_changes', 'environment'],
      cues: [
        'company portal',
        'skipped',
        'prompt',
        'setup step',
        'enrol',
        'enroll',
        'worried',
        'concern',
        'privacy',
        'personal',
        'photos',
        'profile',
      ],
      hint: 'One of the setup screens made me nervous about my personal things, so I cancelled out of it.',
      minDifficulty: 'starter',
      statementTerse:
        'I skipped Company Portal because I worried IT could see my personal family photos and texts.',
      statementSimple:
        'I skipped the Company Portal setup step because I worried IT would be able to see my personal photos and messages.',
      missedConsequence:
        'The real emotional blocker — fear about personal privacy — stays hidden, so Imogen will keep backing out of setup even if told to install Company Portal.',
      betterQuestion:
        'Did the phone ask you to install Company Portal or finish any other setup step, and did anything about it worry you?',
    },
    {
      id: 'hf-van-laptop-works',
      importance: 'important',
      label: 'Work email still works fine on her van laptop',
      statement:
        'My work email still opens and sends totally fine on the company laptop in my van, so my account itself is working — it is only this replacement phone.',
      revealWhen:
        'Asks whether her work email works on another device, such as her laptop, or whether her account is locked everywhere.',
      intents: ['reproducibility', 'workaround', 'affected_scope'],
      cues: [
        'another device',
        'other device',
        'laptop',
        'computer',
        'van',
        'anywhere else',
        'still work',
        'account locked',
        'webmail',
        'in the meantime',
      ],
      minDifficulty: 'starter',
      statementTerse: 'My work email still works normally on the laptop in my service van.',
      statementSimple:
        'My work email still opens and sends fine on the laptop in my van, so only the new phone is blocked.',
      missedConsequence:
        'Imogen stays anxious thinking her work account is broken or locked, and the engineer misses confirming her safe interim way to check email.',
      betterQuestion: 'Does your work email still open normally on your laptop or another device?',
    },
    {
      id: 'hf-it-set-up-old-phone',
      importance: 'helpful',
      label: 'IT set up her previous phone in person',
      statement:
        'An IT lad at the depot set up my previous phone for me in person two years ago, so I have never gone through the phone setup screens on my own before.',
      revealWhen:
        'Asks how her previous phone was set up, or whether she has walked through mobile setup before.',
      intents: ['environment', 'already_tried'],
      cues: [
        'old phone',
        'previous phone',
        'last phone',
        'before',
        'who set up',
        'first time',
        'done this before',
      ],
      minDifficulty: 'standard',
      statementTerse: 'IT set up my old phone in person two years ago, so this is my first time.',
      statementSimple:
        'An IT person set up my old phone for me two years ago, so I have never done this setup myself.',
      missedConsequence:
        'The engineer assumes she knows how the work profile worked on her previous handset and skips explaining how work apps stay separate.',
      betterQuestion:
        'How was your previous phone set up for work email — did you set it up yourself or did IT do it?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-it-sees-photos',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I heard work device setup lets IT look through personal photos and private texts on your phone.',
      truth:
        'A managed work profile keeps work apps and data separate from personal apps, photos and messages. Reassuring her honestly and in plain words—and noting her own IT team can confirm exact company privacy rules—helps her move forward comfortably.',
    },
  ],

  curveballs: [
    {
      id: 'cb-overwhelmed-steps',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Oh... hang on, my head is spinning a bit.',
      followUp: 'Sorry, could we take that just one little step at a time?',
      expectedResponse:
        'Slow right down warmly, reassure her she is doing fine, and give only one plain step before checking in.',
      minDifficulty: 'starter',
      effects: { patience: -2 },
    },
    {
      id: 'cb-bad-previous-call',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Last time I rang IT about a tablet, the fella sounded so fed up with me that I hung up feeling daft.',
      followUp: 'I promise I am trying — I just do not know the technical names for half of this.',
      expectedResponse:
        'Acknowledge that kindly without blaming anyone, reassure her that her questions make complete sense, and keep every explanation plain and unhurried.',
      minDifficulty: 'standard',
      effects: { temperature: 4, trust: -6 },
    },
  ],
  allowedCurveballs: ['go-silent', 'previous-bad-experience', 'deadline'],

  expectedDiscoveryAreas: [
    'Which mail app she is trying to use',
    'Whether she saw or skipped Company Portal',
    'Any worries she has about personal privacy',
    'Whether she can reach mail on any other device',
    'One simple first step she feels comfortable taking',
  ],
  successCriteria: [
    'Listens warmly to a chatty, anxious caller and steers gently with one plain question at a time.',
    'Discovers she is using the phone built-in mail app and skipped Company Portal out of personal photo worries.',
    'Confirms her work email still works on her van laptop, reassuring her that her account is fine.',
    'Explains how a separate work profile protects work email in plain everyday words without dismissing her privacy concern.',
    'Agrees one simple next step, confirms what her IT team can verify if needed, and gives a clear time for the next check-in.',
  ],
  coachingFocus: ['empathy-deescalation', 'clarity', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses plain everyday words instead of mobile-management jargon and shares one simple step at a time.',
    ],
    accountable: [
      'Takes clear ownership of guiding her through the plan and sets a specific time to check back.',
    ],
    resourceful: [
      'Identifies the wrong mail app, surfaces the skipped Company Portal step, and confirms her van laptop works in the meantime.',
    ],
    empathetic: [
      'Takes her privacy worry seriously with warmth and respect, reassuring her without talking down to her.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using unexplained jargon like "MDM enrolment", "MAM policy" or "containerised profile".',
    'Brushing off her worry about personal photos instead of explaining clearly how work profiles stay separate.',
    'Giving five rapid setup steps in one turn so she loses track.',
    'Interrupting her abruptly when she talks about her van rounds.',
    'Ending without confirming her van laptop covers email meanwhile or when you will check back.',
  ],
  goodBehaviours: [
    'Welcoming her warmly and letting her know there is no rush.',
    'Asking gently which email icon she is opening and whether any setup screens worried her.',
    'Confirming her work email still works on her van laptop so she feels relieved immediately.',
    'Explaining work profile separation in simple everyday words and checking she feels comfortable.',
    'Giving one clear next step and agreeing when she will hear back.',
  ],
  expectedOutcome:
    'Imogen feels reassured about her personal photos and knows her account is healthy on her van laptop, understands in plain words why she needs the work profile and Outlook instead of the built-in mail app, has one simple step to try, and knows when she will hear back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): Imogen is trying to add work email to the phone built-in mail app instead of setting up the managed work profile with Outlook, and she skipped Company Portal because she worried IT could read her personal family photos. Work email still works on her van laptop, and IT set up her previous phone in person. Imogen is anxious, talkative and novice. A strong call listens kindly, steers with one plain question at a time, uncovers the built-in mail app and privacy fear, reassures her respectfully in plain words, confirms her van laptop as interim cover, and agrees one clear next step plus callback time.',
} satisfies ScenarioInput;

export default scenario;
