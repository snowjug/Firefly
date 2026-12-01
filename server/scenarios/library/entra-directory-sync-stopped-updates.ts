import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario, set at a follow-up call. Everything here is fictional: people, organisation and
// case. Microsoft Entra ID is a real product, so the scenario describes only what the customer sees
// and was told, never how directory sync internals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// existing cloud accounts can still sign in using their old passwords. The sync server in the
// basement was patched and restarted three nights ago, and the connector service account password
// had expired at the same time. Urgent new starters can wait for sync to resume or be checked with
// the local server owner before their shifts start. Tariq is anxious because he thinks cloud
// sign-ins could suddenly stop working for everyone at any moment.
//
// Tariq is anxious, terse and technically experienced. A strong call owns the follow-up calmly,
// reassures him without false promises, checks whether existing users can still sign in, uncovers
// the server restart and expired service account password three nights ago, confirms interim plans
// for new starters and server access, and agrees specific next steps and a callback time.

const scenario = {
  id: 'entra-directory-sync-stopped-updates',
  version: 1,
  title: 'Local directory updates stopped syncing to the cloud',
  shortTitle: 'Directory updates stopped syncing',
  listSummary:
    'A directory services lead follows up because local directory updates stopped syncing to the cloud.',
  summary:
    'Tariq Mahmood is directory services lead at City Power & Light following up on a Sev B case. Password changes and department updates from the local directory stopped syncing to the cloud. He is anxious and terse. Practise calm reassurance, targeted change discovery and clear ownership.',
  tags: ['hybrid sync', 'entra id', 'follow-up', 'sev b', 'core', 'anxious customer'],
  estimatedMinutes: 12,

  product: { id: 'entra-id', area: 'Hybrid directory sync' },
  caseReference: 'SIM-510027',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'setup-deployment',
  impact: 'medium',
  startingTemperature: 'anxious',
  proficiency: 'expert',
  style: 'terse',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Tariq Mahmood',
    speaker: 'male',
    role: 'Directory Services Lead',
    organisation: 'City Power & Light',
    background:
      'Tariq looks after on-premises user accounts and hybrid identity at City Power & Light, a regional utility. He knows directory administration well and worries deeply about operational disruption to utility staff. He opened a case yesterday and grows uneasy when updates go quiet.',
    voice:
      'Terse and anxious. Speaks concisely in technical terms and worries a wider outage is next. Not rude, just tense. Calms down when someone owns the case, separates what still works from what is stalled, and gives a clear timetable.',
  },
  environment: {
    details: [
      'City Power & Light runs a local office directory synchronised to Microsoft Entra ID.',
      'Staff passwords, department changes and new starter accounts originate in the local directory.',
      'A dedicated local sync server handles scheduled directory synchronisation to the cloud.',
      'Tariq manages directory objects while the infrastructure team handles server patching.',
    ],
  },
  affectedUsers: {
    low: { count: 3, summary: 'Three staff who changed passwords locally and await cloud sync.' },
    medium: {
      count: 18,
      summary: 'Eighteen staff with recent password changes, department moves or new accounts.',
    },
    high: {
      count: 80,
      summary: 'Eighty shift staff and new intake starters waiting on synced access updates.',
    },
  },
  customerObjective:
    'Get hybrid directory sync flowing again safely, confirm that current staff will not lose access, and have one engineer own the follow-up.',
  customerExpectation:
    'An engineer who takes charge of the follow-up, explains in plain words what the checks point to, keeps urgent starters covered in the meantime, and says when he will hear back.',
  desiredOutcome:
    'Tariq has a clear owner, understands that existing sign-ins remain steady while sync is investigated, knows what to verify on the sync server with his infrastructure lead, and knows when he will hear back.',
  previousTroubleshooting: [
    'Tariq checked the cloud portal and saw the last successful sync timestamp is stale.',
    'Tariq confirmed the local office directory itself is healthy and accepting updates normally.',
  ],
  recentChanges: [
    'Tariq confirmed no directory schema changes or cloud tenant changes were planned this week.',
  ],

  publicBrief: {
    issue:
      'Password changes and department updates from the local directory stopped syncing to the cloud.',
    impact: {
      low: 'Three password updates are waiting to sync, with no immediate operational hold-up.',
      medium: 'Eighteen staff password updates, moves and starter accounts are stuck waiting.',
      high: 'Eighty shift workers and new starters are waiting on synced cloud access.',
    },
    objective:
      'Own the follow-up, separate impact from fears, find what changed locally, and agree next steps.',
    knownContext:
      'Tariq Mahmood is directory services lead at City Power & Light. He is terse, technical and anxious about wider disruption.',
    previousContact:
      'Tariq logged a case yesterday afternoon after spotting stale sync status. He has had no callback or assigned owner yet.',
    environment:
      'Hybrid directory synchronising from a local office directory to Microsoft Entra ID. You cannot inspect his server during this call.',
  },
  brief: {
    situation:
      'A directory services lead is following up on an open case because password changes and department updates from the local directory stopped syncing to the cloud. He is anxious about a broader sign-in outage and has heard nothing since yesterday.',
    goal: 'Own the follow-up calmly, confirm what still works, uncover what happened on the local sync server, check interim handling for urgent starters, and agree next steps with a callback time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask focused questions to uncover local server changes; he will not volunteer everything.',
      'You cannot inspect his sync server or cloud tenant in this call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Password changes and department updates from our local directory have stopped syncing up to the cloud.',
  impactVariants: {
    low: {
      summary: 'Only three password resets are waiting so far, though I do not want sync stuck.',
      detail:
        'Three office users changed their passwords locally and the cloud side has not picked them up yet. Still manageable, if it stays small.',
      deadline: 'I would like sync healthy again before the end of tomorrow.',
    },
    medium: {
      summary: 'Eighteen password updates, role moves and new starters are now backed up.',
      detail:
        'Eighteen staff across operations and billing have changes stuck locally, and our service desk keeps calling me for status.',
      deadline: 'Several new starters need their cloud accounts ready by tomorrow morning.',
    },
    high: {
      summary: 'Eighty shift staff and new intake starters are waiting on cloud access updates.',
      detail:
        'We have a large operations intake starting plus dozens of scheduled password resets stuck locally. Management is worried about shift handovers.',
      deadline: 'The next shift intake starts first thing tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I raised a case yesterday afternoon because our hybrid directory sync stalled. Nobody has called back yet and the backlog is growing.',
      brief:
        'Tariq raised a case yesterday about stalled hybrid directory sync and has received no update. He is anxious about growing impact.',
    },
    escalated: {
      opening:
        'This is my second call about our stalled directory sync, and I still do not have an owner. I need someone working this with me today.',
      brief:
        'Tariq is escalating after waiting without an owner while directory updates remain stuck.',
    },
    closure: {
      opening:
        'I am calling back on the directory sync case. Updates are flowing to the cloud again and I want to double-check before we close.',
      brief:
        'Sync is running again. Tariq wants to confirm what happened and prevent a repeat before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday afternoon',
      summary:
        'Tariq logged a case reporting that local directory password and department updates stopped syncing to the cloud. No engineer followed up.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-sync-stalled',
      text: 'Changes made in our local directory — password resets, department updates and new accounts — are not appearing in the cloud.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'The cloud portal shows sync has not completed for days.',
      simple:
        'Password changes, department updates and new accounts from our local directory are not reaching the cloud.',
    },
    {
      id: 'kf-local-healthy',
      text: 'Our local office directory itself is healthy. Users can sign in to office desktops locally with no trouble.',
      intents: ['environment', 'reproducibility'],
      simple: 'Our local directory works fine and staff can sign in at their office desks.',
    },
    {
      id: 'kf-checked-portal',
      text: 'I checked the sync status in the cloud portal and verified the local directory is healthy.',
      intents: ['already_tried'],
      simple: 'I checked the sync status in the portal and confirmed the local directory is fine.',
    },
    {
      id: 'kf-logged-yesterday',
      text: 'I opened this case yesterday afternoon and have been waiting on a callback since.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I opened this case yesterday and nobody called me back.',
    },
    {
      id: 'kf-outcome',
      text: 'I need one owner on this, reassurance on what is safe, and a clear plan to get sync running again.',
      intents: ['expected_outcome'],
      simple: 'I want an owner, clear steps to restart sync, and to know when you will update me.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-last-sync-time',
      intents: ['timing_onset'],
      cues: ['when', 'last sync', 'how long', 'stopped', 'started'],
      text: 'It stopped sometime earlier in the week, a few nights back.',
      confirmedText:
        'Looking closely at the portal timestamp, the last successful sync ran late Tuesday night.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-portal-warning',
      intents: ['error_message'],
      cues: ['error', 'alert', 'warning', 'message', 'portal say'],
      checking: 'One moment, I will pull up the sync health line.',
      text: 'The cloud portal just says no sync cycle has reported in for more than a day, with no cloud-side fault listed.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-server-event-details',
      intents: ['error_message', 'environment'],
      cues: ['event viewer', 'server logs', 'sync service logs', 'exact service error'],
      text: 'I have not got the sync server console open in front of me. The infrastructure team owns remote access to that host.',
      whoKnows: 'our infrastructure server owner',
    },
    {
      id: 'uf-patch-list',
      intents: ['recent_changes'],
      cues: ['which patches', 'what updates', 'patch list', 'kb'],
      text: 'I do not have the list of operating system patches that went onto that server. Infrastructure handles maintenance windows.',
      whoKnows: 'our infrastructure team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-storm-crews',
      text: 'Our field crews were out clearing storm lines last week, so everyone here has been on edge.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-server-patched-account-expired',
      importance: 'critical',
      label: 'Basement sync server restarted with expired service password',
      statement:
        'Infrastructure patched and restarted the sync server in the basement three nights ago, and the connector service account password had expired right around the same time.',
      partialStatement:
        'Now that you ask, the basement server that runs sync went through maintenance a few nights ago.',
      revealWhen:
        'Asks what happened on the local sync server around when sync stopped, including maintenance, restarts, or service account credentials.',
      intents: ['recent_changes', 'timing_onset'],
      partialIntents: ['environment'],
      cues: [
        'sync server',
        'server',
        'patched',
        'restarted',
        'reboot',
        'maintenance',
        'service account',
        'connector',
        'password expired',
        'credential',
        'changed',
        'three nights',
      ],
      hint: 'Infrastructure did run maintenance on the local host a few nights back.',
      minDifficulty: 'starter',
      statementTerse:
        'The basement sync server was patched and restarted three nights ago, and its connector service account password expired at the same time.',
      statementSimple:
        'The sync server in our basement was patched and restarted three nights ago. At the same time, the connector service account password expired.',
      missedConsequence:
        'Without discovering the server restart and expired connector service account password, the engineer looks at cloud tenant issues instead of the local sync host.',
      betterQuestion:
        'Did anything happen on the local sync server around when sync stopped, like patching, a restart, or a service account password expiry?',
    },
    {
      id: 'hf-existing-accounts-work',
      importance: 'important',
      label: 'Existing cloud accounts still sign in normally',
      statement:
        'Existing cloud users are still signing in to email and Teams fine using their previous passwords. It is only fresh password changes and new updates that are not reaching the cloud.',
      revealWhen:
        'Asks whether existing staff can still sign in to cloud apps, or whether everyone is locked out.',
      intents: ['affected_scope', 'reproducibility', 'business_impact'],
      cues: [
        'existing users',
        'existing accounts',
        'still sign in',
        'still working',
        'old password',
        'previous password',
        'everyone locked',
        'all users',
        'email',
        'teams',
      ],
      hint: 'Most staff are still working normally in email and Teams.',
      minDifficulty: 'starter',
      statementTerse:
        'Existing cloud accounts still sign in fine with their old passwords. Only new changes are stuck.',
      statementSimple:
        'People who already have cloud accounts can still sign in with their old passwords. Only fresh updates are stuck.',
      missedConsequence:
        'The engineer misjudges the severity as a full company sign-in outage and misses an easy way to reassure an anxious lead.',
      betterQuestion:
        'Can existing staff still sign in to cloud apps normally, or are current accounts being blocked too?',
    },
    {
      id: 'hf-new-starters-interim',
      importance: 'important',
      label: 'Priority starters can wait or contact server steward',
      statement:
        'Our urgent new starters can either wait a few hours for sync to resume or be checked directly with the local server owner before their shift begins.',
      revealWhen:
        'Asks whether urgent new starters or password resets have any interim option while sync is being restored.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'meantime',
        'new starters',
        'urgent',
        'can they wait',
        'temporary',
        'interim',
        'before their shift',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Urgent new starters can wait briefly for sync or be checked with the local server owner before shifts start.',
      statementSimple:
        'Urgent new starters can wait for sync to restart, or we can check them directly with our local server owner.',
      missedConsequence:
        'Tariq stays panicked about tomorrow intake instead of having a calm holding plan while the connector account is verified.',
      betterQuestion:
        'How are you handling urgent new starters or password resets in the meantime while we get sync moving?',
    },
    {
      id: 'hf-server-owner-onsite',
      importance: 'helpful',
      label: 'Local server owner is on site today',
      statement:
        'The infrastructure engineer who owns that basement server is on site today and can join a live check once we confirm what to inspect.',
      revealWhen:
        'Asks who manages the local sync server or who on his team is available to inspect it right now.',
      intents: ['account_details'],
      cues: [
        'who owns',
        'server owner',
        'infrastructure',
        'available',
        'join',
        'access the server',
        'who can check',
        'on site',
      ],
      minDifficulty: 'standard',
      statementTerse: 'Our infrastructure server owner is on site today and can join a live check.',
      statementSimple:
        'The engineer who looks after that server is in the office today and can join us to check it.',
      missedConsequence:
        'The engineer schedules blind next steps without involving the person who actually has access to the sync server.',
      betterQuestion:
        'Is the infrastructure engineer who looks after that sync server available to join a check today?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-imminent-lockout',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'My biggest fear is that every cloud user is about to get logged out at once because sync has been down.',
      truth:
        'Existing cloud accounts continue signing in with their existing passwords; stalled sync holds back fresh changes rather than suddenly signing everyone out.',
    },
  ],

  curveballs: [
    {
      id: 'cb-worry-full-outage',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 7 },
      statement:
        'Tell me honestly — can you promise existing users will not suddenly lose access before this is fixed?',
      followUp: 'I need to know whether to warn our operations director right now.',
      expectedResponse:
        'Avoid sweeping guarantees while giving calm, grounded clarity: explain what the current evidence shows (existing accounts still signing in) and commit to specific next checks and a callback time.',
      minDifficulty: 'starter',
      effects: { temperature: 4, patience: -4 },
    },
    {
      id: 'cb-missed-followup',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 5, latestTurn: 8, whenOwnershipUnclear: true },
      statement:
        'I logged this yesterday and heard nothing. If this drifts into tomorrow morning, my intake starts without accounts.',
      followUp: 'Who is actually going to stay on this until sync completes?',
      expectedResponse:
        'Own the missed update directly, confirm you are staying on the case, outline the check with his local server owner, and give a specific callback time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, trust: -6, patience: -4 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'previous-bad-experience',
    'deadline',
    'ask-manager',
  ],

  expectedDiscoveryAreas: [
    'Whether current cloud users can still sign in',
    'When sync last completed cleanly',
    'Any maintenance or restarts on the sync server',
    'Any recent maintenance or credentials on the sync server',
    'Interim plan for urgent starters and server access',
  ],
  successCriteria: [
    'Owns the missed follow-up calmly and takes clear personal responsibility for the case.',
    'Confirms that existing cloud accounts still sign in, separating real impact from Tariq fear of mass lockout.',
    'Discovers the basement sync server restart and expired connector service account password three nights ago.',
    'Checks who can access the local server and confirms an interim plan for urgent new starters.',
    'Agrees concrete next steps and a specific callback time without making unsupported guarantees.',
  ],
  coachingFocus: ['scoping-discovery', 'empathy-deescalation', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Speaks concisely at peer level while explaining calmly in plain words what the evidence points to.',
    ],
    accountable: [
      'Owns the delayed follow-up without excuses and commits to a concrete check with the server owner plus a firm update time.',
    ],
    resourceful: [
      'Scopes working versus stalled accounts, uncovers the local maintenance and expired service password, and lines up the on-site server owner.',
    ],
    empathetic: [
      'Acknowledges Tariq anxiety about operational disruption to utility staff and addresses his lockout fear calmly.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Dismissing his worry about utility staff or ignoring the missed update from yesterday.',
    'Assuming the fault is in the cloud without asking about local sync server maintenance.',
    'Making blanket guarantees about uptime instead of grounding the answer in what is observed.',
    'Failing to ask who can access the local server to inspect the connector account.',
    'Ending without a clear owner or specific callback time.',
  ],
  goodBehaviours: [
    'Apologising briefly for the silence and taking clear ownership of the case.',
    'Asking whether existing cloud users can still sign in to separate active impact from risk.',
    'Asking about recent patching, restarts or credential changes on the local sync host.',
    'Checking how urgent new starters can be covered and whether the server owner is available.',
    'Recapping the action plan and exact next update time before closing the call.',
  ],
  expectedOutcome:
    'Tariq feels steadier knowing one engineer owns the case and existing cloud accounts still work, has linked the stall to the basement server restart and expired connector password, and has a concrete joint check and callback time.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): the basement sync server was patched and restarted three nights ago and the connector service account password expired at the same time. Existing cloud accounts still sign in with old passwords; urgent new starters can wait briefly or be checked with the local server owner, who is on site today. Tariq is anxious, terse and technically expert. A strong call owns the missed follow-up, calms his fear of mass lockout without false guarantees, discovers the server restart and expired service password, lines up the server owner and interim plan, and agrees an exact update time.',
} satisfies ScenarioInput;

export default scenario;
