import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (follow-up). Everything here is fictional: people, organisation and case.
// SharePoint Online is a real product, so the scenario describes only what the customer sees and
// was told, never how search crawling works internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): direct links to the
// new HR policy pages and handbook files open normally for staff, and older intranet sites still
// appear in search results. While drafting the new policy library last month, someone switched the
// library to stay hidden from search so unfinished drafts would not show up, and nobody switched it
// back after launch. In the meantime Toby can pin a temporary banner with direct links on the home
// page.
//
// Toby is anxious and talkative, and he is calling back because nobody updated him after he logged
// the case two days ago. A strong call apologises cleanly for the silence, takes ownership, steers
// his stories kindly into clear facts, checks direct links and older sites, uncovers the drafting
// setting, agrees a temporary banner option and commits to a specific update time.

const scenario = {
  id: 'sharepoint-intranet-search-missing-content',
  version: 1,
  title: 'New HR policy pages and handbook files missing from search',
  shortTitle: 'Policy pages missing from search',
  listSummary:
    'A communications lead follows up because new HR policy pages do not appear in intranet search.',
  summary:
    'Toby Henderson leads internal communications at Contoso Manufacturing. In this Sev B core follow-up call, newly published HR policy pages and handbook files are missing from intranet search results, and he has heard nothing since logging the case. Practise follow-up ownership, gentle steering and focused discovery.',
  tags: ['search', 'intranet', 'follow-up', 'Sev B', 'standard'],
  estimatedMinutes: 12,

  product: { id: 'sharepoint-online', area: 'Search and indexing' },
  caseReference: 'SIM-510015',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'feature-not-working',
  impact: 'medium',
  startingTemperature: 'anxious',
  proficiency: 'intermediate',
  style: 'talkative',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Toby Henderson',
    speaker: 'male',
    role: 'Internal Communications Lead',
    organisation: 'Contoso Manufacturing',
    background:
      'Toby runs the company intranet and internal news updates at Contoso Manufacturing. He worked closely with HR to launch a refreshed employee handbook this week and feels personally embarrassed that staff cannot search for it. He knows SharePoint authoring tools well, though IT handles advanced site settings.',
    voice:
      'Friendly, anxious and talkative. Tells lively stories about the handbook launch and staff questions, then apologises for going off track. Warms quickly when someone apologises for the missed follow-up, owns the case and guides him gently with one clear question at a time.',
  },
  environment: {
    details: [
      'Contoso Manufacturing runs its company intranet on SharePoint Online for factory and office staff.',
      'HR and internal communications just published a new policy library holding updated pages and handbook documents.',
      'Most staff find policies by typing keywords into the top intranet search bar.',
      'Toby edits pages and news posts, while an IT SharePoint administrator handles library-level search settings.',
    ],
  },
  affectedUsers: {
    low: { count: 4, summary: 'Four HR coordinators testing search results for the new pages.' },
    medium: {
      count: 65,
      summary: 'Sixty-five line managers trying to search for the updated leave and safety rules.',
    },
    high: {
      count: 420,
      summary:
        'Over four hundred plant and office staff unable to search for the newly launched handbook.',
    },
  },
  customerObjective:
    'Get the newly published HR policy pages and handbook files showing up in intranet search and hear clearly what happened to his open case.',
  customerExpectation:
    'Someone who apologises cleanly for the missed update, takes charge as an owner, explains in plain words what could cause it, helps him keep staff informed in the meantime, and says when he will hear back.',
  desiredOutcome:
    'Toby knows who owns his case, understands in plain words what IT needs to check, has a practical way to guide staff in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Toby tried searching with exact page titles and shorter keywords from two different browsers.',
    'Toby asked a colleague in HR to try the same searches on a second laptop with the same blank result.',
  ],
  recentChanges: [
    'Toby published the refreshed HR policy hub at the start of this week after a month of preparation.',
  ],

  publicBrief: {
    issue:
      'Newly published HR policy pages and handbook files do not appear in intranet search results.',
    impact: {
      low: 'A few HR staff cannot find the new pages in search during checks.',
      medium: 'Line managers cannot search for the new handbook and keep messaging HR for help.',
      high: 'Hundreds of staff cannot search for the new handbook during a company-wide launch week.',
    },
    objective:
      'Acknowledge the missed update, take ownership, steer his answers into clear facts and set next steps.',
    knownContext:
      'Toby Henderson leads internal communications at Contoso Manufacturing. He is anxious, talkative and embarrassed that the new handbook is not searchable.',
    previousContact:
      'Toby logged a case two days ago about missing intranet search results. No engineer has contacted him with an update.',
    environment:
      'Company SharePoint Online intranet where staff search for HR policies and employee handbook documents.',
  },
  brief: {
    situation:
      'An internal communications lead is following up on an open case because newly published HR policy pages and handbook files are not showing up in intranet search. He is anxious and talkative, and has had no update for two days.',
    goal: 'Acknowledge the silence without excuses, take ownership, steer his stories into clear facts about what works and how the library was set up, and agree interim steps and an update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot inspect his SharePoint intranet in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Our newly published HR policy pages and handbook files are completely missing from intranet search results.',
  impactVariants: {
    low: {
      summary:
        'Only four of us in HR and comms have noticed during testing, though I want it sorted before we promote it wider.',
      detail:
        'Four of us in HR and communications have been testing keywords all morning and none of the new policy pages come back.',
      deadline: 'We would love to clear this up within a couple of days.',
    },
    medium: {
      summary:
        'Line managers keep pinging me because they search for the new handbook and find nothing.',
      detail:
        'About sixty-five line managers were told to use the new leave and safety handbook this week, and they keep messaging HR because search shows nothing.',
      deadline:
        'HR runs a manager briefing on Thursday afternoon, so I need a clear update before then.',
    },
    high: {
      summary:
        'Over four hundred staff are trying to search for the new handbook this launch week, and nobody can find it.',
      detail:
        'More than four hundred plant and office staff got our launch announcement yesterday, and now HR is flooded with messages because search turns up nothing.',
      deadline: 'The HR director asked me for a straight answer by the end of today.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        "I logged a case two days ago because our new HR policy pages aren't showing up in intranet search, and nobody has been back in touch.",
      brief:
        'Toby logged a case two days ago about new HR policy pages missing from intranet search, and no update has been sent.',
    },
    escalated: {
      opening:
        "This is my third time chasing our missing HR policy search results, and I still don't know who owns this case.",
      brief:
        'Toby has chased support multiple times about missing intranet search results and feels ignored. He wants clear ownership.',
    },
    closure: {
      opening:
        "I'm calling to confirm our new HR policy pages are showing up properly in search now before we wrap up the case.",
      brief:
        'Toby expects to confirm that intranet search finds the new HR pages and understand what was changed.',
    },
  },
  priorHistory: [
    {
      when: 'Two days ago',
      summary:
        'Toby opened a case reporting that newly published HR policy pages and handbook files were not appearing in intranet search.',
    },
    {
      when: 'Since then',
      summary:
        'An automatic confirmation arrived, but no engineer was assigned and no follow-up update was sent.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-search-blank',
      text: 'Whenever staff type the new handbook or policy titles into intranet search, none of the new pages or files show up.',
      intents: ['problem_description'],
      elaboration:
        'We even tried very specific phrases from the cover page, and search acts like the new library does not exist.',
      simple:
        'When staff search for the new handbook or policy titles, none of the new pages show up.',
    },
    {
      id: 'kf-tried-keywords',
      text: 'A colleague in HR and I both tested exact titles and shorter keywords in two browsers, and got the same empty results.',
      intents: ['already_tried'],
      simple:
        'My colleague and I tested exact titles and short words in two browsers. Nothing showed up.',
    },
    {
      id: 'kf-logged-two-days',
      text: 'I logged the ticket two days ago and got an automated receipt, then total silence ever since.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple:
        'I logged this case two days ago. Nobody contacted me after the first automatic message.',
    },
    {
      id: 'kf-it-admin-role',
      text: 'I write and publish intranet pages, while our SharePoint administrator in IT looks after the deeper library settings.',
      intents: ['account_details'],
      cues: ['who manages', 'admin', 'administrator', 'permissions', 'it team', 'who looks after'],
      simple:
        'I publish pages on the intranet. Our IT administrator manages deeper library settings.',
    },
    {
      id: 'kf-want-searchable',
      text: 'I need those new policies showing up in search, and I want someone owning this case who will actually call me back.',
      intents: ['expected_outcome'],
      simple:
        'I want the new policies to show in search, and I want one person to follow up with me.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-publish-timing',
      intents: ['timing_onset'],
      text: 'We pushed the new handbook live earlier this week, maybe three days ago now.',
      confirmedText:
        'Checking my launch notes, we published the final pages on Monday morning and sent the company email on Tuesday.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-published-status',
      intents: ['already_tried', 'reproducibility'],
      cues: ['published', 'still in draft', 'checked in', 'draft mode', 'live'],
      checking: 'Give me a second, I have the library open right in front of me.',
      text: 'Every single page and handbook file is checked in and published as a major version, not sitting in draft.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-crawl-logs',
      intents: ['error_message', 'environment'],
      cues: ['crawl log', 'index log', 'crawl schedule', 'search schema', 'managed property'],
      text: "I wouldn't have access to search crawl schedules or index logs. Our IT SharePoint admin would have to check that.",
      whoKnows: 'our SharePoint administrator in IT',
    },
    {
      id: 'uf-tenant-search-rules',
      intents: ['environment'],
      cues: ['result source', 'search vertical', 'query rule', 'tenant setting'],
      text: "I don't know how the company-wide search filters are built behind the scenes. IT set those up years ago.",
      whoKnows: 'our SharePoint administrator in IT',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-handbook-cover',
      text: 'We spent ages picking a friendly teal cover design for the handbook, and the factory team loved the photos.',
    },
    {
      id: 'if-canteen-survey',
      text: 'I am also juggling a canteen menu survey this week, so my inbox has been nonstop.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-direct-links-work',
      importance: 'critical',
      label: 'Direct links to the new pages open fine for everyone',
      statement:
        'If I send someone a direct link to the updated handbook or policy files, they open straight away with no access problem at all. It is only search that refuses to show them.',
      partialStatement: 'People can read the files once I send them straight there.',
      revealWhen:
        'Asks whether staff can open the new policy pages and files directly via a link or by browsing to the library.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['problem_description'],
      cues: [
        'direct link',
        'open directly',
        'browse to',
        'navigate to',
        'access the pages',
        'can staff open',
        'permissions',
        'open the files',
      ],
      hint: 'Staff do not seem blocked from reading the pages when I paste the link in chat.',
      minDifficulty: 'starter',
      statementTerse: 'Direct links to the pages open fine for staff. Only search misses them.',
      statementSimple:
        'Direct links to the new pages open normally for everyone. Only search does not show them.',
      missedConsequence:
        'Without confirming direct access works, the engineer may chase a permissions fault instead of search visibility.',
      betterQuestion:
        'Can staff open those new policy pages and files if they use a direct link or browse to the library?',
    },
    {
      id: 'hf-hidden-while-drafting',
      importance: 'critical',
      label: 'Policy library was kept hidden from indexing during drafting',
      statement:
        "Oh — now that you ask, while HR was drafting the new library last month, someone switched the library's search visibility off so unfinished wording would not leak early, and I don't think anyone ever switched it back after launch.",
      revealWhen:
        'Asks whether any visibility or search setting was changed when the new library was created or drafted.',
      intents: ['recent_changes', 'environment'],
      cues: [
        'change',
        'drafting',
        'draft',
        'hidden',
        'visibility',
        'appear in search',
        'search setting',
        'library setting',
        'when it was created',
        'before launch',
        'switched off',
      ],
      hint: 'HR was very careful during drafting last month that nobody could stumble across unfinished pages.',
      minDifficulty: 'starter',
      statementTerse:
        'Someone hid the new policy library from search while drafting it and never turned it back on.',
      statementSimple:
        'Someone set the new policy library to stay out of search while drafting it last month. Nobody switched it back after launch.',
      missedConsequence:
        'The exact library setting keeping the content out of search goes unnoticed, delaying a simple fix.',
      betterQuestion:
        'When the new library was set up for drafting, was anything switched off to keep it out of search results?',
    },
    {
      id: 'hf-older-sites-searchable',
      importance: 'important',
      label: 'Older intranet sites still appear in portal results',
      statement:
        "Older intranet sites and last year's announcements still come right up in search as normal. In fact, that's part of the embarrassment — staff search for holiday rules and get the outdated version instead.",
      revealWhen:
        'Asks whether search still works for other intranet sites and older content, or whether all search is broken.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'other sites',
        'older sites',
        'older pages',
        'other content',
        'anything else',
        'whole intranet',
        'all search',
        'still appear',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Older intranet sites still show up in search normally; only the new policy library is missing.',
      statementSimple:
        'Older intranet sites still appear in search normally. Only the new policy library is missing.',
      missedConsequence:
        'The engineer misses that search works across the rest of the intranet, failing to isolate the problem to the new library.',
      betterQuestion:
        'Do older sites and other intranet pages still show up normally when staff search?',
    },
    {
      id: 'hf-banner-workaround',
      importance: 'helpful',
      label: 'Toby can pin a temporary banner with direct links',
      statement:
        'I can easily pin a bright temporary banner with direct links to the new handbook right on the intranet home page while search catches up.',
      revealWhen:
        'Asks whether Toby has a way to help staff reach the new handbook easily in the meantime.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'banner',
        'home page',
        'direct link',
        'temporary',
        'meanwhile',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'I can pin a temporary banner with direct links on the intranet home page meanwhile.',
      statementSimple:
        'I can put a temporary banner with direct links on the home page while search catches up.',
      missedConsequence:
        'Staff keep landing on outdated search results while waiting instead of having a clear temporary route.',
      betterQuestion:
        'Could you put a temporary link or banner on the intranet home page so staff can reach the handbook meanwhile?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-search-broken-globally',
      statement:
        "I figured SharePoint's search engine must have stalled across our whole intranet this week.",
      truth:
        'Intranet search still returns older sites normally; the new library was hidden from search during drafting and likely never switched back on.',
    },
  ],

  curveballs: [
    {
      id: 'cb-bad-follow-up',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        "Honestly, the last time I raised a SharePoint ticket here, it sat silent for a week until someone closed it with a generic link. I'm worried this is going the same way.",
      followUp: 'How do I know this case will not just disappear into a queue again?',
      expectedResponse:
        'Acknowledge the earlier disappointment without making excuses, state clearly that you own this follow-up, and commit to a specific callback time.',
      minDifficulty: 'starter',
      effects: { temperature: 6, trust: -6 },
    },
    {
      id: 'cb-guarantee-indexing-time',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Once our IT admin flips that setting back on, can you promise the pages will appear in search before our manager briefing tomorrow morning?',
      followUp: 'I just want to tell HR it will definitely be searchable by nine o clock.',
      expectedResponse:
        'Be honest that you cannot promise an exact search refresh time, suggest the temporary home-page banner to protect the briefing, and agree when you will check back.',
      minDifficulty: 'standard',
      effects: { temperature: 4, patience: -4 },
    },
  ],
  allowedCurveballs: ['previous-bad-experience', 'unsupported-guarantee', 'deadline', 'go-silent'],

  expectedDiscoveryAreas: [
    'Whether staff can open the new policy URLs directly',
    'Whether search works on other company intranet areas',
    'How the library was configured during drafting',
    'Who can adjust library search settings',
    'How to help staff reach the handbook meanwhile',
  ],
  successCriteria: [
    'Apologises cleanly for the two-day silence without excuses and takes named ownership of the follow-up.',
    'Steers a talkative caller gently back to clear facts without interrupting rudely.',
    'Discovers that direct links work, older sites still appear in search and the new library was hidden during drafting.',
    'Agrees a practical interim option (home-page links) and what IT needs to verify without guaranteeing indexing speed.',
    'Commits to a specific next update time and recaps the plan clearly.',
  ],
  coachingFocus: ['ownership-next-steps', 'scoping-discovery', 'opening-rapport'],
  careExpectations: {
    communicate: [
      'Acknowledges Toby’s stories warmly while steering back with one clear question at a time, and summarises the plan.',
    ],
    accountable: [
      'Owns the missed follow-up without excuses, states what happens next and gives a firm callback time without guaranteeing indexing timing.',
    ],
    resourceful: [
      'Checks direct links, contrasts older sites with the new library, uncovers the drafting setting and explores a temporary home-page banner.',
    ],
    empathetic: [
      'Recognises how awkward it feels to launch a handbook that staff cannot search for, and validates his frustration over the silent ticket.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Ignoring the two-day silence on his open case or making excuses for the queue.',
    'Cutting Toby off sharply while he explains, or letting the call wander without scoping.',
    'Accepting that all intranet search is broken without checking older sites or direct links.',
    'Promising an exact hour when search results will refresh after settings change.',
  ],
  goodBehaviours: [
    'Apologising straight away for the missed follow-up and stating clear ownership.',
    'Asking whether direct links work and whether older sites still show in search.',
    'Asking how the new library was prepared during drafting before launch.',
    'Agreeing a temporary banner for staff and a specific time to check back.',
  ],
  expectedOutcome:
    'Toby feels heard and supported after the missed follow-up, understands that the new library may still be hidden from search from drafting, has a temporary home-page banner plan for staff, and knows who owns his case and when he will hear back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): direct links to the new HR pages work fine and older sites still appear in search, because someone hid the new policy library from search while drafting it last month and never switched it back after launch. Toby is anxious, talkative and following up after two days of silence. A strong call apologises cleanly for the silence, takes ownership, steers kindly, isolates the issue to the new library and drafting setting, suggests the temporary banner and commits to a firm callback time without guaranteeing search refresh timing.',
} satisfies ScenarioInput;

export default scenario;
