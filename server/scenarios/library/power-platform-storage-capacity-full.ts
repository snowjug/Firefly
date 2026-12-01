import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (follow-up). Everything here is fictional: people, organisation and case.
// Power Platform is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// audit logs and old automated flow history grew rapidly after a new warehouse sensor integration
// went live last month, pushing the production Power Platform environment over its storage capacity
// limit. Non-production test environments still hold unused space, though capacity is pooled across
// the tenant. Clearing old audit logs or adding a temporary capacity pack lifts the save block
// quickly while her team plans proper archiving; compliance requires written sign-off to purge
// audit records older than a quarter, whereas procurement can add temporary storage faster.
// Warehouse receiving teams are holding delivery photos on shared drives until attachments work.
//
// Valeria is frustrated and terse on a follow-up call. A strong call reads yesterday notes, matches
// her concise style without fluff, scopes what filled storage and which relief path fits her
// internal approvals, promises no instant capacity unlock, and agrees clear ownership and an update
// time.

const scenario = {
  id: 'power-platform-storage-capacity-full',
  version: 1,
  title: 'Production Power Platform environment reached storage capacity limit',
  shortTitle: 'Environment reached storage capacity',
  listSummary:
    'A business systems manager follows up after her production Power Platform environment hit its storage limit.',
  summary:
    'Valeria Rossi is a business systems manager at Relecloud Distribution following up on a Sev B issue. Her production Power Platform environment reached its storage capacity limit, stopping teams from creating records or adding attachments. She is frustrated and terse. Practise crisp follow-up scoping, rapid relief discovery, ownership and clear commitments.',
  tags: ['power platform', 'storage capacity', 'follow-up', 'sev-b', 'core', 'terse customer'],
  estimatedMinutes: 11,

  product: { id: 'power-platform', area: 'Environment capacity' },
  caseReference: 'SIM-510053',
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
  impact: 'high',
  startingTemperature: 'frustrated',
  proficiency: 'intermediate',
  style: 'terse',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Valeria Rossi',
    speaker: 'female',
    role: 'Business Systems Manager',
    organisation: 'Relecloud Distribution',
    background:
      'Valeria oversees the business applications used by warehouse receiving, customer operations and fulfilment teams at a distribution company. She prefers brisk, practical conversations and is frustrated that yesterday case produced only general tips while staff still cannot save records.',
    voice:
      'Terse, practical and brisk. Answers in one or two direct sentences without small talk. Pushes back when given generic checklists, and engages constructively as soon as an engineer asks sharp questions and offers a realistic plan.',
  },
  environment: {
    details: [
      'Relecloud Distribution runs shipment tracking and receiving apps in a production Power Platform environment.',
      'Separate test environments also exist inside the same company tenant.',
      'Warehouse receiving staff and customer service coordinators create shipment records and upload delivery photos daily.',
      'Valeria monitors environment usage in the admin centre and coordinates with procurement and compliance.',
    ],
  },
  affectedUsers: {
    low: { count: 6, summary: 'Six coordinators unable to upload large attachment files.' },
    medium: {
      count: 35,
      summary:
        'Thirty-five warehouse receiving staff and dispatch coordinators blocked from saving new entries.',
    },
    high: {
      count: 110,
      summary:
        'One hundred and ten receiving, operations and customer service staff across distribution hubs.',
    },
  },
  customerObjective:
    'Lift the storage block on her production Power Platform environment quickly so teams can create records and upload attachments again, with a clear plan to stop it refilling.',
  customerExpectation:
    'An owner who reads yesterday notes, explains in plain words which option lifts the block fastest, checks how teams cope in the meantime, and tells her when she will hear back.',
  desiredOutcome:
    'Valeria has a named owner, understands in plain words what drove the storage spike and which immediate relief option gets teams working in the meantime, and agrees a clear time for the next update.',
  previousTroubleshooting: [
    'Valeria opened the capacity summary page in the admin centre and confirmed production storage is over its entitlement.',
    'Valeria removed a small handful of unused draft files, which barely moved the total.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'A production Power Platform environment hit its storage capacity limit, blocking new records and attachments.',
    impact: {
      low: 'A small coordinator group cannot upload attachments, with limited delay.',
      medium: 'Warehouse receiving teams cannot save shipment entries or upload photos.',
      high: 'Production record creation and attachments are blocked across distribution operations.',
    },
    objective:
      'Match a terse caller concisely, scope what filled capacity, identify fast relief and agree next steps.',
    knownContext:
      'Valeria Rossi is a business systems manager at Relecloud Distribution. She is frustrated, concise and wants practical action.',
    previousContact:
      'Valeria logged a case yesterday after teams saw capacity warnings. She wants concrete action instead of general advice.',
    environment:
      'Distribution teams create shipment records and attach photos in a production Power Platform environment. You cannot see her admin centre.',
  },
  brief: {
    situation:
      'A business systems manager is following up because her production Power Platform environment hit its storage capacity limit, preventing teams from creating new records or adding attachments. She is frustrated and terse.',
    goal: 'Acknowledge yesterday contact concisely, ask crisp questions to uncover what drove storage growth and what relief fits her approvals, take ownership and set a firm update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her Power Platform admin centre in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Our production Power Platform environment has hit its storage capacity limit, and teams cannot create new records or attach files.',
  impactVariants: {
    low: {
      summary:
        'Only six coordinators are blocked from uploading attachments right now, though I want it resolved before record creation halts.',
      detail:
        'Six coordinators cannot attach delivery slips to orders. Core record views still open, so I want a clean fix before it widens.',
      deadline: 'We want storage cleared before the end of tomorrow.',
    },
    medium: {
      summary:
        'Warehouse receiving staff cannot log new shipment records or attach photos, and queues are building at the dock.',
      detail:
        'Thirty-five receiving and dispatch staff hit a storage block whenever they save new entries. Supervisors are already chasing me.',
      deadline: 'We need record saving restored before tomorrow morning deliveries.',
    },
    high: {
      summary:
        'Distribution teams across our hubs are blocked from creating new shipment records or adding attachments, and operations is stalling.',
      detail:
        'Over a hundred receiving, operations and customer service staff cannot save new records or attach proof-of-delivery photos. Backlogs are growing every hour.',
      deadline:
        'Afternoon inbound trucks arrive in a few hours, and receiving needs saving unlocked today.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling back about the storage capacity case I logged yesterday. Our production Power Platform environment is still blocked, and general clean-up tips did not move the needle.',
      brief:
        'Valeria logged a case yesterday after her production Power Platform environment hit its storage limit. She wants concrete relief steps.',
    },
    escalated: {
      opening:
        'This is my second follow-up on our production Power Platform storage block. Teams still cannot create records, and nobody has given me a realistic plan.',
      brief:
        'Valeria escalated after earlier advice failed to lift the storage block on her production environment. She wants an owner and concrete steps.',
    },
    closure: {
      opening:
        'I am calling to confirm our production environment has headroom again and teams are saving records cleanly before we close this case.',
      brief:
        'Valeria expects confirmation that storage headroom is restored and agreement on archiving follow-up before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Valeria reported that her production Power Platform environment hit its storage capacity limit, blocking new records and attachments. General file clean-up advice was given with little impact.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-saves-blocked',
      text: 'Users see a capacity limit error whenever they try to create new records or upload attachments in our production environment.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'Existing records still open to read, yet nobody can save anything new.',
      simple:
        'Users get a capacity limit error when creating records or adding attachments in production.',
    },
    {
      id: 'kf-admin-page-checked',
      text: 'I checked the capacity summary page in the admin centre and cleared a handful of old draft files already — barely made a dent.',
      intents: ['already_tried'],
      simple:
        'I checked the capacity summary page and deleted a few draft files. It barely helped.',
    },
    {
      id: 'kf-called-yesterday',
      text: 'I logged this yesterday when warnings turned into hard blocks, and I only got generic clean-up links back.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I logged this yesterday and only received generic clean-up advice.',
    },
    {
      id: 'kf-outcome',
      text: 'I need the save block lifted quickly, a clear explanation of what filled storage, and one person owning follow-up.',
      intents: ['expected_outcome'],
      simple:
        'I need the save block lifted quickly, clarity on what filled storage, and one named owner.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-warnings-started',
      intents: ['timing_onset'],
      text: 'Capacity warnings started popping up a couple of weeks ago, and the hard block hit yesterday morning.',
      confirmedText:
        'The first red threshold alert arrived twelve days ago, and hard save blocks began yesterday at eight.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-log-bucket-largest',
      intents: ['environment', 'error_message'],
      cues: [
        'breakdown',
        'database',
        'file',
        'log',
        'which category',
        'biggest',
        'top tables',
        'capacity report',
      ],
      checking: 'One moment, I have the capacity breakdown open right here.',
      text: 'Log storage is overwhelmingly the biggest slice — far larger than our normal business files or customer tables.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exact-addon-price',
      intents: ['account_details'],
      cues: ['price', 'pricing', 'cost', 'sku', 'invoice', 'licence fee'],
      text: 'I do not know the current list price for extra capacity packs. Procurement manages our Microsoft billing.',
      whoKnows: 'our procurement team',
    },
    {
      id: 'uf-sensor-payload-size',
      intents: ['environment'],
      cues: ['how often', 'polling interval', 'payload', 'sensor rate', 'telemetry format'],
      text: 'I do not know how frequently the warehouse sensors fire records per minute. The warehouse integration contractor configured that feed.',
      whoKnows: 'our warehouse integration contractor',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-hub-refit',
      text: 'We are also repainting loading bay markings this week, so everyone at the warehouse is already on edge.',
    },
    {
      id: 'if-erp-upgrade',
      text: 'Finance is upgrading their separate accounting tool next quarter, though it does not touch this environment.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-audit-logs-sensor-growth',
      importance: 'critical',
      minDifficulty: 'starter',
      label: 'Audit logs and flow history swelled from warehouse feed',
      statement:
        'Audit logs and old automated flow history swelled rapidly right after a new warehouse sensor integration went live last month.',
      partialStatement:
        'Storage stayed steady for over a year until something new started writing heavily last month.',
      revealWhen:
        'Asks what drove the sudden storage growth, which tables or logs grew fastest, or what went live recently.',
      intents: ['recent_changes', 'environment'],
      partialIntents: ['recent_changes'],
      cues: [
        'what grew',
        'what filled',
        'audit',
        'audit log',
        'flow history',
        'sensor',
        'warehouse',
        'last month',
        'change',
        'integration',
        'using space',
        'biggest',
      ],
      hint: 'Storage was flat for months until a new warehouse project launched last month.',
      statementTerse:
        'Audit logs and old flow history swelled rapidly after a new warehouse sensor integration launched last month.',
      statementSimple:
        'Audit logs and old automated flow history grew very fast after a new warehouse sensor integration went live last month.',
      missedConsequence:
        'Without identifying the sensor-driven audit and flow history growth, any storage relief will quickly fill right back up.',
      betterQuestion:
        'What changed or went live recently before storage climbed, and which logs or records grew fastest?',
    },
    {
      id: 'hf-clear-logs-or-add-capacity',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Clearing logs or temporary capacity lifts write block',
      statement:
        'Clearing old audit logs or adding a temporary capacity pack lifts the save block quickly while my team designs a proper archiving policy.',
      revealWhen:
        'Asks what options she has to free space quickly or lift the block temporarily while long-term archiving is planned.',
      intents: ['workaround', 'expected_outcome'],
      cues: [
        'clear logs',
        'delete logs',
        'clean up',
        'purge',
        'add capacity',
        'buy storage',
        'temporary capacity',
        'lift the block',
        'archiving',
        'workaround',
        'in the meantime',
        'meanwhile',
      ],
      statementTerse:
        'Clearing old audit logs or adding temporary capacity lifts the block while we plan archiving.',
      statementSimple:
        'Clearing old audit logs or adding temporary storage capacity will lift the save block quickly while we plan long-term archiving.',
      missedConsequence:
        'The call misses fast relief paths and gets stuck discussing long-term data redesign while staff stay blocked.',
      betterQuestion:
        'Are you able to clear older audit logs or add temporary capacity to lift the block while long-term archiving is planned?',
    },
    {
      id: 'hf-test-environments-unused',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Test environments still hold unused space in pooled tenant',
      statement:
        'Our non-production test environments still hold plenty of unused space, though because capacity is pooled across the tenant, production stays blocked until overall usage drops or total capacity rises.',
      revealWhen:
        'Asks whether other environments in the tenant are affected or hold unused space or copies.',
      intents: ['affected_scope', 'environment'],
      cues: [
        'other environments',
        'test environment',
        'sandbox',
        'non-production',
        'unused space',
        'pooled',
        'tenant',
        'everywhere',
        'only production',
      ],
      statementTerse: 'Test environments still have unused space, though tenant storage is pooled.',
      statementSimple:
        'Our test environments still have unused space, though capacity is pooled across the whole tenant.',
      missedConsequence:
        'The engineer fails to check whether stale test copies or pooled tenant entitlements can be trimmed or adjusted.',
      betterQuestion:
        'Do your other environments such as test or sandbox hold unused space or stale copies in the same tenant?',
    },
    {
      id: 'hf-compliance-signoff-logs',
      importance: 'important',
      minDifficulty: 'standard',
      availableAfterTurn: 2,
      label: 'Compliance sign-off delays logs; procurement faster',
      statement:
        'Compliance requires written sign-off before anyone purges audit records, whereas procurement can approve a short-term capacity pack much faster today.',
      revealWhen:
        'Asks about internal approval barriers, retention rules or which relief option her organisation can approve fastest.',
      intents: ['account_details', 'workaround'],
      cues: [
        'compliance',
        'retention',
        'sign-off',
        'approval',
        'who approves',
        'procurement',
        'faster',
        'policy',
        'allowed to delete',
      ],
      statementTerse:
        'Compliance sign-off slows audit purging; procurement can add temporary capacity much faster.',
      statementSimple:
        'Compliance needs written sign-off before we purge audit logs. Procurement can approve temporary storage much faster today.',
      missedConsequence:
        'The engineer pushes her to delete audit logs immediately, violating compliance expectations instead of matching the faster procurement path.',
      betterQuestion:
        'Do retention rules require sign-off before clearing audit logs, or can procurement approve temporary capacity faster?',
    },
    {
      id: 'hf-receiving-bay-backlog',
      importance: 'helpful',
      minDifficulty: 'challenge',
      label: 'Warehouse storing delivery photos on shared drives',
      statement:
        'Right now warehouse receiving teams are saving delivery photos onto shared network drives until attachments work again, which will create manual catch-up work later.',
      byImpact: {
        low: {
          statement:
            'Those six coordinators are holding attachment files in a shared folder until storage opens up.',
          statementTerse: 'Coordinators are holding attachments in a shared folder for now.',
          statementSimple:
            'Those six coordinators are saving attachments in a shared folder until storage opens up.',
        },
      },
      revealWhen:
        'Asks how warehouse or receiving staff are coping right now while attachments and new records are blocked.',
      intents: ['workaround', 'business_impact'],
      cues: [
        'how are teams working',
        'receiving',
        'photos',
        'shared drive',
        'backlog',
        'coping',
        'attachments',
        'warehouse doing',
      ],
      statementTerse:
        'Warehouse receiving is holding delivery photos on shared drives until attachments work again.',
      statementSimple:
        'Warehouse receiving teams are saving delivery photos on shared drives until they can attach them to records again.',
      missedConsequence:
        'The engineer misses the growing manual catch-up backlog at the warehouse docks.',
      betterQuestion:
        'How are your receiving teams handling delivery photos and shipment details while saving is blocked?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-user-photos-filled-it',
      statement:
        'I assumed warehouse staff uploading high-resolution delivery photos filled the whole environment.',
      truth:
        'In this story delivery photos are only a small share; the rapid jump came from audit logs and automated flow history after last month warehouse sensor integration.',
    },
  ],

  curveballs: [
    {
      id: 'cb-instant-unlock-guarantee',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'If procurement adds a capacity pack in the next hour, can you guarantee the save block lifts immediately within five minutes?',
      followUp: 'Give me a straight answer — can I tell the warehouse it opens in five minutes?',
      expectedResponse:
        'Do not promise an exact minute-by-minute refresh window. Explain plainly that capacity updates take a short period to reflect across the environment, commit to verifying status with her, and give an exact check-in time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -5 },
    },
    {
      id: 'cb-yesterday-generic-advice',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Yesterday support just sent me a generic article about deleting files, which wasted half a day. Are you actually looking at our real situation?',
      followUp: 'I do not want another generic checklist.',
      expectedResponse:
        'Acknowledge the wasted time briefly without excuses, reflect the specific log-growth and approval facts from today call, take ownership and state the exact next step and update time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, trust: -5 },
    },
    {
      id: 'cb-inbound-trucks-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9, whenImpactUnacknowledged: true },
      statement:
        'Inbound afternoon deliveries arrive shortly. Tell me plainly what lifts this block fastest and when you will check back.',
      followUp: 'Keep it brief — what is step one?',
      expectedResponse:
        'Acknowledge the inbound delivery pressure concisely, outline the fastest compliant relief path (temporary capacity via procurement alongside reviewing sensor audit logging) and confirm an exact callback time.',
      minDifficulty: 'challenge',
      effects: { temperature: 5, patience: -6 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'previous-bad-experience',
    'deadline',
    'ask-manager',
  ],

  expectedDiscoveryAreas: [
    'Which storage category grew and what launched recently',
    'Whether non-production environments have spare space',
    'Which relief option lifts the block fastest',
    'How warehouse teams are handling attachments meanwhile',
    'What long-term archiving or logging adjustments are needed',
  ],
  successCriteria: [
    'Acknowledges yesterday ticket concisely and matches a terse caller with sharp, direct questions.',
    'Uncovers that audit logs and old flow history swelled after last month warehouse sensor integration.',
    'Explores both fast relief options (clearing old logs or adding temporary capacity) and spots the compliance versus procurement approval difference.',
    'Checks non-production environments and confirms how warehouse teams are managing delivery photos in the meantime.',
    'Refuses to guarantee an instant unlock time while taking personal ownership and setting a firm update time.',
    'Summarises the short-term relief path and longer-term archiving plan crisply before closing.',
  ],
  coachingFocus: ['scoping-discovery', 'ownership-next-steps', 'clarity'],
  careExpectations: {
    communicate: [
      'Stays crisp and practical with a terse manager, avoiding generic checklists and summarising options in two clean points.',
    ],
    accountable: [
      'Acknowledges yesterday generic reply without defending it, takes personal ownership and refuses to promise a five-minute unlock.',
      'Commits to a clear check-in time aligned with procurement and inbound deliveries.',
    ],
    resourceful: [
      'Looks past delivery photos to uncover sensor-driven audit log and flow history growth, checking pooled tenant space and internal approval speeds.',
    ],
    empathetic: [
      'Recognises the frustration of a blocked production environment and growing warehouse catch-up without long, empty apologies.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Repeating generic tips about deleting user files or photos when Valeria already showed those barely moved usage.',
    'Telling her to purge audit logs immediately without asking about compliance or retention sign-off.',
    'Promising that adding a capacity pack will unlock saving within five minutes.',
    'Giving long rambling explanations to a terse manager who wants concise, actionable steps.',
    'Leaving the call without pairing immediate relief with a plan to curb sensor log growth.',
  ],
  goodBehaviours: [
    'Acknowledging yesterday call briefly and asking crisp questions about what grew fastest and what launched recently.',
    'Uncovering the warehouse sensor audit log and flow history growth plus unused test environment space.',
    'Comparing clearing old logs against adding temporary capacity in light of compliance and procurement approvals.',
    'Checking how warehouse receiving is coping meanwhile and declining unverified unlock guarantees.',
    'Taking ownership, agreeing a clear check-in time and summarising both immediate relief and archiving next steps.',
  ],
  expectedOutcome:
    'Valeria has a named engineer owning the case, clarity that audit logs and flow history from last month warehouse sensor integration drove the spike, a compliant fast-relief path via temporary capacity while archiving and log retention are planned, awareness of warehouse photo catch-up, and an exact update time.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): audit logs and old automated flow history grew rapidly after a new warehouse sensor integration went live last month. Test environments hold unused space in the pooled tenant. Clearing old audit logs requires compliance sign-off, whereas procurement can add a temporary capacity pack faster to lift the block while archiving is planned. Warehouse teams are staging delivery photos on shared drives. A strong call stays concise with a terse frustrated manager, uncovers the sensor log growth and approval constraints, avoids promising an instant unlock, and agrees clear ownership and a firm callback time.',
} satisfies ScenarioInput;

export default scenario;
