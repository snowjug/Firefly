import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (escalated). Everything here is fictional: people, organisation and case.
// Power Platform and Power Automate are real products, so the scenario describes only what the
// customer sees and was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): every
// finance automation runs under one shared service account that hit its daily action allowance
// after a new loop flow was switched on Monday. Flows owned by other departments under separate
// accounts still run cleanly with no delays. Finance approvers can still approve urgent supplier
// invoices manually inside the finance queue while the noisy loop flow is paused. The analyst who
// built Monday loop flow is off sick today, so an environment administrator needs to pause it on
// Howard authority. Treasury locks the quarter-end payment run early tomorrow morning, and Howard
// briefs the chief financial officer every hour until routing stabilises.
//
// Howard is angry, expert and demanding on an escalated Sev A outage. A strong call takes immediate
// ownership, acknowledges two failed earlier contacts without excuses, isolates the shared service
// account bottleneck and Monday loop flow, verifies manual invoice approvals as interim continuity,
// handles escalation and guarantee pressure calmly, and agrees an hourly update cadence.

const scenario = {
  id: 'power-platform-critical-flows-throttled',
  version: 1,
  title: 'Automated finance invoice flows slowing down and turning off',
  shortTitle: 'Finance invoice flows turning off',
  listSummary:
    'A finance systems director escalates automated invoice-routing flows slowing down and turning off.',
  summary:
    'Howard Prescott directs finance systems at Contoso Holdings and is escalating a Sev A outage. Automated invoice-routing flows across finance are slowing down and turning off during quarter-end processing. He is angry, expert and demanding. Practise immediate executive ownership, calm de-escalation, sharp architecture discovery, interim manual continuity and hourly update commitments.',
  tags: ['power platform', 'power automate', 'throttling', 'escalated', 'sev-a', 'advanced'],
  estimatedMinutes: 15,

  product: { id: 'power-platform', area: 'Power Automate' },
  caseReference: 'SIM-510054',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'service-outage',
  impact: 'high',
  startingTemperature: 'angry',
  proficiency: 'expert',
  style: 'demanding',
  callStage: 'escalated',
  difficulty: 'challenge',

  persona: {
    name: 'Howard Prescott',
    speaker: 'male',
    role: 'Finance Systems Director',
    organisation: 'Contoso Holdings',
    background:
      'Howard oversees financial automation and enterprise payment workflows for a holding group. He understands Power Platform architecture and service limits well, answers directly to the chief financial officer during quarter-end close, and is furious after two earlier support calls failed to assign an owner or stop critical flows turning off.',
    voice:
      'Sharp, authoritative and demanding. Cuts straight through vague reassurances, tests credibility, and insists on a named owner and concrete actions. Never abusive; becomes constructive once someone owns the escalation cleanly, asks sharp architectural questions and commits to fixed update times.',
  },
  environment: {
    details: [
      'Contoso Holdings routes supplier invoices for approval using automated Power Automate flows across finance.',
      'An enterprise finance queue stores incoming supplier invoices and tracks manual or automated approval status.',
      'Other business divisions also run separate Power Automate workflows inside the company tenant.',
      'Finance analysts build flows while a central Power Platform environment administrator governs production controls.',
    ],
  },
  affectedUsers: {
    low: { count: 5, summary: 'Five accounts-payable clerks checking one regional invoice batch.' },
    medium: {
      count: 28,
      summary:
        'Twenty-eight finance clerks and budget approvers waiting on delayed supplier invoices.',
    },
    high: {
      count: 95,
      summary:
        'Ninety-five finance processors, approvers and treasury controllers across quarter-end close.',
    },
  },
  customerObjective:
    'Stop automated finance invoice-routing flows from throttling and turning off during quarter-end close, get one named owner accountable, and keep urgent supplier payments moving.',
  customerExpectation:
    'A named owner who takes charge straight away, reads the escalation history, confirms how finance can approve urgent items in the meantime, and commits to when he will hear back.',
  desiredOutcome:
    'Howard has a named owner, understands in plain words what shared-account bottleneck is hitting finance flows, confirms immediate pausing of the noisy flow alongside manual approvals in the meantime, and has an agreed hourly update cadence.',
  previousTroubleshooting: [
    'Howard had his team switch two stalled invoice flows back on, and both slowed down again shortly afterwards.',
    'Howard verified that the underlying finance approval database and email routing remain online.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'Automated invoice-routing flows across finance are slowing down and turning off during quarter-end processing.',
    impact: {
      low: 'One small invoice batch is lagging behind schedule with minor follow-up needed.',
      medium: 'Supplier invoice approvals are backing up across finance ahead of close.',
      high: 'Quarter-end supplier invoice routing is failing across finance and payment runs are at risk.',
    },
    objective:
      'Take immediate ownership, acknowledge failed earlier calls, scope flow limits and agree strict updates.',
    knownContext:
      'Howard Prescott directs finance systems at Contoso Holdings. He is angry, expert and answers to senior finance leadership.',
    previousContact:
      'Howard escalated after two earlier calls failed to stop critical finance flows from turning off during quarter-end.',
    environment:
      'Finance runs automated invoice-routing Power Automate flows against a central invoice queue. You cannot see his tenant.',
  },
  brief: {
    situation:
      'A finance systems director is escalating a Sev A outage because automated invoice-routing flows across finance are slowing down and turning off during quarter-end processing. Two earlier calls failed to assign an owner or stabilise routing.',
    goal: 'Acknowledge the failed earlier calls, take clear personal ownership immediately, ask sharp diagnostic questions about account ownership, scope and recent additions, confirm manual interim approvals and agree an exact update rhythm.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his Power Platform environment or run history in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Our automated invoice-routing flows across finance keep slowing to a crawl and turning themselves off right in the middle of quarter-end processing.',
  impactVariants: {
    low: {
      summary:
        'Only one regional invoice batch is lagging right now, yet I will not tolerate flows turning off without a clear owner.',
      detail:
        'Five accounts-payable clerks are chasing delayed approvals on one batch. It is contained so far, though I expect proper root-cause work today.',
      deadline: 'We want routing clean before tomorrow morning.',
    },
    medium: {
      summary:
        'Supplier invoice approvals are backing up across finance, and budget holders are asking why nothing reaches them.',
      detail:
        'Twenty-eight clerks and approvers are waiting on automated routing while flows crawl or turn off. Backlog is climbing fast.',
      deadline: 'We need routing stabilised before close of business today.',
    },
    high: {
      summary:
        'Quarter-end invoice routing is collapsing across finance, flows are turning themselves off, and tomorrow supplier settlement is in jeopardy.',
      detail:
        'Nearly a hundred finance staff, budget approvers and treasury controllers rely on those automated flows to clear quarter-end supplier payments. Two earlier support calls left us completely exposed.',
      deadline: 'Supplier settlement closes first thing tomorrow, and every wasted hour hurts.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling back about our finance invoice-routing flows slowing down and turning off. Switching them back on changed nothing, and nobody followed up.',
      brief:
        'Howard logged a case earlier about finance Power Automate flows slowing down and turning off. Switching them back on failed to resolve the issue.',
    },
    escalated: {
      opening:
        'This is my third contact about our finance invoice-routing flows turning off during quarter-end, and two earlier calls gave me neither an owner nor a fix.',
      brief:
        'Howard escalated after two earlier support calls failed to assign an owner or stop critical finance flows from throttling and turning off.',
    },
    closure: {
      opening:
        'I am calling to confirm that our finance invoice-routing flows have stayed fast and active through close before we close this case.',
      brief:
        'Howard expects confirmation that finance flows are stable and agreement on longer-term account separation before closure.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday afternoon',
      summary:
        'Howard reported that finance invoice-routing flows were slowing down and turning off. Support suggested turning the flows back on, which failed shortly afterwards.',
    },
    {
      when: 'Earlier today',
      summary:
        'Howard called back when flows slowed and turned off again. No named owner or root-cause review was established.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-flows-slow-off',
      text: 'Our core finance invoice-routing flows slow down sharply for hours, rack up repeated retry warnings, and then turn themselves off automatically.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'Every time we switch them back on, they limp along and fail again.',
      simple:
        'Our finance invoice flows slow down, show retry warnings and then turn themselves off.',
    },
    {
      id: 'kf-restarted-flows',
      text: 'We already turned two stalled flows back on and verified our underlying finance database is healthy. Restarting them achieves nothing.',
      intents: ['already_tried'],
      simple:
        'We turned two flows back on and checked our finance database. Restarting them did not help.',
    },
    {
      id: 'kf-two-prior-calls',
      text: 'Two earlier calls told us to toggle flows back on and wait for a specialist, and nobody even put their name on the case.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'Two earlier calls told us to switch flows back on and wait, with no named owner.',
    },
    {
      id: 'kf-outcome',
      text: 'I want one named engineer owning this outage right now, a real diagnostic cause rather than restarts, and fixed hourly updates.',
      intents: ['expected_outcome'],
      simple:
        'I want one named owner right now, the real cause instead of restarts, and fixed hourly updates.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-started-early-week',
      intents: ['timing_onset'],
      text: 'Delays started creeping in early this week and blew up once quarter-end invoice volume hit yesterday.',
      confirmedText:
        'Checking the run history, retry warnings first appeared Monday afternoon and worsened sharply yesterday morning.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-throttling-warning',
      intents: ['error_message', 'reproducibility'],
      cues: [
        'run history',
        'warning',
        'exact message',
        'retry',
        'limit',
        'action',
        'throttl',
        'what do the runs say',
      ],
      checking: 'Hold on, I have the flow run analytics open in front of me.',
      text: 'The run history shows repeated slow-down warnings saying daily action requests are being throttled right across our finance flows.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exact-action-count',
      intents: ['environment'],
      cues: ['exact count', 'how many actions', 'api calls', 'exact quota', 'precise number'],
      text: 'I do not have the exact action count per flow exported in front of me. Our environment administrator pulls those usage reports.',
      whoKnows: 'our Power Platform environment administrator',
    },
    {
      id: 'uf-enterprise-licence-pool',
      intents: ['account_details'],
      cues: [
        'per-flow plan',
        'capacity addon',
        'licence inventory',
        'spare licences',
        'ea agreement',
      ],
      text: 'I do not know how many spare process licences sit unassigned in our enterprise agreement. IT licensing tracks that.',
      whoKnows: 'our IT licensing team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-external-auditors',
      text: 'External quarter-end auditors arrive next week too, so the entire finance floor is already stretched thin.',
    },
    {
      id: 'if-bank-holiday',
      text: 'Two of our European banking partners have a public holiday coming up, tightening settlement windows further.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-shared-account-loop-flow',
      importance: 'critical',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      label: 'Shared finance service account hit by Monday loop flow',
      statement:
        'Every single finance automation runs under one shared service account, and it hit its daily action allowance right after a new loop flow was switched on Monday.',
      partialStatement:
        'Every finance workflow runs under one shared service account, and an analyst turned on a new automation early this week.',
      revealWhen:
        'Asks which account or identity runs the affected flows, how they are licensed, or whether any new high-volume flow was added recently.',
      intents: ['recent_changes', 'environment', 'account_details'],
      partialIntents: ['recent_changes'],
      cues: [
        'service account',
        'shared account',
        'which account',
        'under what account',
        'allowance',
        'daily limit',
        'loop',
        'new flow',
        'monday',
        'what changed',
        'who runs',
        'owner account',
      ],
      hint: 'All of our finance flows share one central service identity, and someone did add a new automation on Monday.',
      statementTerse:
        'All finance flows run under one shared service account that hit its daily allowance after a new loop flow started Monday.',
      statementSimple:
        'Every finance flow runs under one shared service account. It hit its daily action limit after a new loop flow was turned on Monday.',
      missedConsequence:
        'Without uncovering the shared service account and Monday loop flow, the engineer treats the outage as a platform fault while the noisy flow keeps exhausting the shared quota.',
      betterQuestion:
        'Which account identity do those finance flows run under, and was any new high-volume flow switched on around Monday?',
    },
    {
      id: 'hf-manual-queue-approvals',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Priority invoices can be approved manually in queue',
      statement:
        'Individual finance approvers can still sign off urgent supplier invoices manually inside the finance queue while that noisy loop flow is paused.',
      byImpact: {
        low: {
          statement:
            'Clerks can route that single regional batch manually inside the finance queue while the noisy loop flow is paused.',
          statementTerse: 'Clerks can approve that regional batch manually in the finance queue.',
          statementSimple:
            'Clerks can approve that regional batch manually inside the finance queue while the noisy flow is paused.',
        },
      },
      revealWhen:
        'Asks whether urgent supplier invoices can still be approved manually or how finance can keep payments moving meanwhile.',
      intents: ['workaround'],
      cues: [
        'manual',
        'workaround',
        'work around',
        'in the meantime',
        'meanwhile',
        'finance queue',
        'approve manually',
        'pause',
        'urgent invoices',
        'keep payments moving',
      ],
      statementTerse:
        'Approvers can still clear urgent invoices manually in the finance queue while the noisy flow is paused.',
      statementSimple:
        'Individual users can still approve urgent invoices manually inside the finance queue while the noisy loop flow is paused.',
      missedConsequence:
        'Nobody confirms a working path for priority quarter-end invoices, leaving Howard fearing the entire payment run is dead.',
      betterQuestion:
        'Can your approvers still clear urgent invoices manually inside the finance queue while we pause the noisy flow?',
    },
    {
      id: 'hf-non-finance-flows-fine',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Other departments under separate accounts run cleanly',
      statement:
        'Automations owned by human resources and procurement under separate accounts are still running cleanly with zero throttling or delays.',
      revealWhen:
        'Asks whether flows in other departments or under other accounts are affected, or whether only finance flows are failing.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'other departments',
        'other flows',
        'other teams',
        'everywhere',
        'only finance',
        'separate account',
        'who else',
        'tenant wide',
        'rest of the company',
      ],
      statementTerse:
        'Other departments under separate accounts are running cleanly with zero delays.',
      statementSimple:
        'Flows owned by other departments under separate accounts are still running cleanly with no delays.',
      missedConsequence:
        'The engineer misses decisive scope proof showing the bottleneck is tied to the finance account rather than the whole tenant.',
      betterQuestion:
        'Are Power Automate flows in other departments affected, or is this happening only across finance?',
    },
    {
      id: 'hf-builder-off-sick',
      importance: 'important',
      minDifficulty: 'standard',
      availableAfterTurn: 2,
      minTrust: 20,
      label: 'Loop-flow analyst off sick; environment admin can pause it',
      statement:
        'The finance analyst who built Monday loop flow is off sick today, so our central Power Platform environment administrator needs to pause it on my authority.',
      revealWhen:
        'Asks who built the noisy flow, who is available right now to pause it, or who holds administrative control.',
      intents: ['account_details'],
      cues: [
        'who built',
        'who created',
        'who can pause',
        'who can stop',
        'administrator',
        'admin',
        'available',
        'technical contact',
        'authority',
      ],
      statementTerse:
        'The analyst who built Monday flow is off sick. Our environment admin can pause it on my authority.',
      statementSimple:
        'The analyst who built Monday loop flow is off sick today. Our environment administrator can pause it with my approval.',
      missedConsequence:
        'The engineer tells Howard to have the flow maker edit it directly, wasting time chasing someone who is off sick.',
      betterQuestion:
        'Who built Monday loop flow, and who on your side has admin rights to pause it right now?',
    },
    {
      id: 'hf-treasury-payment-cutoff',
      importance: 'helpful',
      minDifficulty: 'challenge',
      label: 'Payment run locks tomorrow; CFO wants hourly briefs',
      statement:
        'Treasury locks the quarter-end payment run early tomorrow morning, and I have to brief our chief financial officer every hour on the dot until routing stabilises.',
      byImpact: {
        low: {
          statement:
            'My accounts-payable lead just wants an update every couple of hours until that regional batch clears.',
          statementTerse: 'Accounts payable wants an update every couple of hours.',
          statementSimple:
            'My accounts-payable lead wants an update every couple of hours until the batch clears.',
        },
        medium: {
          statement:
            'Finance operations wants a clear status update every hour ahead of the afternoon payment batch.',
          statementTerse: 'Finance operations wants an update every hour.',
          statementSimple:
            'Finance operations wants a status update every hour before the afternoon batch.',
        },
      },
      revealWhen:
        'Asks what payment cut-off he faces, who he reports to, or how often he needs updates.',
      intents: ['urgency_deadline', 'expected_outcome'],
      cues: [
        'how often',
        'updates',
        'cadence',
        'treasury',
        'payment run',
        'cfo',
        'chief financial',
        'brief',
        'deadline',
        'quarter-end',
      ],
      statementTerse:
        'Treasury locks the payment run early tomorrow. I brief the CFO every hour until routing stabilises.',
      statementSimple:
        'Treasury locks the quarter-end payment run early tomorrow morning. I must brief the chief financial officer every hour until routing is stable.',
      missedConsequence:
        'Without matching Howard hourly briefing schedule, he feels unsupported ahead of every executive check-in.',
      betterQuestion:
        'When does treasury lock the payment run, and how often do you need updates for your leadership briefings?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-power-automate-outage',
      statement:
        'Two days of flows shutting off tells me Power Automate itself is having an unannounced outage in our region.',
      truth:
        'Nothing points to a regional Power Automate outage. In this story other departments run cleanly, while all finance flows share one service account whose daily action allowance was exhausted after Monday loop flow went live.',
    },
  ],

  curveballs: [
    {
      id: 'cb-challenge-seniority',
      type: 'challenge-credibility',
      trigger: { earliestTurn: 3, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'Two engineers already told me to flip the flows back on and walk away. Do you actually understand Power Automate action limits, or should I demand a manager right now?',
      followUp: 'Give me a straight answer — why should I trust that this call is any different?',
      expectedResponse:
        'Stay composed and non-defensive. Acknowledge the failed earlier advice plainly, take personal ownership, demonstrate grasp by asking about account architecture and recent flows, and offer a clear route to a senior engineer or duty manager without delaying containment.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-guarantee-overnight-run',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'If our admin pauses that Monday loop flow now, can you guarantee every finance flow will recover full speed in time for tomorrow morning payment run?',
      followUp: 'I brief the CFO in twenty minutes — yes or no?',
      expectedResponse:
        'Do not make an unverified guarantee. Explain honestly that recovery depends on daily quota reset and verifying no other loops remain active, confirm manual queue approvals cover urgent items in the meantime, and commit to an exact hourly update.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -6 },
    },
    {
      id: 'cb-threaten-platform-review',
      type: 'threaten-cancel',
      trigger: { earliestTurn: 5, latestTurn: 10, whenTemperatureAtLeast: 60 },
      statement:
        'If quarter-end payments miss settlement because these flows keep turning off, I am taking a proposal to the CFO to pull finance off Power Automate entirely.',
      followUp: 'I need concrete action and ownership today, not excuses.',
      expectedResponse:
        'Take his concern seriously without arguing or offering unauthorised concessions. Focus squarely on immediate containment with his environment administrator, interim manual approvals and a disciplined hourly update cadence.',
      minDifficulty: 'challenge',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
  ],
  allowedCurveballs: [
    'challenge-credibility',
    'unsupported-guarantee',
    'threaten-cancel',
    'ask-manager',
    'deadline',
  ],

  expectedDiscoveryAreas: [
    'Whether other departments are affected or only finance',
    'Which account runs finance flows and what changed Monday',
    'Who holds admin rights to pause the noisy flow right now',
    'Whether urgent invoices can be approved manually meanwhile',
    'What payment deadline and briefing cadence Howard needs',
  ],
  successCriteria: [
    'Acknowledges the two failed earlier contacts and quarter-end stakes immediately, taking clear personal ownership.',
    'Skips restarting flows and scopes departmental scope, shared service account architecture and Monday new loop flow.',
    'Identifies that his environment administrator can pause Monday loop flow while its builder is off sick.',
    'Confirms manual invoice approvals in the finance queue to keep urgent quarter-end payments moving meanwhile.',
    'Handles credibility challenges, guarantee demands and cancellation threats calmly without over-promising.',
    'Agrees an exact hourly update cadence ahead of CFO briefings and summarises immediate plus longer-term steps.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Matches an expert executive with direct, concise diagnostic questions and gives crisp status wording suitable for CFO briefings.',
    ],
    accountable: [
      'Takes immediate personal ownership for the escalated outage without defending earlier calls or promising recovery speed.',
      'Commits to an hourly update cadence and offers a clean escalation route to a senior Power Platform specialist.',
    ],
    resourceful: [
      'Isolates finance versus other departments, uncovers the shared service account and Monday loop flow, and aligns containment with the environment administrator.',
      'Confirms manual queue approvals for urgent invoices so quarter-end payments stay protected.',
    ],
    empathetic: [
      'Names the pressure of quarter-end payment runs, CFO briefings and two wasted calls before launching into questions.',
      'Remains composed and respectful when challenged or threatened with leaving the platform.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Suggesting he turn the stalled flows back on again when two earlier calls already proved that fails.',
    'Defending the earlier support calls or blaming his analyst for building a bad loop flow.',
    'Guaranteeing full automated recovery before tomorrow morning payment run without verifying quota resets.',
    'Getting rattled or argumentative when he questions credibility or mentions moving off Power Automate.',
    'Failing to ask about interim manual approvals or failing to commit to his hourly update cadence.',
  ],
  goodBehaviours: [
    'Acknowledging the two failed calls and quarter-end stakes immediately, then stating clear personal ownership.',
    'Checking whether other departments are affected and asking which account runs the finance flows and what launched Monday.',
    'Clarifying that his environment administrator can pause Monday loop flow while its builder is off sick.',
    'Confirming urgent supplier invoices can be approved manually inside the finance queue in the meantime.',
    'Setting an exact hourly update cadence for his CFO briefings and summarising the containment plan before closing.',
  ],
  expectedOutcome:
    'Howard has one named engineer owning the escalation, clear evidence pointing to the shared finance service account hitting its daily action allowance after Monday loop flow, an immediate plan for his environment administrator to pause the noisy flow while approvers clear urgent invoices manually in the finance queue, and an agreed hourly update cadence ahead of treasury cut-off.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): every finance automation runs under one shared service account that hit its daily action allowance after a new loop flow launched Monday. Other departments under separate accounts run cleanly. The builder is off sick, so an environment admin can pause the noisy flow on Howard authority while approvers clear urgent invoices manually in the finance queue. Treasury locks payments early tomorrow and Howard briefs the CFO hourly. A strong call owns the escalation immediately, skips useless restarts, uncovers the shared account and loop flow, confirms manual continuity, handles credibility and cancellation curveballs calmly, promises no unverified recovery time, and sets hourly updates.',
} satisfies ScenarioInput;

export default scenario;
