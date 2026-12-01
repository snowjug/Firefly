import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Outlook is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Kenji's
// recent emails are still safely in his mailbox when he scrolls manually or checks Outlook on the
// web. Four days ago his laptop had a forced restart during a brief office power cut, and desktop
// search indexing paused with many items still waiting to catch up. Colleagues on his logistics
// team have no problem searching their own mail.
//
// Kenji is calm, polite, novice and speaks English as a second language. A strong call speaks
// clearly in short sentences without idioms or jargon, confirms whether the emails are still there,
// asks gently what happened a few days ago, guides him step by step to check the search status, and
// agrees plain next steps and when he will hear back.

const scenario = {
  id: 'outlook-search-not-finding-recent-emails',
  version: 1,
  title: 'Outlook desktop search missing recent emails',
  shortTitle: 'Outlook search missing recent emails',
  listSummary:
    'A logistics planner says Outlook desktop search cannot find emails from the past few days.',
  summary:
    'Sev C support call. Kenji Takahashi plans freight deliveries at Wide World Importers. Search in his Outlook desktop app fails to find emails received over the last several days. He is calm, polite and speaks English as a second language. Practise clear pacing, plain language, gentle scoping and simple next steps.',
  tags: ['outlook', 'search', 'sev-c', 'foundation', 'plain language'],
  estimatedMinutes: 9,

  product: { id: 'outlook', area: 'Search' },
  caseReference: 'SIM-510005',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'feature-not-working',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'non-native',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Kenji Takahashi',
    speaker: 'male',
    role: 'Logistics Planner',
    organisation: 'Wide World Importers',
    background:
      'Kenji tracks supplier shipments, customs numbers and warehouse arrival times for Wide World Importers. He uses Outlook on his work laptop all day to look up shipment references. He is patient and careful, speaks polite clear English as a second language, and prefers short plain sentences without idioms.',
    voice:
      'Calm, polite and measured. Speaks in clean, straightforward sentences without contractions or slang. Pauses carefully before answering and asks politely for simpler wording if someone speaks too fast or uses technical jargon.',
  },
  environment: {
    details: [
      'Kenji uses the Outlook desktop app on his Windows work laptop for daily shipment emails.',
      'He searches his inbox many times a day using supplier names and container references.',
      'He works in a small logistics planning team in the main office.',
      'The company IT desk looks after work laptops and Windows settings.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Kenji only, on his work laptop.' },
    medium: { count: 4, summary: 'Four logistics planners sitting in the same office row.' },
    high: {
      count: 15,
      summary: 'Fifteen planners and dispatch staff across the logistics office.',
    },
  },
  customerObjective:
    'Make Outlook desktop search find his recent shipment emails again, and understand in plain words why new messages do not appear in results.',
  customerExpectation:
    'A patient engineer who takes charge, uses plain words at a clear pace, suggests how to look up messages in the meantime and says when he will hear back.',
  desiredOutcome:
    'Kenji knows his emails are safe, understands in plain words why desktop search fell behind, knows a reliable way to search in the meantime and knows when he will hear back.',
  previousTroubleshooting: [
    'Kenji closed Outlook and opened it again on his laptop. Recent emails still did not show in search.',
    'Kenji typed different words and sender names into the search box, and only older emails appeared.',
  ],
  recentChanges: ['Kenji did not change any Outlook settings or move his folders.'],

  publicBrief: {
    issue:
      'Kenji says Outlook desktop search cannot find emails he received over the past few days.',
    impact: {
      low: 'Finding shipment references takes longer, though deliveries still go ahead.',
      medium: 'Several planners spend extra time checking customs emails by hand.',
      high: 'The logistics desk slows down during peak weekly freight arrivals.',
    },
    objective:
      'Use clear, plain language to scope whether emails are missing or only search is behind.',
    knownContext:
      'Kenji Takahashi is a Logistics Planner at Wide World Importers. He is calm and speaks English as a second language.',
    environment:
      'Outlook desktop app on a work laptop used to search daily shipment emails. You cannot view his screen in this call.',
  },
  brief: {
    situation:
      'A logistics planner is calling because search in his Outlook desktop app does not find emails received over the last several days. He is calm, polite and speaks English as a second language.',
    goal: 'Speak clearly and plainly without jargon or idioms, confirm whether the emails still exist, discover what happened a few days ago, give him an interim way to search and agree clear next steps.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his laptop or Outlook window in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Search in my Outlook desktop app cannot find any emails that arrived over the last several days.',
  impactVariants: {
    low: {
      summary: 'It is not an emergency, yet checking shipment references takes me much longer now.',
      detail:
        'I can still do my work, though looking up every supplier confirmation by hand slows down my morning.',
      deadline: 'There is no urgent deadline today. Fixing it this week would be very helpful.',
    },
    medium: {
      summary:
        'Four planners on my row have the same search delay while checking customs paperwork.',
      detail:
        'Four of us check hundreds of shipping messages a day. Looking through folders without search is making our afternoon schedule tight.',
      deadline: 'We have a large vessel arrival to clear tomorrow afternoon.',
    },
    high: {
      summary:
        'Fifteen logistics staff cannot search recent emails during our busiest freight week.',
      detail:
        'Our whole dispatch and planning office relies on fast search for customs numbers. Checking everything by hand risks holding up warehouse trucks.',
      deadline: 'The next customs release cut-off is tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I called two days ago because Outlook search was missing my recent messages, and I have not heard back yet.',
      brief:
        'Kenji logged a case two days ago about Outlook search missing recent messages and is waiting for an update.',
    },
    escalated: {
      opening:
        'This is my second call about Outlook search still skipping recent emails, and I would like someone to take clear charge of it.',
      brief:
        'Kenji called before about Outlook search missing recent emails. He remains polite and wants clear ownership and simple steps.',
    },
    closure: {
      opening:
        'I am calling back about my Outlook search case because new messages are appearing in results again.',
      brief:
        'Kenji expects to confirm search is finding recent messages normally and check what to do if it pauses again.',
    },
  },
  priorHistory: [
    {
      when: 'Two days ago',
      summary:
        'Kenji reported that Outlook desktop search was not finding recent emails. A case was opened and no update has been sent.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-old-only',
      text: 'When I type a supplier name in the search box, Outlook shows emails from last week and earlier, yet nothing from the past few days.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'There is no error popup. The newest messages simply do not appear in the list.',
      simple: 'Search shows older emails from last week, and nothing from the past few days.',
    },
    {
      id: 'kf-search-working',
      text: 'Today when I type a supplier name in Outlook search, the newest messages from this morning appear right away.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Today search finds my newest emails right away.',
    },
    {
      id: 'kf-desktop-laptop',
      text: 'I use the Outlook desktop app on my work laptop at my desk.',
      intents: ['environment'],
      simple: 'I use Outlook desktop on my work laptop.',
    },
    {
      id: 'kf-tried-restart-app',
      text: 'I closed Outlook and opened it again, and I tried searching by sender name instead of subject. The result was the same.',
      intents: ['already_tried'],
      simple: 'I reopened Outlook and tried different search words. The result was the same.',
    },
    {
      id: 'kf-called-before',
      text: 'I called two days ago and gave my details, and I have been waiting for a follow-up message.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called two days ago and waited for a follow-up.',
    },
    {
      id: 'kf-want-plain-fix',
      text: 'I would like Outlook search to find my recent emails again, and a simple explanation of why it stopped.',
      intents: ['expected_outcome'],
      simple: 'I want search to find recent emails and a simple explanation.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-last-few-days',
      intents: ['timing_onset'],
      text: 'I think search stopped showing new emails several days ago, though I am not sure of the exact day.',
      confirmedText:
        'Looking at the newest result search can find, the last one it shows is from four days ago.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-windows-service',
      intents: ['environment'],
      cues: [
        'windows search',
        'service running',
        'control panel',
        'registry',
        'data file size',
        'ost',
      ],
      text: 'I do not know how Windows search services are set up on this laptop. Our IT desk manages that.',
      whoKnows: 'our IT desk',
    },
    {
      id: 'uf-mailbox-policy',
      intents: ['account_details', 'environment'],
      cues: ['cached mode', 'exchange policy', 'sync slider', 'admin', 'licence', 'license'],
      text: 'I do not know the mailbox settings or policies. Our IT team set up Outlook for me.',
      whoKnows: 'our IT team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-port-schedule',
      text: 'The port timetable changed slightly this month because of tides, so my desk is very busy.',
    },
    {
      id: 'if-new-desk-chair',
      text: 'Facilities brought me a much more comfortable office chair on Tuesday.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-emails-exist-manually',
      importance: 'critical',
      label: 'Recent emails appear manually and on the web',
      statement:
        'The recent emails are definitely still there. When I scroll through my inbox manually, or open Outlook on the web in my browser, every message appears and web search finds them right away.',
      partialStatement: 'I can still read new messages when they arrive in my inbox.',
      revealWhen:
        'Asks whether the emails are still visible when scrolling manually or checking Outlook in a web browser.',
      intents: ['workaround', 'reproducibility', 'problem_description'],
      partialIntents: ['business_impact'],
      cues: [
        'still there',
        'scroll',
        'manually',
        'web',
        'browser',
        'outlook on the web',
        'online',
        'still arriving',
        'workaround',
        'in the meantime',
        'missing from inbox',
      ],
      hint: 'I can still see the emails myself when I look down the inbox list.',
      minDifficulty: 'starter',
      statementTerse: 'The emails are still in my inbox and web search finds them right away.',
      statementSimple:
        'The recent emails are still in my inbox when I scroll, and Outlook on the web finds them right away.',
      missedConsequence:
        'The engineer may think emails are failing to arrive and miss that Outlook on the web gives Kenji working search right away.',
      betterQuestion:
        'Can you still see those recent emails when you scroll manually or search in Outlook on the web?',
    },
    {
      id: 'hf-power-cut-restart',
      importance: 'critical',
      label: 'Forced restart during a power cut four days ago',
      statement:
        'Four days ago we had a brief power cut in the office and my laptop shut down suddenly while Outlook was open. Search has not found any newer email since that afternoon.',
      revealWhen:
        'Asks whether anything unusual happened to the laptop around four days ago, such as a crash, sudden restart or update.',
      intents: ['recent_changes', 'timing_onset'],
      cues: [
        'change',
        'changed',
        'happened',
        'power',
        'restart',
        'restarted',
        'shut down',
        'shutdown',
        'crash',
        'crashed',
        'four days',
        'unusual',
      ],
      hint: 'My laptop did shut down very suddenly earlier in the week.',
      minDifficulty: 'starter',
      statementTerse: 'My laptop had a forced restart during a power cut four days ago.',
      statementSimple:
        'Four days ago a brief power cut caused a sudden restart on my laptop while Outlook was open.',
      missedConsequence:
        'The trigger for the stalled search list is missed, making the problem look random.',
      betterQuestion:
        'Did anything unusual happen to your laptop around four days ago, like a sudden restart or update?',
    },
    {
      id: 'hf-indexing-paused',
      importance: 'important',
      label: 'Indexing status displays paused with waiting items',
      knowledge: 'after-checking',
      checking: 'One moment please. I am opening the search tools box to read what it says.',
      statement:
        'The search status window says indexing is paused and there are many items still waiting to be listed.',
      revealWhen:
        'Guides him to check the search or indexing status in Outlook to see whether items are still waiting.',
      intents: ['error_message', 'environment', 'reproducibility'],
      cues: [
        'indexing',
        'index',
        'search status',
        'search tools',
        'items remaining',
        'waiting',
        'paused',
        'check search',
        'status box',
      ],
      minDifficulty: 'starter',
      statementTerse: 'The search status box says indexing is paused with many items waiting.',
      statementSimple:
        'The search status box says indexing is paused, and many items are still waiting.',
      missedConsequence:
        'Without checking search status, the engineer misses direct confirmation that the desktop search list stopped updating.',
      betterQuestion:
        'Could we check your Outlook search status together to see if it shows items waiting or paused?',
    },
    {
      id: 'hf-colleagues-unaffected',
      importance: 'helpful',
      label: 'Colleagues on the planning team run queries normally',
      statement:
        'My colleagues on the logistics team can search their recent emails without any trouble. It seems to be only my laptop.',
      byImpact: {
        medium: {
          statement:
            'Only the four people along my side of the office who lost mains power hit this quirk, while the far side of the floor searches fine.',
          statementTerse: 'Only the four staff who lost mains power have it; the far side is fine.',
          statementSimple:
            'Only the four staff who lost power hit this quirk. The far side of the floor searches fine.',
        },
        high: {
          statement:
            'Only the fifteen staff in our east block who lost mains power hit this quirk, while the west block searches normally.',
          statementTerse:
            'Only the fifteen east block staff who lost power have it; west block is fine.',
          statementSimple:
            'Only the fifteen staff in the east block hit this quirk. The west block searches fine.',
        },
      },
      revealWhen: 'Asks whether any other colleagues on his team have the same search problem.',
      intents: ['affected_scope'],
      cues: [
        'anyone else',
        'anybody else',
        'colleagues',
        'other people',
        'who else',
        'only you',
        'just you',
        'your team',
      ],
      minDifficulty: 'standard',
      statementTerse: 'My colleagues can search recent emails normally. It is only my laptop.',
      statementSimple:
        'My colleagues on the logistics team can search normally. It is only my laptop.',
      missedConsequence:
        'The engineer cannot confirm whether the problem is isolated to one laptop or affects the wider organisation.',
      betterQuestion: 'Are any of your colleagues having the same trouble searching recent emails?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-emails-corrupted',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I wondered if my newer emails might be damaged somehow so that Outlook refuses to read them.',
      truth:
        'The emails are intact and visible manually and on the web. The sudden restart during the power cut simply left the local search index paused.',
    },
  ],

  curveballs: [
    {
      id: 'cb-asks-slower',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Excuse me... I am sorry, I did not catch that last word clearly.',
      followUp: 'Could you please explain that step again in simpler words?',
      expectedResponse:
        'Apologise warmly, slow down, replace any jargon or idioms with short everyday words, and confirm he can follow comfortably.',
      minDifficulty: 'standard',
      effects: { patience: -2 },
    },
    {
      id: 'cb-vessel-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'I should mention that a large shipment arrives on Thursday morning and I will need to look up customs numbers quickly.',
      followUp: 'Will I have a reliable way to search those messages by Thursday?',
      expectedResponse:
        'Acknowledge Thursday’s arrival without promising an instant desktop rebuild, highlight Outlook on the web as a reliable interim search option and agree a follow-up time.',
      minDifficulty: 'standard',
      effects: { temperature: 3 },
    },
  ],
  allowedCurveballs: ['go-silent', 'deadline', 'previous-bad-experience', 'unsupported-guarantee'],

  expectedDiscoveryAreas: [
    'Whether the emails are still visible',
    'Whether web search works',
    'What happened to his laptop recently',
    'What the search status shows',
    'Who else is affected',
    'What he has already tried',
  ],
  successCriteria: [
    'Speaks clearly in short, plain sentences without idioms or unexplained technical jargon.',
    'Confirms the emails are still present manually and searchable in Outlook on the web.',
    'Discovers the forced restart during a power cut four days ago and checks the paused search status.',
    'Explains in plain words why desktop search fell behind and points him to web search in the meantime.',
    'Agrees clear next steps for letting search catch up or involving IT, plus a specific follow-up time.',
  ],
  coachingFocus: ['clarity', 'scoping-discovery', 'opening-rapport'],
  careExpectations: {
    communicate: [
      'Uses clear, measured plain English without idioms, checks understanding gently and explains words like indexing in everyday terms.',
    ],
    accountable: [
      'Takes ownership of checking the case, sets clear expectations on how long search catch-up can take, and agrees when he will hear back.',
    ],
    resourceful: [
      'Confirms emails are safe, checks Outlook on the web as an immediate interim tool, and uncovers the power cut restart and paused status.',
    ],
    empathetic: [
      'Stays patient, respectful and unhurried so Kenji feels comfortable asking for clarification at any point.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using unexplained jargon like search catalogue, profile rebuild or cached data files.',
    'Speaking rapidly or giving several complicated instructions in one turn.',
    'Assuming the emails are missing without checking whether he can see them manually or on the web.',
    'Finishing without giving him a practical way to search in the meantime or a follow-up time.',
  ],
  goodBehaviours: [
    'Using short, clear sentences and checking that each explanation makes sense.',
    'Asking whether the emails still appear when scrolling manually or in Outlook on the web.',
    'Asking gently if anything unusual happened to the laptop around four days ago.',
    'Guiding him one step at a time to check the search status window.',
    'Offering Outlook on the web for searching in the meantime and setting a clear callback time.',
  ],
  expectedOutcome:
    'Kenji is reassured that his emails are safe, understands in plain words that desktop search paused after the power cut restart, knows he can search in Outlook on the web in the meantime and knows when he will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Kenji’s recent emails are intact when scrolling manually or using Outlook on the web. A forced restart during a power cut four days ago left desktop search indexing paused with items waiting. Colleagues are unaffected at low impact. Kenji is calm, novice and speaks English as a second language. A strong call uses clear, simple sentences without idioms or jargon, confirms messages still exist, uncovers the power cut and paused indexing status, recommends web search in the meantime and agrees clear next steps and a follow-up time.',
} satisfies ScenarioInput;

export default scenario;
