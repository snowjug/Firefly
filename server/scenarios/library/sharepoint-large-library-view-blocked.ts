import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (first contact). Everything here is fictional: people, organisation and case.
// SharePoint Online is a real product, so the scenario describes only what the customer sees and
// was told, never how list thresholds are enforced internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): over the weekend an
// archive team migrated years of scanned batch sheets straight into one flat folder at the top of
// the quality-records library, pushing it past the standard list view display limit. Smaller
// libraries on the same site open fine, and searching for an individual document by name still
// finds and opens it as an interim workaround while folders or filtered views are organised.
//
// Sonia is frustrated, intermediate and terse. She gives short direct answers and dislikes long
// explanations. A strong call keeps questions crisp, uncovers the weekend bulk migration and the
// view-limit message, identifies the search workaround for urgent batch checks, avoids promising an
// instant fix and agrees concrete next steps and a callback time.

const scenario = {
  id: 'sharepoint-large-library-view-blocked',
  version: 1,
  title: 'Quality records document library refuses to load default view',
  shortTitle: 'Document library refuses to load',
  listSummary:
    'A quality records manager says her main SharePoint library refuses to load its default list view.',
  summary:
    'Sonia Patel manages quality records at Litware Pharmaceuticals. In this Sev B core call, her main SharePoint document library refuses to load its default list view after a recent bulk file import. She is frustrated and terse. Practise crisp questions, identifying what changed and agreeing an interim workaround.',
  tags: ['document library', 'list view', 'terse customer', 'Sev B', 'standard'],
  estimatedMinutes: 11,

  product: { id: 'sharepoint-online', area: 'Document libraries' },
  caseReference: 'SIM-510016',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'slow-performance',
  impact: 'medium',
  startingTemperature: 'frustrated',
  proficiency: 'intermediate',
  style: 'terse',
  callStage: 'first-contact',
  difficulty: 'standard',

  persona: {
    name: 'Sonia Patel',
    speaker: 'female',
    role: 'Quality Records Manager',
    organisation: 'Litware Pharmaceuticals',
    background:
      'Sonia manages batch documentation and quality records at Litware Pharmaceuticals. She works under strict audit standards and expects efficient, practical answers. She uses SharePoint libraries every day, knows her own document structure well, and leaves site administration to IT.',
    voice:
      'Terse, brisk and frustrated. Answers in short sentences without volunteering extra background unless asked. Dislikes waffle or repeated questions, and softens once the engineer asks sharp questions, gives plain practical options and states a clear time to follow up.',
  },
  environment: {
    details: [
      'Litware Pharmaceuticals keeps quality batch records in a central SharePoint Online document library.',
      'Quality reviewers open records through the default library page in a web browser on company laptops.',
      'The quality site also holds several smaller libraries for templates and procedures.',
      'A corporate IT team handles SharePoint structure changes and library views.',
    ],
  },
  affectedUsers: {
    low: { count: 2, summary: 'Sonia and one quality reviewer checking batch records today.' },
    medium: {
      count: 14,
      summary: 'Fourteen quality reviewers checking release documentation on the main site.',
    },
    high: {
      count: 45,
      summary: 'Forty-five quality and production staff waiting on batch sign-off sheets.',
    },
  },
  customerObjective:
    'Get the quality-records library loading normally again and have a reliable way for reviewers to reach today’s batch sheets.',
  customerExpectation:
    'An owner who takes charge quickly, explains in plain words why the view stopped loading, offers a way to reach files in the meantime, and says when she will hear back.',
  desiredOutcome:
    'Sonia knows who owns the case, understands in plain words why the view is blocked, has a practical way for reviewers to reach records in the meantime, and knows when she will hear back.',
  previousTroubleshooting: [
    'Sonia cleared her browser cache and tried a second web browser with the same result.',
    'Sonia asked two colleagues to open the library from their laptops, and they saw the same error.',
  ],
  recentChanges: [
    'Sonia noticed the library opened smoothly on Friday afternoon before everyone left for the weekend.',
  ],

  publicBrief: {
    issue:
      'The main quality-records document library refuses to load its default list view after an import.',
    impact: {
      low: 'Two reviewers cannot open the default library view, with no urgent release today.',
      medium:
        'Fourteen quality reviewers cannot browse the main library and batch checks are slowing down.',
      high: 'Forty-five quality and production staff cannot browse batch records ahead of dispatch.',
    },
    objective:
      'Keep questions crisp, uncover what changed in the library, find a workaround and set next steps.',
    knownContext:
      'Sonia Patel manages quality records at Litware Pharmaceuticals. She is frustrated, terse and wants practical answers quickly.',
    environment:
      'SharePoint Online quality-records document library accessed through web browsers by quality staff.',
  },
  brief: {
    situation:
      'A quality records manager is calling because her main SharePoint document library refuses to load its default list view after a bulk file import. She is frustrated and terse.',
    goal: 'Ask concise, targeted questions to learn how the files were added, what still works, and what interim option keeps reviewers moving, then agree clear next steps and an update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer answers briefly and will not volunteer everything.',
      'You cannot see her SharePoint library in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Our main quality-records document library in SharePoint refuses to load its default list view.',
  impactVariants: {
    low: {
      summary:
        'Two of us are checking routine records today. It is annoying, though nothing ships today.',
      detail:
        'Just me and one reviewer need the library today. No batches ship until later in the week, so we have a little breathing room.',
      deadline: 'We would like it sorted by tomorrow afternoon.',
    },
    medium: {
      summary:
        'Fourteen quality reviewers are stuck staring at a blocked library page, and checks are backing up.',
      detail:
        'Fourteen reviewers check batch sheets in that library every day. Right now nobody can browse the list, and sign-offs are slowing down.',
      deadline: 'We have a batch review checkpoint at four this afternoon.',
    },
    high: {
      summary:
        'Forty-five quality and production staff cannot browse batch sheets ahead of today’s dispatch.',
      detail:
        'Forty-five staff across quality and production rely on that library to verify release records. Shipments pause if reviewers cannot check batch sheets.',
      deadline: 'Warehouse dispatch cut-off is in three hours.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a case yesterday because our quality-records library will not load its default view, and I have had no update.',
      brief:
        'Sonia logged a case yesterday about her main SharePoint library refusing to load its default view and has had no callback.',
    },
    escalated: {
      opening:
        'This is my second call about our blocked quality-records library, and my reviewers still have no clear plan or owner.',
      brief:
        'Sonia has contacted support before about the blocked SharePoint library view and expects clear ownership and action.',
    },
    closure: {
      opening:
        'I am calling to confirm our quality-records library loads cleanly again before we close the case.',
      brief:
        'Sonia expects to verify the library view loads reliably and review how to avoid hitting the block again.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Sonia reported that the main quality-records SharePoint library refused to load its default list view. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-view-refuses',
      text: 'Opening the quality-records library shows a notice saying the view cannot be displayed because there are too many items.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'The page simply stops loading the file list and shows that warning instead.',
      simple:
        'When we open the library, it says the view cannot be shown because there are too many items.',
    },
    {
      id: 'kf-same-for-colleagues',
      text: 'Two colleagues tried from their own laptops, and I cleared my browser cache and tried another browser. Same result.',
      intents: ['already_tried'],
      simple: 'Colleagues tried on their laptops and I tried another browser. Same warning.',
    },
    {
      id: 'kf-it-runs-views',
      text: 'Our corporate IT team manages SharePoint library views and structural changes. I manage the quality records themselves.',
      intents: ['account_details'],
      cues: ['who manages', 'admin', 'it team', 'views', 'permissions', 'structure'],
      simple: 'Corporate IT manages library settings and views. I manage the records.',
    },
    {
      id: 'kf-want-fix-and-access',
      text: 'I need the library usable again and a quick way for reviewers to pull today’s records right now.',
      intents: ['expected_outcome'],
      simple: 'I want the library working again and a way to reach today’s records now.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-broke',
      intents: ['timing_onset'],
      text: 'First saw it Monday morning. Friday afternoon it was fine.',
      confirmedText:
        'Our first reviewer logged in at eight on Monday morning and hit the warning immediately.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-other-libraries-fine',
      intents: ['affected_scope', 'environment'],
      cues: ['other libraries', 'other sites', 'same site', 'templates', 'rest of sharepoint'],
      checking: 'One second, let me click our procedures library.',
      text: 'The smaller libraries on the same quality site open instantly. Only the main batch-records library is blocked.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exact-item-count',
      intents: ['environment', 'reproducibility'],
      cues: ['exact count', 'how many files', 'exact number', 'total items'],
      text: 'I cannot see the exact item count because the library view will not load. The archive team or IT would know.',
      whoKnows: 'our archive team or SharePoint administrator',
    },
    {
      id: 'uf-indexed-columns',
      intents: ['environment'],
      cues: ['indexed column', 'column index', 'metadata index', 'library settings'],
      text: 'I do not know which columns are indexed in the library settings. IT configured that.',
      whoKnows: 'our SharePoint administrator in IT',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-lab-audit',
      text: 'We have a routine cleanliness inspection in the packaging wing next week too.',
    },
    {
      id: 'if-parking',
      text: 'The contractor vans have been blocking the main car park all morning.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-weekend-flat-migration',
      importance: 'critical',
      label: 'Archive team moved batch scans into one flat folder',
      statement:
        'Over the weekend our archive team migrated years of scanned batch sheets straight into one flat folder at the top level of that library instead of separating them by year.',
      partialStatement: 'The archive team moved old files into the library over the weekend.',
      revealWhen:
        'Asks how the bulk file import was done, what was uploaded or where the imported files were placed.',
      intents: ['recent_changes'],
      partialIntents: ['timing_onset'],
      cues: [
        'import',
        'imported',
        'migrated',
        'upload',
        'uploaded',
        'weekend',
        'what changed',
        'folders',
        'flat',
        'archive',
        'added',
      ],
      hint: 'An archive project dropped a lot of historical records into the library over the weekend.',
      minDifficulty: 'starter',
      statementTerse:
        'The archive team dumped years of scanned batch sheets into one flat folder over the weekend.',
      statementSimple:
        'Over the weekend our archive team moved years of scanned files into one single folder instead of yearly folders.',
      missedConsequence:
        'Without knowing the historical files landed in one flat folder, the engineer cannot advise organising them or setting up filtered views.',
      betterQuestion:
        'What was added during the import, and were all the files placed together in one folder?',
    },
    {
      id: 'hf-past-standard-limit',
      importance: 'critical',
      label: 'Single folder exceeded the standard list view threshold',
      statement:
        'Adding all those historical scans pushed that single folder far beyond the standard view display limit for a default all-documents view.',
      revealWhen:
        'Asks whether the folder now holds thousands of files or pushed past the standard display threshold.',
      intents: ['reproducibility', 'environment'],
      cues: [
        'limit',
        'threshold',
        'how big',
        'size of the import',
        'thousands',
        'too many',
        'volume',
        'default view',
      ],
      hint: 'It was years of scanned paperwork all sitting together in one list.',
      minDifficulty: 'starter',
      statementTerse: 'That flat upload pushed the folder past the standard list view limit.',
      statementSimple:
        'Putting all those old scans together pushed that one folder past the standard display limit.',
      missedConsequence:
        'The cause behind the blocked default view stays vague, making it harder to explain why nothing is lost.',
      betterQuestion:
        'Roughly how much material was added to that single folder compared with what was there before?',
    },
    {
      id: 'hf-search-workaround',
      importance: 'important',
      label: 'Lookup by document title still locates individual files',
      knowledge: 'after-checking',
      checking: 'Hold on, let me test typing a batch name into the top search box.',
      statement:
        'Actually, typing a specific batch number or document name into the search box still finds the individual file and lets me open it straight away.',
      revealWhen:
        'Asks whether searching directly for a document by name works, or whether reviewers have any way to open individual files meanwhile.',
      intents: ['workaround', 'reproducibility'],
      cues: [
        'search',
        'find by name',
        'workaround',
        'work around',
        'in the meantime',
        'individual file',
        'specific document',
        'open a file',
        'meanwhile',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Searching for an individual batch name still pulls up the file so we can open it.',
      statementSimple:
        'Typing a document name into the search box still finds the file and opens it right away.',
      missedConsequence:
        'Reviewers remain blocked from urgent batch checks even though search can open individual files immediately.',
      betterQuestion:
        'If you search for a specific batch document by name in the search box, does it still open?',
    },
    {
      id: 'hf-only-need-current-quarter',
      importance: 'helpful',
      label: 'Reviewers mostly need only current-quarter records',
      statement:
        'Day to day, my reviewers rarely touch old archive scans — ninety percent of their checks are just the current quarter’s batches.',
      revealWhen:
        'Asks which records reviewers actually need to see day to day, to plan smaller views or folders.',
      intents: ['business_impact', 'environment'],
      cues: [
        'which files',
        'day to day',
        'current',
        'recent',
        'archive',
        'filtered view',
        'need to see',
        'how do reviewers',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Reviewers mostly only need current-quarter batches; old scans are rarely opened.',
      statementSimple:
        'Most days my team only needs the current quarter’s records. Old archive scans are rarely opened.',
      missedConsequence:
        'The team misses a clean long-term plan to separate old archive files or show a smaller current-quarter view by default.',
      betterQuestion:
        'Do reviewers need to see all the older archive scans every day, or mostly just recent batches?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-files-corrupted',
      statement:
        'I was worried the bulk import corrupted the library and wiped our active batch records.',
      truth:
        'Nothing indicates corrupted or lost files. The default view hit its display limit from a flat weekend upload, and individual files remain intact and findable through search.',
    },
  ],

  curveballs: [
    {
      id: 'cb-checkpoint-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'We have a batch release checkpoint this afternoon. If reviewers cannot check those sheets, we miss our slot. What can we actually do right now?',
      followUp: 'Give me something practical for my team before four o clock.',
      expectedResponse:
        'Acknowledge the checkpoint pressure briskly, highlight the search workaround to open individual batch sheets right away, and agree a clear next step with IT for reorganising folders or views.',
      minDifficulty: 'starter',
      effects: { temperature: 6, patience: -5 },
    },
    {
      id: 'cb-demand-increase-limit',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Can you just raise the view limit on your side right now so the page loads in ten minutes?',
      followUp: 'Yes or no — can you raise the limit for us today?',
      expectedResponse:
        'Be straight and concise: do not promise a platform limit change you cannot make, explain plainly that organising folders or smaller views with IT is the reliable path, and agree a follow-up time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, trust: -4 },
    },
  ],
  allowedCurveballs: ['deadline', 'unsupported-guarantee', 'ask-manager', 'challenge-credibility'],

  expectedDiscoveryAreas: [
    'What the library screen says',
    'How the weekend import placed the files',
    'Whether smaller libraries still load',
    'Whether searching by name opens individual files',
    'Which records reviewers need day to day',
  ],
  successCriteria: [
    'Keeps questions brief and direct to suit a terse, frustrated caller.',
    'Discovers the flat weekend archive upload pushed the library past its default view limit and reassures Sonia that files are not lost.',
    'Identifies searching by document name as an immediate workaround for urgent batch checks.',
    'Does not promise to raise platform limits; outlines organising folders or smaller views with IT.',
    'Takes ownership, states a specific follow-up time and gives a short recap.',
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Uses concise, direct phrasing suited to a terse customer, avoiding waffle and summarising actions cleanly.',
    ],
    accountable: [
      'Takes clear ownership, stays honest about what cannot be changed on the spot, and commits to a specific update time.',
    ],
    resourceful: [
      'Uncovers the weekend flat import, confirms neighbouring libraries work, and tests direct search as an immediate workaround.',
    ],
    empathetic: [
      'Recognises the audit and batch-checkpoint pressure without over-apologising, and reassures her calmly that files appear intact.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Giving long, rambling explanations to a terse manager who wants crisp answers.',
    'Promising that Microsoft support can simply raise the list view limit in a few minutes.',
    'Failing to check whether individual files can still be opened by search right now.',
    'Blaming her archive team for uploading files into one folder.',
  ],
  goodBehaviours: [
    'Asking brief, targeted questions about the error wording and how the weekend import was organised.',
    'Testing whether searching by document name opens urgent batch records immediately.',
    'Reassuring her calmly that the view block does not mean files were deleted.',
    'Agreeing clear steps with IT for folders or filtered views and a firm callback time.',
  ],
  expectedOutcome:
    'Sonia knows her batch files are intact, can use direct search as an immediate workaround for today’s checkpoint, understands what IT needs to adjust for folders or smaller views, and has a named owner and update time.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): an archive team imported years of scanned batch sheets into one flat folder over the weekend, pushing the default view past its display limit. Smaller libraries open normally, and searching by batch name still opens individual documents immediately. Sonia is frustrated and terse. A strong call keeps questions crisp, uncovers the flat upload, identifies the search workaround, avoids promising to raise limits and agrees concrete next steps and a callback time.',
} satisfies ScenarioInput;

export default scenario;
