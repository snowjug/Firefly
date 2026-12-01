import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Dynamics 365 is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// Philippa usually opens her saved personal view from a browser bookmark, and today she navigated
// through the main menu and accidentally switched to the default active-accounts system view before
// clicking export. Her colleague down the hall still sees the territory and renewal-month columns
// in the shared regional view, and opening any customer record directly shows all the underlying
// customer data is still safely stored and untouched.
//
// Philippa is calm, vague and not technical. A strong call welcomes her warmly, asks one plain
// question at a time to turn "columns are missing" into specifics, reassures her that customer data
// is untouched once verified, avoids jargon, suggests one clear check, and agrees when she will
// hear next.

const scenario = {
  id: 'dynamics-export-view-missing-columns',
  version: 1,
  title: 'Exported Dynamics 365 customer list missing custom columns',
  shortTitle: 'Exported list missing custom columns',
  listSummary:
    'A regional sales manager says her exported Dynamics 365 customer list is missing custom columns.',
  summary:
    'Philippa Vance is a regional sales manager at Litware Equipment calling about a Sev C issue. When she exports her Dynamics 365 customer list to Excel, her custom territory and renewal-month columns are missing. She is calm, vague and not technical. Practise warm opening, gentle scoping, plain language and clear next steps.',
  tags: ['dynamics 365', 'views', 'export', 'plain language', 'sev-c', 'foundation'],
  estimatedMinutes: 9,

  product: { id: 'dynamics-365', area: 'Views and exports' },
  caseReference: 'SIM-510049',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'dynamics-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'feature-not-working',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'vague',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Philippa Vance',
    speaker: 'female',
    role: 'Regional Sales Manager',
    organisation: 'Litware Equipment',
    background:
      'Philippa manages a small regional sales team selling industrial hardware. She uses Dynamics 365 every week to pull customer lists into Excel for account planning, though she does not know technical names for screen layouts or views and gives broad answers until guided gently.',
    voice:
      'Warm, polite and a little vague. Refers to screen areas as "the main list" or "my usual sheet" and pauses to look when asked a clear, focused question. Relaxes when the engineer speaks in everyday words and checks one step at a time.',
  },
  environment: {
    details: [
      'Philippa uses Dynamics 365 in her web browser on her work laptop to review customer accounts.',
      'She regularly exports her customer list to Excel ahead of regional sales catch-ups.',
      'Her team tracks custom fields for sales territory and renewal month on every customer account.',
      'A small central operations team looks after Dynamics 365 administration for Litware Equipment.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Philippa only, preparing her regional account spreadsheet.' },
    medium: { count: 4, summary: 'Four regional managers preparing monthly territory packs.' },
    high: {
      count: 11,
      summary: 'Eleven managers across regional sales preparing for the quarterly account review.',
    },
  },
  customerObjective:
    'Get her territory and renewal-month columns back in her Excel export, and be reassured that none of her customer information has been lost.',
  customerExpectation:
    'Someone patient who explains in plain words what happened, helps her check what she can do in the meantime, takes charge of following up, and says when she will hear back.',
  desiredOutcome:
    'Philippa understands in plain words why the export looked different, feels reassured that her customer records are untouched, has one simple check to try in the meantime, and knows when she will hear back.',
  previousTroubleshooting: [
    'Philippa ran the export to Excel a second time and got the exact same columns.',
    'Philippa closed Excel and opened the downloaded file again to check whether columns were hidden off screen.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'Philippa exported a Dynamics 365 customer list to Excel and her custom columns are missing.',
    impact: {
      low: 'Her weekly spreadsheet is incomplete, though nothing urgent depends on it today.',
      medium: 'Several regional spreadsheets are missing planning fields ahead of team reviews.',
      high: 'Managers need complete account spreadsheets ahead of tomorrow morning regional reviews.',
    },
    objective:
      'Ask one simple question at a time, turn vague details into facts, reassure her and agree next steps.',
    knownContext:
      'Philippa Vance is a regional sales manager at Litware Equipment. She is calm, polite and not technical.',
    environment:
      'Philippa opens Dynamics 365 in her browser and exports customer lists to Excel. You cannot see her screen.',
  },
  brief: {
    situation:
      'A regional sales manager is calling because a customer list she exported from Dynamics 365 to Excel is missing her custom columns. She is calm, polite and a little vague about what she clicked.',
    goal: 'Welcome her warmly, ask focused plain-language questions one at a time, reassure her once facts are clear, suggest one simple check, and agree what happens next and when she will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her screen or Excel file in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'When I export my customer list from Dynamics 365 to Excel, two of my usual columns are missing.',
  impactVariants: {
    low: {
      summary:
        "It's not an emergency, though I'm slightly worried my territory information has vanished somewhere.",
      detail:
        'I just pull this list every week to keep an eye on upcoming account renewals. There is no rush today, I just want to be sure nothing has disappeared.',
      deadline: 'I have my regional catch-up on Thursday, so anytime before then would be lovely.',
    },
    medium: {
      summary:
        'A few of us regional managers need those columns for our monthly territory spreadsheets this week.',
      detail:
        'Four of us review renewals together on Wednesday, and without those columns we would have to check accounts one by one.',
      deadline: 'We really want our spreadsheets ready before Wednesday afternoon.',
    },
    high: {
      summary:
        'Our whole regional sales leadership group needs those exported spreadsheets ready for tomorrow morning.',
      detail:
        'Eleven managers are pulling their territory renewal sheets today ahead of the quarterly review, and we cannot prepare the pack without those columns.',
      deadline: 'Our quarterly account review starts tomorrow morning at nine.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I rang a couple of days ago about my Dynamics 365 export missing two columns, and I wanted to check what I should try next.',
      brief:
        'Philippa called earlier about missing columns in her Dynamics 365 Excel export and has not yet resolved it.',
    },
    escalated: {
      opening:
        'This is my second call about my exported Dynamics 365 customer list missing columns, and I am still not clear why it changed.',
      brief:
        'Philippa has called before about missing export columns. She remains polite but wants a clear explanation and owner.',
    },
    closure: {
      opening:
        'I am calling to confirm that my exported Excel list has all my usual columns back now, so we can wrap up the case.',
      brief:
        'Philippa expects to confirm her export works properly and understand how to avoid the issue before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Two days ago',
      summary:
        'Philippa reported that her customer list exported from Dynamics 365 to Excel was missing two custom columns. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-missing-fields',
      text: 'The exported Excel file has the customer names and phone numbers, just not my sales territory or renewal-month columns.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'There is no error message at all. The spreadsheet opens nicely, just with fewer columns than usual.',
      simple:
        'The Excel file has customer names and phone numbers. It does not have sales territory or renewal-month columns.',
    },
    {
      id: 'kf-retried-export',
      text: 'I exported the list twice and scrolled all the way across in Excel to make sure they were not hiding off to the right.',
      intents: ['already_tried'],
      simple: 'I exported the list twice and checked across the spreadsheet in Excel.',
    },
    {
      id: 'kf-browser-laptop',
      text: 'I open Dynamics 365 in my normal browser on my work laptop and click the export button at the top.',
      intents: ['environment'],
      simple: 'I use Dynamics 365 in my browser on my work laptop and click export at the top.',
    },
    {
      id: 'kf-outcome',
      text: 'I would like my usual columns back in the spreadsheet, and I would like to know in plain words that my customer details are safe.',
      intents: ['expected_outcome'],
      simple:
        'I want my usual columns back in Excel. I want to know in plain words that my customer details are safe.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-last-worked',
      intents: ['timing_onset'],
      text: 'It worked properly the last time I pulled my list — a week or so ago, I think.',
      confirmedText: 'Yes, last Tuesday morning the spreadsheet had every column I needed.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-columns-on-screen',
      intents: ['problem_description', 'reproducibility'],
      cues: [
        'on screen',
        'before you export',
        'see them on screen',
        'visible in dynamics',
        'currently showing',
        'table on screen',
      ],
      checking: 'Let me glance back at my Dynamics 365 window right now.',
      text: 'Oh — now that I actually look at the list on screen before exporting, those two columns are not showing there either.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-system-customisations',
      intents: ['environment', 'account_details'],
      cues: [
        'solution',
        'customisation',
        'customization',
        'schema',
        'field name',
        'security role',
        'admin centre',
      ],
      text: "I wouldn't know anything about how fields or roles are configured behind the scenes. Central operations sets that up.",
      whoKnows: 'our central operations team',
    },
    {
      id: 'uf-excel-template',
      intents: ['environment'],
      cues: ['dynamic worksheet', 'static worksheet', 'pivot', 'excel template', 'add-in'],
      text: 'I just click the plain export option at the top — I would not know which special template type it uses.',
      whoKnows: 'our central operations team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-trade-show',
      text: 'We have a regional hardware exhibition next month, so everyone is busy booking stands.',
    },
    {
      id: 'if-new-desk-monitor',
      text: 'They swapped my office chair yesterday, which feels much nicer, though it probably has nothing to do with my spreadsheet.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-switched-to-default-view',
      importance: 'critical',
      minDifficulty: 'starter',
      label: 'Switched from saved personal view to default system view',
      statement:
        'Now that I look at the heading above the list, it says Active Accounts — the default system view — instead of my saved personal view that I normally use.',
      partialStatement:
        'I did notice the title at the top of the customer list looked a bit shorter than usual today.',
      revealWhen:
        'Asks which view or list heading is currently selected at the top of the screen before she clicks export.',
      intents: ['environment', 'reproducibility', 'recent_changes'],
      partialIntents: ['problem_description'],
      cues: [
        'which view',
        'what view',
        'view',
        'personal view',
        'saved view',
        'default view',
        'active accounts',
        'dropdown',
        'heading',
        'top of the list',
        'selected',
        'switched',
      ],
      hint: 'Actually, the heading at the top of the list looks slightly different from the one I usually see.',
      statementTerse: 'The heading says Active Accounts instead of my saved personal view.',
      statementSimple:
        'The title at the top of the list says Active Accounts, the default view. It is not my saved personal view.',
      missedConsequence:
        'Without checking which view is selected on screen, the engineer treats it as a broken export feature or missing data rather than a switched view.',
      betterQuestion:
        'What is the name of the list or view selected at the top of your screen right before you click export?',
    },
    {
      id: 'hf-colleague-sees-columns',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Colleague still sees custom columns in shared view',
      statement:
        'My colleague across the corridor still sees both custom columns cleanly when he opens our shared regional list on his laptop.',
      byImpact: {
        medium: {
          statement:
            'A couple of us had the same puzzle today, though one colleague across the corridor still sees both columns in our shared regional list.',
          statementTerse: 'One colleague still sees both columns in the shared regional list.',
          statementSimple:
            'A few of us saw this today, though one colleague still sees both columns in our shared regional list.',
        },
        high: {
          statement:
            'Several managers saw the shorter list today, though one colleague still sees both columns cleanly in our shared regional list.',
          statementTerse: 'One colleague still sees both columns in the shared regional list.',
          statementSimple:
            'Several managers saw the shorter list today, though one colleague still sees both columns in our shared regional list.',
        },
      },
      revealWhen:
        'Asks whether anyone else on her team has the same trouble or still sees those columns.',
      intents: ['affected_scope'],
      cues: [
        'anyone else',
        'colleague',
        'team',
        'other people',
        'other managers',
        'only you',
        'just you',
        'who else',
        'shared view',
        'same for everyone',
      ],
      statementTerse: 'My colleague still sees both columns in our shared regional list.',
      statementSimple:
        'My colleague still sees both custom columns when he opens our shared regional list on his laptop.',
      missedConsequence:
        'The engineer misses proof that the fields still exist across the system, leaving Philippa worrying that central operations deleted them.',
      betterQuestion:
        'Has anyone else on your team checked whether they can still see those columns on their screen?',
    },
    {
      id: 'hf-records-data-intact',
      importance: 'important',
      minDifficulty: 'starter',
      knowledge: 'after-checking',
      checking: 'Let me click into one customer account and look.',
      label: 'Underlying customer record details are still safely stored',
      statement:
        'Oh, what a relief — when I open an individual customer record directly, both the territory and the renewal date are still sitting right there untouched.',
      revealWhen:
        'Asks her to open a single customer record directly or asks whether the underlying customer data is still present.',
      intents: ['reproducibility', 'affected_scope'],
      cues: [
        'open a record',
        'single customer',
        'individual customer',
        'click into',
        'inside the record',
        'data still there',
        'deleted',
        'lost',
        'underlying',
        'check a customer',
      ],
      statementTerse:
        'Opening a customer record directly shows all the details are still safely stored.',
      statementSimple:
        'When I open a customer record directly, the territory and renewal details are still there and untouched.',
      missedConsequence:
        'Philippa remains worried that customer information has been deleted because nobody guided her to check an individual record.',
      betterQuestion:
        'If you open one customer record directly, are the territory and renewal details still saved inside it?',
    },
    {
      id: 'hf-browser-bookmark-changed',
      importance: 'helpful',
      minDifficulty: 'standard',
      label: 'Opened through main menu instead of usual bookmark',
      statement:
        'I normally jump straight to my list using a saved bookmark in my browser, and today I clicked through the main menu instead because I had a fresh tab open.',
      revealWhen:
        'Asks whether she opened the list differently today or changed anything in her routine.',
      intents: ['recent_changes', 'reproducibility'],
      cues: [
        'anything different',
        'differently',
        'bookmark',
        'how did you open',
        'how do you normally',
        'routine',
        'changed',
        'menu',
        'today',
      ],
      statementTerse:
        'I normally use a browser bookmark, and today I went through the main menu instead.',
      statementSimple:
        'I usually open my list from a browser bookmark. Today I clicked through the main menu instead.',
      missedConsequence:
        'Nobody spots why she landed on the default view today, so she may run into the same confusion next week.',
      betterQuestion:
        'Did you open the customer list in your usual way today, or navigate there slightly differently?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-data-deleted',
      statement:
        'I was half worried someone in head office had accidentally wiped our custom account fields from the system.',
      truth:
        'Nothing has been wiped. In this story all customer data is still safely stored inside the records, and she simply exported from the default system view instead of her saved personal view.',
    },
  ],

  curveballs: [
    {
      id: 'cb-lost-by-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Oh... right. Um...',
      followUp:
        'Sorry, you lost me a little bit there. Could you walk me through that in simpler words?',
      expectedResponse:
        'Pause kindly, apologise for going too fast, and explain the single step in everyday words without technical terms.',
      minDifficulty: 'standard',
      effects: { patience: -2 },
    },
    {
      id: 'cb-previous-rushed-call',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Last time I rang support about a spreadsheet, the person talked so fast about system views and fields that I just felt silly asking again.',
      followUp: 'I do appreciate it when someone takes a minute to explain things plainly.',
      expectedResponse:
        'Acknowledge that kindly without defending anyone, reassure her that no question is silly, and keep every explanation in everyday words.',
      minDifficulty: 'standard',
      effects: { temperature: 3, trust: -4 },
    },
    {
      id: 'cb-guarantee-always-same',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'If I switch back to my saved list, can you guarantee it will never change on me again?',
      followUp: 'I just do not want another surprise next month.',
      expectedResponse:
        'Do not guarantee nothing will ever change. Explain plainly how she can check the list heading before exporting, offer to show her how to set a default or check her bookmark, and agree when she will hear back if she needs more help.',
      minDifficulty: 'standard',
      effects: { temperature: 3, patience: -3 },
    },
  ],
  allowedCurveballs: ['go-silent', 'previous-bad-experience', 'unsupported-guarantee', 'deadline'],

  expectedDiscoveryAreas: [
    'Which columns are missing and whether they appear on screen',
    'Which saved view or column filter is currently open',
    'Whether individual customer records still hold the data',
    'Whether colleagues see the same thing',
    'Whether she navigated to the list differently today',
  ],
  successCriteria: [
    'Welcomes Philippa warmly and asks one simple, plain-language question at a time.',
    'Checks what is showing on screen and uncovers that she landed on the default Active Accounts view rather than her saved personal view.',
    'Helps her verify that individual customer records still hold all territory and renewal details, relieving her worry.',
    'Avoids unexplained jargon and explains plainly that exports reflect whichever list view is currently open.',
    'Offers one simple check to try and agrees clearly what happens next and when she will hear back.',
    'Summarises the outcome in a few plain words before ending the call.',
  ],
  coachingFocus: ['clarity', 'scoping-discovery', 'opening-rapport'],
  careExpectations: {
    communicate: [
      'Uses everyday words instead of database jargon, asks one short question at a time and checks understanding gently.',
      'Summarises what was checked and what to look for next time in two plain sentences.',
    ],
    accountable: [
      'Takes ownership of helping her verify the fix and agrees clearly when she will hear back if anything still looks off.',
    ],
    resourceful: [
      'Checks what appears on screen before export, which list heading is open, whether colleagues see it and whether individual records hold the data.',
    ],
    empathetic: [
      'Reassures a non-technical caller warmly so she never feels embarrassed for missing a view selector.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using jargon such as "system view schema", "custom entity columns" or "static worksheet metadata" without plain explanations.',
    'Asking three or four rapid questions at once so a vague caller gets flustered.',
    'Jumping to blame Excel or central IT before checking what list is open on her screen.',
    'Making her feel foolish for clicking through the main menu instead of her bookmark.',
    'Ending the call without checking she feels confident and agreeing how to follow up if needed.',
  ],
  goodBehaviours: [
    'Greeting her warmly and pacing the call with one plain question at a time.',
    'Asking what heading appears above her customer list before she clicks export.',
    'Guiding her to open one customer record so she sees her data is untouched.',
    'Explaining in everyday words how the selected list controls which columns export to Excel.',
    'Agreeing a simple verification step and a clear follow-up time before summarising and closing.',
  ],
  expectedOutcome:
    'Philippa feels completely reassured that all her customer data is safely stored, understands in plain words that she had switched to the default Active Accounts view instead of her saved personal view, knows how to switch back and check before exporting, and knows when she will hear back if needed.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Philippa usually reaches her saved personal view via a browser bookmark, and today navigated through the main menu and landed on the default Active Accounts system view before clicking export. Her colleague still sees the custom columns in the shared view, and individual customer records still hold all the data safely. A strong call welcomes a calm, vague novice warmly, scopes one plain question at a time, reassures her that customer data is intact, explains views versus exports in everyday words, and agrees a simple check and follow-up.',
} satisfies ScenarioInput;

export default scenario;
