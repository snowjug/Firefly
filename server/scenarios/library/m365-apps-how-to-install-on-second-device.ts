import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact), how-to / Advisory call. Everything here is fictional: people,
// organisation and case. Microsoft 365 Apps is a real product, so the scenario describes only what
// the customer sees and was told, never how activation counts or device limits work internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): Declan already has
// his work account signed into Microsoft 365 on his office desk PC, a home tablet, and two older
// spare laptops still sitting in a drawer at home. He is also holding back because he worries that
// installing apps on his new travel laptop might wipe the audit reports saved on his main office
// machine. He flies out early Monday morning for site visits with patchy Wi-Fi, so he wants Word
// and Excel ready locally on the travel laptop beforehand.
//
// Declan is calm, friendly, non-technical and talkative. A strong call listens warmly, reassures
// him in plain words about his documents, asks what other devices already have his work account
// signed in, steers his stories kindly, explains one simple step at a time and agrees clear next
// steps and a callback check if needed.

const scenario = {
  id: 'm365-apps-how-to-install-on-second-device',
  version: 1,
  title: 'How to install Microsoft 365 desktop apps on a second laptop',
  shortTitle: 'Apps on second laptop',
  listSummary:
    'A travelling consultant asks how to install Microsoft 365 apps on a second company laptop.',
  summary:
    'Declan Byrne is a field audit consultant at Alpine Ski House. In this Advisory foundation how-to call, he asks how to install Microsoft 365 desktop apps on a second company laptop without disrupting his main machine. He is friendly, chatty and non-technical. Practise patient listening, plain guidance and reassurance.',
  tags: ['how-to', 'app installation', 'plain language', 'Advisory', 'starter'],
  estimatedMinutes: 9,

  product: { id: 'm365-apps', area: 'App installation' },
  caseReference: 'SIM-510021',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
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
    name: 'Declan Byrne',
    speaker: 'male',
    role: 'Field Audit Consultant',
    organisation: 'Alpine Ski House',
    background:
      'Declan visits resorts and retail branches for Alpine Ski House to run stock and safety audits. He is cheerful, chatty and thorough on paper, yet cautious around computer setup because he never wants to break a working machine. He uses Word, Excel and Outlook every day and leaves technical setup to IT whenever he can.',
    voice:
      'Warm, easygoing and talkative. Shares cheerful anecdotes about his travel kit and old laptops before getting to the point, and laughs at his own caution with technology. Relaxes completely when guided in plain words, one calm step at a time.',
  },
  environment: {
    details: [
      'Declan normally works on an office computer at Alpine Ski House with Microsoft 365 desktop apps already set up.',
      'His company recently issued him a lighter second laptop to carry on field visits.',
      'He signs in with his regular company work account.',
      'Alpine Ski House IT handles company licences and security rules, though staff install apps from their own portal.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Only Declan preparing his own travel laptop.' },
    medium: {
      count: 4,
      summary: 'Four field consultants preparing travel laptops for winter branch visits.',
    },
    high: {
      count: 15,
      summary: 'Fifteen regional auditors setting up new travel laptops before peak season.',
    },
  },
  customerObjective:
    'Learn in plain words how to install Microsoft 365 desktop apps on his travel laptop safely without disturbing his office computer.',
  customerExpectation:
    'Someone friendly who explains in plain words what to expect, takes charge of walking him through the plan, checks what he can use in the meantime, and says when he will hear back.',
  desiredOutcome:
    'Declan understands in plain words how to check his signed-in devices and install the apps safely, feels reassured about his files, knows what he can use in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Declan switched on the travel laptop and signed into Windows to confirm the Wi-Fi connects.',
    'Declan looked at the Start menu and saw no Word or Excel icons installed yet.',
  ],
  recentChanges: [
    'Declan picked up the lighter company travel laptop from the office equipment cupboard yesterday.',
  ],

  publicBrief: {
    issue:
      'A travelling consultant asks how to install Microsoft 365 desktop apps on a second company laptop.',
    impact: {
      low: 'One consultant wants calm how-to guidance before setting up his travel laptop.',
      medium: 'Several field consultants want clear steps to set up travel laptops this week.',
      high: 'A regional audit team needs clear setup guidance ahead of peak-season trips.',
    },
    objective:
      'Listen warmly, uncover existing signed-in devices and worries, explain plainly and agree next steps.',
    knownContext:
      'Declan Byrne is a field audit consultant at Alpine Ski House. He is friendly, chatty and cautious about technology.',
    environment:
      'Company travel laptop needing Microsoft 365 desktop apps alongside his existing office computer.',
  },
  brief: {
    situation:
      'A field audit consultant is calling to ask how to install Microsoft 365 desktop apps on a second company laptop without breaking his main office computer. He is calm, friendly, chatty and not technical.',
    goal: 'Let him share his question warmly, ask simple questions about his other devices and worries, explain the setup steps in everyday words without jargon, and agree what happens next and when he will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his travel laptop or account page in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    "I've got a second company laptop for travelling, and I'd love to know how to put my Microsoft 365 apps on it without messing up my main office machine.",
  impactVariants: {
    low: {
      summary:
        "Nothing's broken at all — I just want to do it properly so I don't cause myself a headache.",
      detail:
        "It's just my own travel laptop. My office computer works fine, and I just want to be sure I do the setup right before I pack my bag.",
      deadline: 'There is no panic today, just sometime before I head off next week.',
    },
    medium: {
      summary:
        'A few of us on the field audit team picked up travel laptops and none of us want to mess them up.',
      detail:
        'Four of us in field audits got lighter laptops this week, and they all asked me to ring first and write down the plain steps.',
      deadline: 'We all head out for branch checks later this week.',
    },
    high: {
      summary:
        'Fifteen regional auditors are switching onto travel laptops for winter visits and need clear steps.',
      detail:
        'Fifteen auditors across the regions are preparing travel laptops for peak-season site visits, and everyone is nervous about disrupting their main desks.',
      deadline: 'Our regional trips start first thing Monday.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        "I rang earlier this week to ask how to put Microsoft 365 on my travel laptop, and I wanted to check in on the steps you'd suggest.",
      brief:
        'Declan called earlier this week asking how to install Microsoft 365 apps on his travel laptop and is following up.',
    },
    escalated: {
      opening:
        "This is my second call asking how to install Microsoft 365 on my travel laptop, and I'm still not sure I've had a clear step-by-step answer.",
      brief:
        'Declan called before about installing Microsoft 365 on a second laptop and still feels unsure about the plain steps.',
    },
    closure: {
      opening:
        "I'm ringing to let you know Word and Excel are up and running nicely on my travel laptop before we close this.",
      brief:
        'Declan expects to confirm his apps work cleanly on both laptops and check whether he needs to do anything else.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this week',
      summary:
        'Declan called to ask how to install Microsoft 365 desktop apps on a second company laptop safely. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-second-laptop',
      text: 'My main office computer already has Word, Excel and Outlook working nicely, and I want to put those same apps onto my lighter travel laptop.',
      intents: ['problem_description'],
      elaboration: "I haven't clicked install on anything yet because I wanted to check first.",
      simple:
        'My office computer has Word, Excel and Outlook. I want to install them on my new travel laptop too.',
    },
    {
      id: 'kf-checked-start-menu',
      text: 'I turned on the travel laptop, connected it to Wi-Fi and checked the Start menu — Word and Excel are not on it yet.',
      intents: ['already_tried'],
      simple:
        'I turned on the travel laptop and checked the menu. Word and Excel are not installed yet.',
    },
    {
      id: 'kf-company-account',
      text: 'I have my regular Alpine Ski House work login and password ready, and IT told me staff add their own Microsoft apps from their account page.',
      intents: ['account_details', 'environment'],
      cues: ['work account', 'login', 'sign in', 'company account', 'licence', 'it told'],
      simple:
        'I have my company work login ready. IT said I can install apps from my account page.',
    },
    {
      id: 'kf-want-plain-steps',
      text: "I'd love plain, simple steps so I can set up the travel laptop safely without upsetting anything on my desk computer.",
      intents: ['expected_outcome'],
      simple:
        'I want simple steps to set up the travel laptop safely without hurting my office machine.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-how-many-old-machines',
      intents: ['environment'],
      text: "I've had a few company machines over the years, though I couldn't tell you offhand which ones still show up on my account.",
      confirmedText:
        'Thinking through the desk drawer at home, there are definitely a couple of spare machines I forgot to sign out of before switching.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-plan-name',
      intents: ['account_details'],
      cues: ['which plan', 'subscription name', 'e3', 'e5', 'business standard', 'exact licence'],
      text: "I wouldn't know the official name of our company Microsoft 365 plan. Our IT manager pays the bills.",
      whoKnows: 'our IT manager',
    },
    {
      id: 'uf-admin-policy-blocks',
      intents: ['environment'],
      cues: ['intune', 'admin block', 'installer policy', 'company portal', 'software restriction'],
      text: "I don't know if IT has any special software-install rules set behind the scenes on company laptops.",
      whoKnows: 'our IT manager',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-ski-boots',
      text: 'Our mountain shops are already unpacking next winter’s ski boots, and the store rooms are packed to the rafters.',
    },
    {
      id: 'if-train-coffee',
      text: 'I always pack a little thermos for long train rides between branches because station coffee is awful.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-four-other-devices',
      importance: 'critical',
      label: 'Signed into desk PC, tablet and two drawer laptops',
      statement:
        'Now you ask, I already have my work account signed into the office apps on my office desk computer, my tablet at home, and two older spare laptops still sitting in a drawer at home that I never signed out of.',
      partialStatement: 'I do still have a couple of older machines kicking around at home.',
      revealWhen:
        'Asks what other computers, tablets or phones already have his work account signed in.',
      intents: ['environment', 'account_details'],
      partialIntents: ['problem_description'],
      cues: [
        'other devices',
        'how many devices',
        'how many computers',
        'already signed in',
        'installed on',
        'tablet',
        'old laptop',
        'other machines',
        'previous laptop',
      ],
      hint: "I'm a bit of a hoarder with my older work laptops and my tablet at home.",
      minDifficulty: 'starter',
      statementTerse:
        'My work account is already signed in on my desk PC, a home tablet and two older laptops in a drawer.',
      statementSimple:
        'My work account is already signed in on my desk computer, my tablet at home, and two older laptops in a drawer.',
      missedConsequence:
        'Declan may unexpectedly hit an active-device limit or leave unused old laptops signed into his work account.',
      betterQuestion: 'Which other computers or tablets already have your work account signed in?',
    },
    {
      id: 'hf-fears-deleting-documents',
      importance: 'critical',
      label: 'Worries installing on travel laptop erases office files',
      statement:
        "To be totally honest, the reason I held off starting the setup is I'm nervous that adding the desktop suite to this travel machine might somehow wipe or overwrite all the audit reports saved on my desk machine at work.",
      revealWhen:
        'Asks what specifically worries him about installing on a second laptop or disrupting his main machine.',
      intents: ['business_impact', 'expected_outcome'],
      cues: [
        'worried',
        'worry',
        'concern',
        'delete',
        'wipe',
        'lose files',
        'documents',
        'mess up',
        'break',
        'what are you worried',
        'hesitating',
      ],
      hint: "I'm mostly nervous about what might happen to the files sitting on my desk computer.",
      minDifficulty: 'starter',
      statementTerse:
        'I worry installing on the travel laptop might wipe the audit reports on my office computer.',
      statementSimple:
        'I worry that installing the apps on my second laptop might delete the documents on my office computer.',
      missedConsequence:
        'His unspoken fear goes unaddressed, so Declan stays anxious and hesitant even after hearing the install steps.',
      betterQuestion:
        'What is your biggest concern about adding the apps to the travel laptop alongside your office computer?',
    },
    {
      id: 'hf-trip-monday-patchy-wifi',
      importance: 'important',
      label: 'Flies out Monday morning to sites with patchy Wi-Fi',
      statement:
        'I fly out early Monday morning for a week of mountain branch visits where Wi-Fi is very patchy, which is why I really need the desktop apps installed locally instead of relying only on a web browser.',
      revealWhen:
        'Asks when he travels, how he plans to use the apps on the road, or whether web apps would work meanwhile.',
      intents: ['urgency_deadline', 'workaround'],
      cues: [
        'when do you travel',
        'trip',
        'deadline',
        'offline',
        'wi-fi',
        'wifi',
        'browser',
        'web version',
        'on the road',
        'in the meantime',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'I fly out Monday to branches with patchy Wi-Fi, so I need the desktop apps installed locally.',
      statementSimple:
        'I travel early Monday to places with poor Wi-Fi, so I need Word and Excel installed on the laptop itself.',
      missedConsequence:
        'The engineer might suggest using only the browser version without realising Declan will work offline on Monday.',
      betterQuestion:
        'When do you head out on your trip, and will you have reliable internet there or need the desktop apps offline?',
    },
    {
      id: 'hf-can-use-web-before-flight',
      importance: 'helpful',
      label: 'Can use browser apps at home before Monday if needed',
      statement:
        'While I am still at home on good Wi-Fi this week, I can always open Word and Excel in the web browser if the install hits any snag before Monday.',
      revealWhen:
        'Asks whether he has a temporary way to view or edit audit forms at home while finishing the setup.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'temporary',
        'meanwhile',
        'browser at home',
        'until monday',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'At home this week I can use Word and Excel in the browser if setup takes longer.',
      statementSimple:
        'While I am at home with good Wi-Fi this week, I can use Word and Excel in the browser if needed.',
      missedConsequence:
        'Declan misses a simple reassuring fallback for preparing his checklists before departure.',
      betterQuestion:
        'While you are still at home on good Wi-Fi, could you use the web apps in the meantime if anything holds up the install?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-only-one-computer-allowed',
      statement:
        'I half thought a company Microsoft 365 licence only works on one laptop at a time, and that installing it on a second one kicks the first computer off.',
      truth:
        'Installing on a second laptop does not automatically erase documents on his main computer, though reviewing and signing out unused old drawer laptops from his account page is a sensible first step.',
    },
  ],

  curveballs: [
    {
      id: 'cb-confused-by-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Hmm... right... hang on a second.',
      followUp:
        'Sorry, you lost me a tiny bit there. Could you walk me through that in everyday words?',
      expectedResponse:
        'Pause kindly, avoid words like "activation slots", "provisioning" or "click-to-run", and explain one plain step at a time.',
      minDifficulty: 'starter',
      effects: { patience: -2 },
    },
    {
      id: 'cb-promise-install-smooth',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'So if I sign into my account page tonight and click install, can you promise it will go straight on without asking IT for any password?',
      followUp: 'I just want to be sure I will not get stuck tonight.',
      expectedResponse:
        'Be honest that you cannot see his company’s laptop policies, explain what to try first and what to note if an admin prompt pops up, and agree when to check back before Monday.',
      minDifficulty: 'standard',
      effects: { temperature: 3, trust: -3 },
    },
  ],
  allowedCurveballs: ['go-silent', 'unsupported-guarantee', 'deadline', 'previous-bad-experience'],

  expectedDiscoveryAreas: [
    'Which other devices already use his work account',
    'What worries him about his office files',
    'When he travels and whether he needs offline desktop apps',
    'Simple step-by-step install guidance in plain words',
    'What to do if a company admin prompt appears',
  ],
  successCriteria: [
    'Welcomes Declan warmly, lets him share briefly and steers his stories gently with one plain question at a time.',
    'Discovers his four other signed-in devices (including two unused drawer laptops) and suggests signing out unused ones.',
    'Uncovers and gently reassures his worry about deleting documents on his main office computer.',
    'Finds out about Monday’s trip with patchy Wi-Fi so guidance covers desktop installation rather than web-only use.',
    'Explains steps in plain everyday words without jargon, promises nothing unseen about company install policies and agrees a follow-up check.',
  ],
  coachingFocus: ['clarity', 'opening-rapport', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses warm, everyday language without installation jargon, gives one simple step at a time and checks Declan can follow.',
    ],
    accountable: [
      'Takes ownership of guiding him clearly, stays honest about company install permissions you cannot see, and agrees a check-in before Monday.',
    ],
    resourceful: [
      'Asks what other devices already carry his work account, uncovers the drawer laptops and learns about Monday’s offline travel need.',
    ],
    empathetic: [
      'Listens patiently to a chatty non-technical caller and reassures his fear of accidentally erasing office audit reports.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using licensing or installer jargon like "activation token", "seat cap" or "Click-to-Run package" without explaining plainly.',
    'Telling him just to use Word in a browser without discovering he flies to patchy-Wi-Fi sites on Monday.',
    'Missing his four other signed-in devices, including two forgotten laptops in a drawer.',
    'Dismissing his worry about losing office documents instead of reassuring him calmly.',
  ],
  goodBehaviours: [
    'Asking warmly what worries him most about adding the apps to his second laptop.',
    'Asking which other laptops or tablets already have his work account signed in.',
    'Explaining calmly that installing on the travel laptop does not erase files on his office machine, and suggesting tidying up unused drawer laptops on his account page.',
    'Giving short step-by-step guidance and agreeing a quick follow-up before Monday’s trip.',
  ],
  expectedOutcome:
    'Declan feels reassured that his office audit reports are safe, knows how to review and sign out unused drawer laptops from his account page before installing Word and Excel on his travel laptop, knows he can use the browser at home if anything stalls, and knows when he will hear back before Monday.',
  evaluatorNotes:
    'Root cause / story context (Advisory how-to call): Declan already has his work account signed in on his desk PC, a home tablet and two unused spare laptops in a drawer, and he is worried installing on his travel laptop will delete documents on his office machine. He flies out early Monday to patchy-Wi-Fi sites so needs local desktop apps. Declan is calm, friendly, chatty and non-technical. A strong call reassures him warmly, uncovers the four existing devices and his fear about files, uses plain step-by-step words, avoids guaranteeing unseen IT install rules and agrees a check-in before Monday.',
} satisfies ScenarioInput;

export default scenario;
