import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (first contact). Everything here is fictional: people, organisation and case.
// Azure is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): a new
// warehouse analytics report was scheduled to run every few minutes starting this morning against
// the live order-processing Azure SQL database instead of the read-only copy. Overnight batches
// finished normally, and the slowdown spiked once daytime trading overlapped with that new job.
// Pausing the reporting job or stepping up compute temporarily can ease trading pressure before
// deep query tuning. A separate business intelligence team owns the reporting schedule, so Ewan
// wants solid evidence before asking them to pause it.
//
// Ewan is frustrated, expert and demanding. A strong call stays composed without defending the
// platform, scopes timing and workload changes cleanly, separates immediate trading relief from
// longer query tuning, promises no instant fix, and agrees clear ownership and update times.

const scenario = {
  id: 'azure-sql-high-cpu-timeouts',
  version: 1,
  title: 'Order-processing Azure SQL database maxed out and timing out',
  shortTitle: 'Order database maxed out',
  listSummary:
    'A platform head reports the order-processing Azure SQL database is maxed out and timing out during trading.',
  summary:
    'Ewan MacLeod heads platform engineering at Wide World Logistics and is reporting a Sev B incident. His order-processing Azure SQL database is maxed out and timing out during peak daytime trading. He is frustrated, technical and demanding. Practise composed executive communication, sharp workload discovery, interim relief planning and clear ownership.',
  tags: ['azure', 'sql database', 'performance', 'sev-b', 'advanced', 'demanding customer'],
  estimatedMinutes: 14,

  product: { id: 'azure', area: 'Azure SQL Database' },
  caseReference: 'SIM-510047',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'slow-performance',
  impact: 'high',
  startingTemperature: 'frustrated',
  proficiency: 'expert',
  style: 'demanding',
  callStage: 'first-contact',
  difficulty: 'challenge',

  persona: {
    name: 'Ewan MacLeod',
    speaker: 'male',
    role: 'Head of Platform Engineering',
    organisation: 'Wide World Logistics',
    background:
      'Ewan leads cloud engineering and database reliability for a busy freight and fulfilment operator. He knows Azure performance metrics well, dislikes scripted checklists, and is answering constant messages from commercial operations while orders time out.',
    voice:
      'Direct, technical and demanding. Interrupts generic advice, pushes for concrete actions and timings, and tests whether the engineer actually understands production pressure. Softens slightly when someone takes clear ownership, asks sharp diagnostic questions and avoids hand-waving.',
  },
  environment: {
    details: [
      'Wide World Logistics runs its live order-processing platform against an Azure SQL database.',
      'A separate read-only database copy exists for reporting and analytical dashboards.',
      'Order-entry staff, warehouse scanners and customer portals all write into the live database during daytime trading.',
      'Ewan has a platform engineering team on hand, while a separate business intelligence team builds operational reports.',
    ],
  },
  affectedUsers: {
    low: { count: 12, summary: 'Twelve back-office order clerks seeing slow screen saves.' },
    medium: {
      count: 65,
      summary:
        'Sixty-five order clerks and warehouse coordinators experiencing intermittent timeouts.',
    },
    high: {
      count: 240,
      summary:
        'Two hundred and forty trading staff, warehouse teams and automated portal checkouts.',
    },
  },
  customerObjective:
    'Stabilise order-processing performance during peak trading right away, identify what is saturating the database, and have one named engineer own the investigation.',
  customerExpectation:
    'An engineer who takes charge straight away, skips basic checklists, helps him find a way to keep trading moving in the meantime, explains clearly what evidence to collect, and commits to when he will hear back.',
  desiredOutcome:
    'Ewan has a named owner, understands in plain words what is driving the spike and what immediate relief options can protect trading in the meantime, and agrees a specific update time before deeper query tuning begins.',
  previousTroubleshooting: [
    'Ewan checked the Azure service health dashboard and confirmed no regional outage was posted.',
    'Ewan checked the web front-end tier and saw normal latency and low load there.',
  ],
  recentChanges: ['Ewan confirmed no order-application code release went out this week.'],

  publicBrief: {
    issue:
      'The order-processing Azure SQL database is maxed out and timing out during peak daytime trading.',
    impact: {
      low: 'Back-office order saves feel sluggish, with no missed shipments yet.',
      medium:
        'Order clerks and warehouse teams face intermittent timeouts as daytime queues build.',
      high: 'Live order-processing is timing out across peak trading, putting carrier bookings at risk.',
    },
    objective:
      'Take ownership, scope workload changes cleanly, explore immediate relief options and set update times.',
    knownContext:
      'Ewan MacLeod heads platform engineering at Wide World Logistics. He is technical, demanding and expects sharp questions rather than checklists.',
    environment:
      'Live order-processing runs on an Azure SQL database serving trading staff, warehouse scanners and portals. You cannot see his telemetry.',
  },
  brief: {
    situation:
      'The head of platform engineering at a logistics firm is calling because his order-processing Azure SQL database is maxed out and timing out during peak trading. He is frustrated, technical and demanding.',
    goal: 'Take clear ownership early, ask focused questions about timing, workload changes and relief options, avoid blaming or guessing, and agree specific next steps and update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his Azure portal or database metrics in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Our order-processing Azure SQL database is pinned at full processor load and timing out right in the middle of peak trading.',
  impactVariants: {
    low: {
      summary:
        'Right now it is mostly slowing down back-office order clerks, though I want it caught before peak afternoon volume hits.',
      detail:
        'A dozen clerks are seeing saves hang for several seconds. Nobody has missed a shipment yet, but I will not leave a maxed-out database sitting there.',
      deadline: 'I want a clear handle on this before our afternoon volume ramps up.',
    },
    medium: {
      summary:
        'Order clerks and warehouse teams are hitting repeated timeouts, and backlogs are starting to build.',
      detail:
        'Around sixty-five staff across order entry and dispatch are retrying submissions. Every timeout slows pallet labels down.',
      deadline: 'We need trading stabilised before the afternoon carrier collections.',
    },
    high: {
      summary:
        'Live trading is timing out across order entry, warehouse scanners and customer checkouts, and commercial directors are breathing down my neck.',
      detail:
        'More than two hundred staff plus our customer order portal are hitting timeouts. Every minute of this leaves orders stranded ahead of carrier cut-off.',
      deadline:
        'Carrier booking cut-off hits mid-afternoon, and we cannot let live orders stall until then.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am following up on the high-load case we opened earlier for our order-processing SQL database. Timeouts are still hitting trading and I have no concrete plan yet.',
      brief:
        'Ewan opened a case earlier about his maxed-out order-processing Azure SQL database. Timeouts continue and he expects concrete progress.',
    },
    escalated: {
      opening:
        'This is my second call about our order-processing Azure SQL database timing out during peak trading, and nobody has taken real ownership yet.',
      brief:
        'Earlier contact has not stabilised the database. Ewan is frustrated and demands a named owner and concrete action.',
    },
    closure: {
      opening:
        'I am calling to confirm that database processor load has stayed steady through trading and to agree the follow-up tuning items before closing.',
      brief:
        'Ewan expects confirmation that live trading is stable and agreement on follow-up tuning actions before the case is closed.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Ewan reported that the live order-processing Azure SQL database was maxed out and timing out during daytime trading. No owner or mitigation plan was agreed.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-cpu-pinned',
      text: 'Database processor utilisation is pinned flat near the ceiling, and order submissions are throwing timeout errors back to users.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'The web tier is barely ticking over. All the waiting is clearly inside the database.',
      simple: 'Database processor use is maxed out. Order submissions are timing out for users.',
    },
    {
      id: 'kf-app-unchanged',
      text: 'We checked our release log already. No order-application code went live this week, and our web servers are healthy.',
      intents: ['already_tried', 'recent_changes'],
      simple: 'No order-application code changed this week. Our web servers are healthy.',
    },
    {
      id: 'kf-read-copy-exists',
      text: 'We run a live primary database for order writes and maintain a separate read-only copy for heavier dashboards.',
      intents: ['environment'],
      cues: [
        'architecture',
        'setup',
        'environment',
        'read',
        'replica',
        'copy',
        'how is it set up',
        'database',
      ],
      simple: 'We have a live database for orders and a separate read-only copy for dashboards.',
    },
    {
      id: 'kf-outcome',
      text: 'I need trading stabilised first, clear proof of what is hammering the database, and one named engineer owning this with me.',
      intents: ['expected_outcome'],
      simple:
        'I need trading stable first, clear proof of what caused the spike, and one named owner.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-spike-start',
      intents: ['timing_onset'],
      text: 'The alerts really lit up sometime mid-morning, though it may have started creeping higher slightly earlier.',
      confirmedText:
        'Looking at the monitoring graph, the sharp climb started just after half past eight this morning.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-top-queries-read',
      intents: ['error_message', 'reproducibility'],
      cues: [
        'top queries',
        'query performance',
        'what queries',
        'reads or writes',
        'which query',
        'activity',
        'metrics',
      ],
      checking: 'Give me a second, I have the query activity view open on my other screen.',
      text: 'The heaviest activity is a repeated large read query scanning full order history tables every few minutes.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-report-sql-author',
      intents: ['account_details', 'environment'],
      cues: [
        'who wrote the query',
        'exact query text',
        'index',
        'execution plan',
        'stored procedure',
      ],
      text: "I haven't pulled the full query plan or seen who wrote the underlying report script. The analytics engineers keep that code.",
      whoKnows: 'the business intelligence team',
    },
    {
      id: 'uf-budget-ceiling',
      intents: ['account_details'],
      cues: ['budget', 'monthly cost', 'finance approval', 'billing limit', 'spend'],
      text: "I don't know the exact finance limit for a permanent tier upgrade, though I can approve a short-term step-up myself.",
      whoKnows: 'our finance controller',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-quarterly-audit',
      text: 'We also have our annual ISO review next week, which is the last thing I need while trading is crawling.',
    },
    {
      id: 'if-new-warehouse',
      text: 'We only opened a new northern distribution hub last quarter, so order volumes have been climbing anyway.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-warehouse-report-job',
      importance: 'critical',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      label: 'New warehouse analytics report hitting live database',
      statement:
        'Our business intelligence team scheduled a new warehouse analytics report to run every few minutes starting this morning, and it is pointing straight at the live database instead of the read-only copy.',
      partialStatement:
        'Another team turned on a fresh reporting schedule this morning, though I have not confirmed where it points.',
      revealWhen:
        'Asks whether any new jobs, reports, integrations or non-application workloads started running against the database recently.',
      intents: ['recent_changes', 'environment'],
      partialIntents: ['recent_changes'],
      cues: [
        'report',
        'reporting',
        'analytics',
        'scheduled job',
        'batch',
        'new job',
        'workload',
        'other team',
        'pointing at',
        'read-only',
        'anything else hitting',
        'changed this morning',
      ],
      hint: 'Application code stayed untouched, though other teams do connect reporting jobs to our data.',
      statementTerse:
        'A new warehouse analytics report started every few minutes this morning against the live database instead of the read-only copy.',
      statementSimple:
        'A new warehouse analytics report started running every few minutes this morning. It hits the live database instead of the read-only copy.',
      missedConsequence:
        'Without uncovering the misdirected reporting job, the investigation chases phantom platform faults or order-app regressions while the spike keeps hammering live trading.',
      betterQuestion:
        'Did any other team start a new scheduled report, batch job or integration against the live database this morning?',
    },
    {
      id: 'hf-temp-relief-options',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Pausing job or stepping up compute eases pressure',
      statement:
        'We can either pause that reporting job or step up database compute temporarily to relieve trading pressure right now, before anyone spends hours on deep query tuning.',
      revealWhen:
        'Asks what immediate mitigation or temporary relief options are available to protect live trading while deeper investigation proceeds.',
      intents: ['workaround', 'expected_outcome'],
      cues: [
        'pause',
        'stop the job',
        'scale up',
        'compute',
        'tier',
        'relief',
        'mitigation',
        'workaround',
        'in the meantime',
        'meanwhile',
        'ease pressure',
        'temporary',
      ],
      statementTerse:
        'Pausing the reporting job or stepping up compute temporarily can ease trading pressure before query tuning.',
      statementSimple:
        'Pausing that reporting job or raising compute temporarily can ease trading pressure now. Deep query tuning can come after.',
      missedConsequence:
        'The call gets stuck planning slow query tuning while live trading continues timing out unnecessarily.',
      betterQuestion:
        'Could your team pause that reporting workload or step up compute temporarily to relieve trading while we investigate deeper tuning?',
    },
    {
      id: 'hf-morning-quiet-fine',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Overnight runs finished cleanly before daytime overlap',
      statement:
        'Overnight batch runs completed cleanly with plenty of headroom; timeouts only began once daytime order traffic overlapped with the new morning schedule.',
      revealWhen:
        'Asks whether the database was healthy overnight or how load behaves across quiet versus peak hours.',
      intents: ['timing_onset', 'reproducibility'],
      cues: [
        'overnight',
        'earlier today',
        'yesterday',
        'pattern',
        'all day',
        'quiet',
        'peak',
        'time of day',
        'before this morning',
        'last night',
      ],
      statementTerse:
        'Overnight runs were clean. Timeouts began when daytime traffic overlapped this morning.',
      statementSimple:
        'Overnight batch runs finished cleanly. Timeouts only started when daytime order traffic overlapped with this morning.',
      missedConsequence:
        'Missing the clean overnight baseline weakens the timeline linking the spike to this morning changes.',
      betterQuestion:
        'How did the database behave overnight and yesterday before daytime trading picked up?',
    },
    {
      id: 'hf-bi-team-ownership',
      importance: 'important',
      minDifficulty: 'standard',
      availableAfterTurn: 2,
      minTrust: 20,
      label: 'Separate analytics team owns the reporting schedule',
      statement:
        'A separate business intelligence lead controls that reporting schedule, so I need clear load evidence from our call before telling them to pause or redirect it.',
      revealWhen:
        'Asks who controls the reporting workload or what Ewan needs from support to get it paused or moved.',
      intents: ['account_details', 'expected_outcome'],
      cues: [
        'who owns',
        'who controls',
        'who runs',
        'analytics team',
        'business intelligence',
        'bi team',
        'pause it',
        'approve',
        'evidence',
        'who can stop',
      ],
      statementTerse:
        'A separate analytics lead owns that schedule. I need clear evidence before asking them to pause it.',
      statementSimple:
        'A separate business intelligence team owns the reporting schedule. I need clear evidence to ask them to pause or move it.',
      missedConsequence:
        'The engineer assumes Ewan can pause the report single-handedly and misses giving him the concise evidence summary he needs for the analytics lead.',
      betterQuestion:
        'Who controls that reporting schedule, and what evidence do you need from us to have it paused or redirected?',
    },
    {
      id: 'hf-carrier-cutoff-window',
      importance: 'helpful',
      minDifficulty: 'challenge',
      label: 'Timed-out orders need manual entry before cut-off',
      statement:
        'Whenever checkout times out, dispatch clerks have to key those bookings in by hand before the mid-afternoon carrier cut-off, which is already creating a queue.',
      byImpact: {
        low: {
          statement:
            'Right now clerks just retry once and get through, though any deeper stall would force manual entry before afternoon collections.',
          statementTerse: 'Clerks can retry now, though a stall forces manual entry later.',
          statementSimple:
            'Right now clerks retry and get through. A deeper stall would force manual entry before afternoon collections.',
        },
        medium: {
          statement:
            'Dispatch clerks are already keying failed bookings in by hand for two hubs ahead of afternoon collections.',
          statementTerse: 'Clerks are keying failed bookings by hand for two hubs.',
          statementSimple:
            'Dispatch clerks are already typing failed bookings by hand for two hubs ahead of afternoon collections.',
        },
      },
      revealWhen:
        'Asks what happens operationally when orders time out or how staff are handling failed submissions.',
      intents: ['business_impact', 'urgency_deadline'],
      cues: [
        'what happens when',
        'carrier',
        'cut-off',
        'cutoff',
        'queue',
        'manual',
        'clerks',
        'dispatch',
        'impact on trading',
      ],
      statementTerse:
        'Dispatch clerks are keying timed-out orders by hand ahead of mid-afternoon carrier cut-off.',
      statementSimple:
        'Dispatch clerks have to type timed-out orders by hand before the mid-afternoon carrier cut-off. A queue is building.',
      missedConsequence:
        'The engineer underestimates the operational urgency behind peak trading and misses aligning update times with carrier cut-off.',
      betterQuestion:
        'What are your clerks having to do when orders time out, and when is your carrier booking cut-off?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-azure-throttling-bug',
      statement:
        'Since we did not push any order-app code this week, I suspect Azure has silently throttled our database tier underneath us.',
      truth:
        'Nothing indicates silent platform throttling. In this story a new scheduled warehouse analytics report started hitting the live database every few minutes this morning, saturating available compute during daytime trading.',
    },
  ],

  curveballs: [
    {
      id: 'cb-credibility-test',
      type: 'challenge-credibility',
      trigger: { earliestTurn: 4, latestTurn: 8, whenOwnershipUnclear: true },
      statement:
        'Hold on — are you actually going to dig into this with a database specialist, or are you just reading off a generic performance script?',
      followUp:
        'I do not have time for guesswork during trading. Tell me straight what you can do.',
      expectedResponse:
        'Stay calm and non-defensive. Take ownership plainly, state the exact diagnostic facts you have already gathered, explain when a database specialist will join, and give a firm update time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, trust: -6 },
    },
    {
      id: 'cb-guarantee-zero-timeouts',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'If we scale up compute right now, can you guarantee timeouts will drop to zero before carrier cut-off?',
      followUp: 'Give me a straight answer — will scaling fix it completely or not?',
      expectedResponse:
        'Do not guarantee zero timeouts. Explain honestly that temporary relief depends on what is saturating the database alongside pausing or redirecting the heavy workload, and commit to verifying the metrics together at a set time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -6 },
    },
    {
      id: 'cb-ask-duty-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 5, latestTurn: 10, whenTemperatureAtLeast: 55 },
      statement:
        'Commercial operations is escalating internally. I want a senior engineer or duty manager copied in before our next check-in.',
      followUp: 'Will you bring someone senior in, or am I waiting around?',
      expectedResponse:
        'Stay composed, confirm that you remain his named owner, and clearly offer a route to engage a senior database engineer or duty manager with a specific update time.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, trust: -5, patience: -5 },
    },
  ],
  allowedCurveballs: ['challenge-credibility', 'unsupported-guarantee', 'ask-manager', 'deadline'],

  expectedDiscoveryAreas: [
    'When the spike started compared with overnight traffic',
    'Whether any new reports or jobs started recently',
    'What immediate relief options can protect live trading',
    'Who controls the new reporting workload',
    'What commercial deadlines depend on recovery',
  ],
  successCriteria: [
    'Acknowledges peak trading impact specifically and takes clear ownership early without arguing about platform throttling.',
    'Skips basic checks Ewan already completed and asks sharp questions about timing and non-application workloads.',
    'Uncovers the new warehouse analytics report hitting the live database instead of the read-only copy.',
    'Explores temporary relief options (pausing the report or scaling compute) before deep query tuning.',
    'Handles credibility challenges and requests for guarantees calmly with honest, specific commitments.',
    'Agrees a clear evidence summary, next action owner and exact update time before closing.',
  ],
  coachingFocus: ['scoping-discovery', 'ownership-next-steps', 'empathy-deescalation'],
  careExpectations: {
    communicate: [
      'Matches an expert caller with concise, direct questions and avoids scripted basic checks he has already ruled out.',
      'Summarises the load evidence cleanly so he can share it straight away with the business intelligence lead.',
    ],
    accountable: [
      'Takes clear ownership without defending the platform or blaming his teams, and refuses to promise zero timeouts.',
      'Commits to a specific next update time and offers a clear path to involve a senior database specialist.',
    ],
    resourceful: [
      'Probes beyond order-app releases to uncover new reporting jobs hitting the live database instead of the read-only copy.',
      'Separates immediate trading relief (pausing the job or stepping up compute temporarily) from longer-term query tuning.',
    ],
    empathetic: [
      'Names the real commercial pressure of peak trading and carrier cut-off, staying composed when challenged.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Arguing defensively when he suspects platform throttling instead of investigating workload changes.',
    'Suggesting basic checks he already completed, such as checking service health or restarting web servers.',
    'Jumping straight into long query-tuning plans without discussing immediate relief for live trading.',
    'Promising that scaling up compute will definitely eliminate timeouts before carrier cut-off.',
    'Getting flustered or defensive when he questions your experience or asks for a senior engineer.',
  ],
  goodBehaviours: [
    'Acknowledging peak trading pressure in one crisp sentence and taking clear ownership.',
    'Checking overnight baselines and asking whether any new reports or jobs started pointing at the live database.',
    'Discussing immediate relief options such as pausing the reporting job or scaling compute temporarily.',
    'Asking who owns the reporting schedule and what evidence Ewan needs to act quickly.',
    'Giving honest commitments with a concrete update time and summarising the plan before closing.',
  ],
  expectedOutcome:
    'Ewan has one named engineer owning the case, clear evidence linking the morning spike to the new warehouse analytics report hitting the live database instead of the read-only copy, an immediate trading relief plan before deep query tuning, and an agreed update time ahead of carrier cut-off.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): a new warehouse analytics report was scheduled every few minutes starting this morning against the live order-processing Azure SQL database instead of the read-only copy. Overnight runs finished cleanly. Pausing the reporting job or stepping up compute temporarily can ease trading pressure before deep query tuning, though a separate analytics team owns the schedule. A strong call takes ownership early, avoids arguing about throttling, uncovers the new reporting job, separates immediate relief from deep tuning, handles credibility and guarantee challenges calmly, and agrees clear next steps and an update time.',
} satisfies ScenarioInput;

export default scenario;
