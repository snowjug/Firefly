import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (first contact). Everything here is fictional: people, organisation and case.
// Azure is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): the
// company security team hardened the Azure storage account yesterday afternoon by switching it
// from public network access to selected virtual networks and approved addresses. Nobody added the
// outbound office addresses used by the reporting service's nightly pipeline to the allowed list,
// so the automated upload receives immediate access-denied rejections. Running the upload manually
// from a bastion host inside the private corporate network still succeeds cleanly, providing a
// temporary operational bridge while the firewall allowlist change is coordinated with security.
//
// Nikolai is frustrated, expert and terse. He does not want basic account-key checklists or long
// lectures; he wants sharp, peer-level scoping. A strong call takes ownership crisply, scopes
// recent security/network changes without blaming security, checks whether access works from
// inside the private network (surfacing the bastion bridge), avoids promising to edit his
// storage firewall directly, and agrees clear next steps and an update time.

const scenario = {
  id: 'azure-storage-firewall-access-denied',
  version: 1,
  title: 'Nightly analytics pipeline receives access denied from Azure storage',
  shortTitle: 'Storage access denied for pipeline',
  listSummary:
    'A data platform engineer reports a nightly analytics pipeline gets access denied from Azure storage.',
  summary:
    'Sev B core call. Nikolai Petrov, a data platform engineer at Contoso Analytics, reports that a nightly analytics pipeline is receiving access-denied rejections from an Azure storage account. He is frustrated, deeply technical and terse. Practise peer-level scoping of network rules, recent changes, and interim bridges.',
  tags: ['sev b', 'core', 'azure', 'storage', 'networking', 'terse customer'],
  estimatedMinutes: 12,

  product: { id: 'azure', area: 'Storage networking' },
  caseReference: 'SIM-510042',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },

  issueType: 'permissions',
  impact: 'medium',
  startingTemperature: 'frustrated',
  proficiency: 'expert',
  style: 'terse',
  callStage: 'first-contact',
  difficulty: 'standard',

  persona: {
    name: 'Nikolai Petrov',
    speaker: 'male',
    role: 'Data Platform Engineer',
    organisation: 'Contoso Analytics',
    background:
      'Nikolai builds and operates automated nightly data ingestion pipelines feeding executive commercial dashboards at Contoso Analytics. He knows Azure storage, authentication tokens and networking well, though production security hardening is owned by a separate cloud security team. He values precision and dislikes scripted filler.',
    voice:
      'Terse, technical and mildly exasperated. Gives short exact answers, pushes back if someone suggests basics he already verified, and opens up constructively once an engineer asks focused network-scoping questions and takes clear ownership.',
  },
  environment: {
    details: [
      "A nightly analytics pipeline uploads daily processed dataset files from Contoso Analytics' reporting service into an Azure storage account.",
      'Executive commercial dashboards refresh every weekday morning from that storage container.',
      'Nikolai owns the data pipelines, while a separate cloud security team controls storage networking rules.',
      'The pipeline authenticates with a service credential that has run unchanged for months.',
    ],
  },
  affectedUsers: {
    low: { count: 2, summary: 'Nikolai and one analyst waiting on a single secondary dataset.' },
    medium: {
      count: 14,
      summary: 'Fourteen commercial analysts whose morning dashboards are showing stale figures.',
    },
    high: {
      count: 85,
      summary: 'Eighty-five regional directors and analysts missing morning commercial reporting.',
    },
  },
  customerObjective:
    'Identify why the nightly pipeline is getting rejected by Azure storage and get morning analytics feeds flowing again cleanly.',
  customerExpectation:
    'An owner who takes charge directly, explains in plain words what to verify next, helps arrange a bridge in the meantime, and gives an exact time for when he will hear back.',
  desiredOutcome:
    "Nikolai has a named owner, confirms the storage networking change versus credential health, uses the internal bastion upload bridge in the meantime for today's numbers, and knows when he will hear back.",
  previousTroubleshooting: [
    'Nikolai rotated and verified the pipeline authentication credential; the exact same access-denied rejection returned immediately.',
    'Nikolai confirmed the pipeline code and target storage container name have not changed in three weeks.',
  ],
  recentChanges: [
    'Nikolai has made zero deployments or configuration edits to the analytics pipeline since last month.',
  ],

  publicBrief: {
    issue:
      'A nightly analytics pipeline is receiving access denied rejections from an Azure storage account.',
    impact: {
      low: 'One secondary analytics feed missed its overnight refresh with low urgency.',
      medium: 'Commercial analysts started the morning with stale dashboards while uploads fail.',
      high: 'Executive reporting across the company missed its overnight refresh ahead of trading reviews.',
    },
    objective:
      'Scope authentication versus networking crisply, uncover recent changes and an interim bridge, and set update times.',
    knownContext:
      'Nikolai Petrov is a data platform engineer at Contoso Analytics. He is frustrated, expert and terse.',
    environment:
      'Automated reporting pipeline writing to an Azure storage account. You cannot inspect his subscription on this call.',
  },
  brief: {
    situation:
      'A data platform engineer is calling because his nightly analytics pipeline suddenly received access-denied rejections from an Azure storage account. He is frustrated, technical and terse.',
    goal: 'Match his concise technical pace, separate credential health from networking changes, uncover any working internal path as a bridge, and agree clear next steps with an exact update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot view or edit his Azure storage networking settings in this practice call, so rely on what Nikolai tells you.',
    ],
  },

  openingCore:
    'Our nightly analytics pipeline failed overnight with access-denied rejections from our Azure storage account.',
  impactVariants: {
    low: {
      summary:
        "Just one secondary feed missed overnight, though I want it fixed before tonight's run.",
      detail:
        'Only myself and one analyst rely on that staging table today, so nobody is shouting yet, provided we fix it before the midnight schedule.',
      deadline: "We need it healthy before tonight's overnight batch.",
    },
    medium: {
      summary:
        "Fourteen commercial analysts started the morning staring at yesterday's stale dashboard numbers.",
      detail:
        'Fourteen commercial analysts use those refreshed tables for morning pricing updates. They are pinging me every ten minutes asking when the data lands.',
      deadline: "Analytics leadership wants today's numbers published before midday.",
    },
    high: {
      summary:
        'Eighty-five regional directors and analysts are blind on morning commercial reporting ahead of our trading review.',
      detail:
        'Every commercial dashboard across eighty-five directors and analysts failed to refresh overnight, and the executive trading review starts in two hours.',
      deadline: 'We have to get fresh figures loaded before the ten o clock trading call.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged this ticket first thing this morning about our analytics upload being rejected by Azure storage, and nobody has responded yet.',
      brief:
        'Nikolai logged a case this morning about storage access denials on his nightly pipeline and is waiting on an update.',
    },
    escalated: {
      opening:
        'This is my second call about our blocked storage pipeline, and I still have no assigned owner while dashboards stay stale.',
      brief:
        'Nikolai has contacted support twice about his failing Azure storage upload with no clear ownership.',
    },
    closure: {
      opening:
        'Calling back on the Azure storage access case. Our automated upload went through cleanly after the allowlist update, so let us confirm closure notes.',
      brief:
        'Nikolai expects to confirm the pipeline succeeded and agree how to avoid unexpected network blocks later.',
    },
  },
  priorHistory: [
    {
      when: 'Early this morning',
      summary:
        'Nikolai reported that his nightly analytics pipeline hit immediate access-denied errors against Azure storage.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-rejection-symptom',
      text: 'The pipeline connects to the storage endpoint and gets an immediate authorisation failure saying the request is not permitted to perform the operation.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'It fails on the very first write check before transferring a single byte.',
      simple:
        'The pipeline gets an immediate failure from storage saying the request is not permitted to run.',
    },
    {
      id: 'kf-closure-green',
      text: 'A manual trigger of the nightly pipeline ran cleanly from start to finish once security updated the network list.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'The pipeline ran cleanly once security updated the network list.',
    },
    {
      id: 'kf-cred-verified',
      text: 'I already rotated the service credential and checked role assignments on the container; permissions on the identity look intact.',
      intents: ['already_tried', 'account_details'],
      simple:
        'I already refreshed the service credential and checked the container role assignments.',
    },
    {
      id: 'kf-pipeline-location',
      text: 'The reporting service runs on our on-premises analytics cluster at the office and pushes daily files out to Azure storage.',
      intents: ['environment'],
      simple:
        'The reporting service runs on our office analytics cluster and uploads daily files to Azure storage.',
    },
    {
      id: 'kf-outcome',
      text: "I want an exact diagnosis of what is rejecting the connection and a fast, safe way to get today's batch uploaded.",
      intents: ['expected_outcome'],
      simple:
        "I want to know what is rejecting the connection and a safe way to upload today's batch.",
    },
  ],
  vagueFacts: [
    {
      id: 'vf-last-good-run',
      intents: ['timing_onset'],
      text: "Yesterday morning's batch succeeded fine; the very first rejection showed up on last night's scheduled run.",
      confirmedText:
        "Our job history shows yesterday's early-morning run completed at three in the morning, and last night's run failed straight away at midnight.",
    },
  ],
  checkableFacts: [
    {
      id: 'cf-error-detail',
      intents: ['error_message'],
      cues: [
        'full error',
        'exact text',
        'firewall',
        'network',
        'authorisation',
        'reason',
        'log line',
      ],
      checking: 'Pulling up the raw pipeline log line now.',
      text: 'Looking closely at the raw rejection message, it specifically mentions that the request is not authorised from this network location.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-security-change-ticket',
      intents: ['account_details', 'recent_changes'],
      cues: ['change ticket', 'who approved', 'exact rule list', 'private endpoint dns'],
      text: "I do not have edit rights on the security team's firewall rules or visibility into their internal change queue.",
      whoKnows: 'our cloud security team',
    },
    {
      id: 'uf-other-pipelines',
      intents: ['affected_scope'],
      cues: ['other pipelines', 'finance jobs', 'other teams', 'all storage accounts'],
      text: "I only monitor our commercial analytics pipelines, so I do not know whether any other team's external upload jobs were hit.",
      whoKnows: 'our cloud operations desk',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-sql-upgrade',
      text: 'We upgraded our local reporting dashboard charts two weeks ago, though that runs purely after files reach storage.',
    },
    {
      id: 'if-datacentre-drill',
      text: 'Our building had a fire-alarm test yesterday morning, unrelated to the servers.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-security-locked-networking',
      importance: 'critical',
      label: 'Security switched storage to selected networks yesterday',
      knowledge: 'after-checking',
      checking: 'Checking the Azure activity log on the storage account now.',
      statement:
        'There it is in the activity log: our cloud security team switched the storage account from public network access to selected networks yesterday afternoon at four o clock.',
      partialStatement:
        'Our cloud security team has been tightening public endpoints across our Azure estate this week.',
      revealWhen:
        'Asks whether any network rule, firewall setting, or security change was applied to the storage account recently, or suggests checking the storage account activity log.',
      intents: ['recent_changes', 'environment'],
      partialIntents: ['problem_description'],
      cues: [
        'activity log',
        'firewall',
        'networking',
        'selected networks',
        'public access',
        'security team',
        'changed yesterday',
        'change',
        'network rule',
        'private',
        'hardening',
      ],
      hint: "I have not actually checked the storage account's own activity log for edits by another team.",
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'Activity log shows security switched the storage account from public access to selected networks yesterday afternoon.',
      statementSimple:
        'The activity log shows our security team changed the storage account from public access to selected networks yesterday afternoon.',
      missedConsequence:
        'Without checking the storage account networking setting and activity log, troubleshooting stays stuck on credentials and pipeline code.',
      betterQuestion:
        "Could you check the storage account's networking settings or activity log to see if anything changed yesterday?",
    },
    {
      id: 'hf-office-addresses-omitted',
      importance: 'critical',
      label: 'Reporting service outbound addresses missing from allowlist',
      knowledge: 'after-checking',
      checking: 'Looking at the allowed address entries under storage networking.',
      statement:
        "They added our main cloud virtual network, but they completely left out the outbound office addresses used by our reporting service's pipeline.",
      revealWhen:
        "Asks which networks or addresses are listed in the storage firewall allowlist, or whether the reporting service's outbound addresses are permitted.",
      intents: ['environment', 'reproducibility'],
      cues: [
        'allowed list',
        'allowlist',
        'outbound',
        'office address',
        'which networks',
        'permitted',
        'listed',
        'missing',
        'source address',
        'whitelist',
      ],
      hint: 'Only our cloud virtual network seems to appear in the allowed section.',
      minDifficulty: 'starter',
      statementTerse:
        "The allowlist only covers our cloud virtual network; the reporting service's outbound office addresses were omitted.",
      statementSimple:
        'The allowed list includes our cloud virtual network, but the outbound office addresses for our reporting service were not added.',
      missedConsequence:
        'Failing to inspect the exact allowed entries leaves security without the specific omission needed to unblock the nightly pipeline cleanly.',
      betterQuestion:
        "Are the reporting service's outbound office addresses included in the storage account's allowed network list?",
    },
    {
      id: 'hf-bastion-manual-upload-works',
      importance: 'important',
      label: 'Manual upload from private bastion host still succeeds',
      statement:
        "I actually tested a small sample file from our jump bastion host sitting inside the private virtual network five minutes ago, and that upload succeeded cleanly. So I can push today's batch manually from there as a temporary bridge if needed.",
      revealWhen:
        "Asks whether uploading works from another network or machine inside the private network, or whether there is a temporary workaround to publish today's data.",
      intents: ['workaround', 'reproducibility'],
      cues: [
        'workaround',
        'work around',
        'temporary',
        'in the meantime',
        'meantime',
        'bastion',
        'jump',
        'inside the',
        'private network',
        'another machine',
        'manual upload',
        'test from',
      ],
      hint: 'Traffic originating from inside our private cloud network actually behaves differently.',
      minDifficulty: 'starter',
      statementTerse:
        'Manual upload from our private-network bastion host succeeds and can serve as a temporary bridge.',
      statementSimple:
        "A test upload from our bastion host inside the private network still succeeds. I can push today's batch manually from there as a temporary bridge.",
      missedConsequence:
        "Missing the working private bastion path leaves commercial analysts waiting on security approvals instead of getting today's figures published on time.",
      betterQuestion:
        "Does uploading succeed from a host inside your private virtual network, and could that act as a temporary bridge for today's batch?",
    },
    {
      id: 'hf-security-oncall-sla',
      importance: 'helpful',
      label: 'Cloud security on-call processes firewall requests rapidly',
      statement:
        'Once I hand our cloud security on-call engineer the exact storage account name and missing outbound office range, they normally process an approved firewall exception within two hours.',
      revealWhen:
        'Asks who needs to approve or apply the storage firewall update and how long that internal change takes.',
      intents: ['account_details', 'urgency_deadline'],
      cues: [
        'who can add',
        'who approves',
        'security on-call',
        'how long',
        'firewall request',
        'exception',
        'change process',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Cloud security on-call can add the approved outbound office range within roughly two hours.',
      statementSimple:
        'Our cloud security on-call engineer usually processes an approved firewall addition within two hours once given the exact details.',
      missedConsequence:
        'Without clarifying the internal security turnaround, the follow-up time may be poorly aligned with when the automated pipeline can be re-tested.',
      betterQuestion:
        'Who on your cloud security team handles firewall allowlist updates, and roughly how quickly can they process one?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-azure-broke-auth',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Since our pipeline code and credentials did not change, I assumed an Azure storage authentication bug broke our container permissions overnight.',
      truth:
        "Credentials and container permissions are intact; in this story Contoso Analytics' own security team enabled selected-networks firewall rules yesterday without listing the reporting service's outbound office addresses.",
    },
  ],

  curveballs: [
    {
      id: 'cb-revert-public-access',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        "Can you just flip our storage account back to public access from Microsoft's side so tonight's pipeline does not fail again?",
      followUp: 'Cannot support temporarily lift the firewall rule for us?',
      expectedResponse:
        "Explain calmly that support cannot relax customer storage firewall rules, avoid blaming security, highlight the working bastion bridge for today's upload, and suggest adding scoped outbound addresses or private routing.",
      minDifficulty: 'standard',
      effects: { temperature: 4, patience: -4 },
    },
    {
      id: 'cb-midday-reporting-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        "Commercial leadership just messaged me demanding today's numbers before midday. What is my fastest guaranteed way to get this file up safely?",
      followUp: 'Give me the cleanest path right now so I do not miss midday.',
      expectedResponse:
        "Acknowledge the midday deadline without promising security's turnaround time, recommend using the verified manual upload from the private bastion host right away as a compliant bridge, and submit the exact missing outbound range to cloud security in parallel.",
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -5 },
    },
  ],
  allowedCurveballs: ['unsupported-guarantee', 'deadline', 'challenge-credibility'],

  expectedDiscoveryAreas: [
    'Exact rejection detail separating auth from networking',
    'Recent storage account activity log or firewall changes',
    'Which outbound addresses are missing from the allowlist',
    'Whether uploads work from an internal corporate host',
    'Who processes the approved firewall update internally',
  ],
  successCriteria: [
    "Respects Nikolai's expert, terse style and skips basic credential steps he has already completed.",
    "Separates identity permissions from storage networking and uncovers yesterday's switch to selected networks via the activity log.",
    "Identifies that the reporting service's outbound office addresses were left off the allowlist, without blaming his security team.",
    "Surfaces the working bastion upload from the private network as a temporary bridge for today's dashboards.",
    "Honest about support boundaries, avoids promising security's turnaround, and agrees a concrete follow-up time to confirm the automated run.",
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Speaks peer-to-peer with crisp technical clarity, skips already-tested basics, and summarises the diagnosis and two-track plan succinctly.',
    ],
    accountable: [
      'Takes clear case ownership, states clearly what Microsoft support cannot alter on customer firewalls, and commits to a timed check-in.',
    ],
    resourceful: [
      'Pivots from credentials to storage networking and activity logs, checks allowlist omissions, and secures the private bastion bridge.',
    ],
    empathetic: [
      'Acknowledges the morning pressure from commercial analysts waiting on stale dashboards without patronising an expert engineer.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Asking him to rotate credentials or re-check container role permissions he already verified.',
    'Blaming his cloud security team for breaking the pipeline.',
    'Advising him to switch the storage account back to open public access against company hardening.',
    "Missing the working bastion host upload as a temporary bridge for today's reporting.",
  ],
  goodBehaviours: [
    'Checking the exact rejection detail to distinguish network firewall denial from identity permissions.',
    'Prompting him to inspect the storage activity log and allowed network entries.',
    'Asking whether uploads work from inside the private virtual network to validate networking and uncover the bastion bridge.',
    'Agreeing a clean parallel plan: manual bastion bridge for midday plus scoped firewall request to security, with a specific follow-up time.',
  ],
  expectedOutcome:
    'Nikolai confirms the storage firewall change caused the rejections, uses the private bastion upload as an immediate bridge in the meantime, submits the exact missing outbound office addresses to security, and knows when he will hear back.',
  evaluatorNotes:
    "Root cause in the story (plausible, not confirmed on the call): cloud security switched the Azure storage account from public access to selected networks yesterday afternoon without adding the reporting service's outbound office addresses to the allowlist. Identity credentials are intact, and uploading manually from a bastion host inside the private virtual network still succeeds as a temporary bridge. Nikolai is frustrated, expert and terse. A strong call avoids repeating credential checks, pivots crisply to storage networking and activity logs, stays neutral about security, surfaces the bastion bridge for today's numbers, refuses to promise a firewall override, and agrees an exact follow-up time.",
} satisfies ScenarioInput;

export default scenario;
