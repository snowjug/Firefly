import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge high-severity escalated scenario. Everything here is fictional: people, organisation
// and case. Windows is a real product, so the scenario describes only what the customer sees and
// was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): an
// overnight update rollout bundled a fresh storage driver for one particular front-desk laptop
// hardware model, causing dozens of those clinic machines to loop straight into a startup recovery
// screen. Crucially, the exact same rollout wave is STILL scheduled to hit two larger hospital
// wings at midday unless paused immediately. Other laptop models in the same clinics restarted
// cleanly after the update, and reception desks have spare thin-client terminals available for
// urgent patient bookings while recovery is coordinated.
//
// Sanjay is angry, expert, demanding and calling on an escalated case where earlier contact felt
// slow and unowned. A strong call takes immediate executive ownership without defensiveness,
// recognises patient-care urgency, urgently asks about ongoing rollout waves (triggering the
// crucial pause before midday!), isolates the single hardware model and bundled storage driver,
// surfaces the thin-client reception bridge, handles manager/credibility challenges calmly,
// makes zero unverified fix-time guarantees, and establishes a strict update cadence.

const scenario = {
  id: 'windows-boot-loop-after-fleet-patch',
  version: 1,
  title: 'Clinic laptops restarting repeatedly into recovery after overnight updates',
  shortTitle: 'Clinic laptops restarting into recovery',
  listSummary:
    'An IT operations director escalates after clinic laptops loop into recovery following overnight updates.',
  summary:
    'Sev A advanced escalated call. Sanjay Deshmukh, IT Operations Director at Liberty Medical Group, escalates after dozens of front-desk clinic laptops keep restarting into a recovery screen following an overnight update rollout. He is angry, expert and demanding. Practise crisis ownership, stopping wider blast radius, sharp isolation, and calm de-escalation.',
  tags: ['sev a', 'advanced', 'boot loop', 'escalated', 'outage', 'executive'],
  estimatedMinutes: 15,

  product: { id: 'windows-11', area: 'Startup and recovery' },
  caseReference: 'SIM-510039',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'windows',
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
    name: 'Sanjay Deshmukh',
    speaker: 'male',
    role: 'IT Operations Director',
    organisation: 'Liberty Medical Group',
    background:
      'Sanjay directs enterprise IT operations across outpatient clinics and regional hospital sites. He has deep infrastructure and endpoint deployment experience, speaks with crisp precision, and answers directly to the Chief Medical Officer when patient check-in systems stall. He has no tolerance for scripted replies or unclear ownership.',
    voice:
      'Forceful, clipped and demanding. Uses accurate technical terms, pushes back on basic checklists or vague timelines, and presses for senior ownership. Never abusive. Cools steadily when an engineer takes decisive command, stops wider blast radius first, and sets exact update times.',
  },
  environment: {
    details: [
      'Liberty Medical Group runs Windows laptops across outpatient clinic reception desks and hospital administration wings.',
      'Overnight monthly patch waves are managed centrally by the internal endpoint operations team.',
      'Front-desk staff use the laptops to check in arriving patients and pull up appointment schedules.',
      "Each regional clinic has a small local IT technician presence backed by Sanjay's central operations desk.",
    ],
  },
  affectedUsers: {
    low: { count: 8, summary: 'Eight reception clerks at one small outpatient clinic.' },
    medium: {
      count: 35,
      summary: 'Thirty-five reception and booking staff across four outpatient clinics.',
    },
    high: {
      count: 140,
      summary:
        'Over a hundred front-desk staff across regional outpatient clinics, delaying patient check-in.',
    },
  },
  customerObjective:
    'Contain the outbreak immediately, keep urgent clinic bookings moving, get senior technical traction on recovery, and establish clear executive updates.',
  customerExpectation:
    'An owner who takes charge immediately, explains in plain words what actions come first, helps protect clinics in the meantime, and commits to exact times when he will hear back.',
  desiredOutcome:
    'Sanjay has one senior-backed case owner, immediately pauses pending rollout waves, isolates the affected hardware model, activates the reception bridge in the meantime, and agrees a firm update cadence.',
  previousTroubleshooting: [
    "Sanjay's technicians hard-rebooted several affected laptops, and each machine went straight back into the recovery screen.",
    "Sanjay's team attempted automatic startup repair on two laptops with no recovery.",
  ],
  recentChanges: [
    "Sanjay's endpoint team deployed an overnight monthly update wave across the outpatient clinic pilot ring.",
  ],

  publicBrief: {
    issue:
      'Front-desk clinic laptops keep restarting into a recovery screen after overnight updates.',
    impact: {
      low: 'One small clinic reception desk has looping laptops, slowing patient check-in.',
      medium: 'Four outpatient clinics have looping front-desk laptops and growing patient queues.',
      high: 'Dozens of front-desk clinic laptops are down, disrupting outpatient check-in across sites.',
    },
    objective:
      'Take executive ownership, limit wider blast radius, isolate what fails, and agree urgent updates.',
    knownContext:
      'Sanjay Deshmukh directs IT operations at Liberty Medical Group. He is an angry, expert leader escalating an unresolved outage.',
    previousContact:
      "Sanjay's team raised a priority case early this morning after laptops failed to boot. They were bounced between queues with no owner.",
    environment:
      'Managed fleet of clinic Windows laptops patched centrally overnight. You cannot view his fleet tools on this call.',
  },
  brief: {
    situation:
      'An IT operations director is escalating after dozens of front-desk clinic laptops began restarting repeatedly into a recovery screen following an overnight update rollout. Earlier contact went nowhere and patient check-in is disrupted.',
    goal: 'Take immediate ownership without excuses, address patient impact, uncover any ongoing blast radius and hardware patterns, explore an interim reception bridge, and agree exact update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      "You cannot access Liberty Medical Group's fleet or deployment tools in this practice call, so rely on what Sanjay tells you.",
    ],
  },

  openingCore:
    "Dozens of our front-desk clinic laptops are stuck restarting straight into a recovery screen after last night's update rollout.",
  impactVariants: {
    low: {
      summary:
        'Eight reception desks at one outpatient clinic are down, slowing morning check-ins.',
      detail:
        'Eight front-desk clerks at our Westside clinic cannot boot their machines, so staff are sharing two unaffected desks.',
      deadline: 'We need clear recovery steps before the afternoon clinic opens.',
    },
    medium: {
      summary:
        'Thirty-five reception staff across four clinics cannot boot their laptops and queues are building in waiting rooms.',
      detail:
        'Four outpatient clinics lost their reception laptops simultaneously at opening time, and clinic managers are calling my desk nonstop.',
      deadline: 'Our Chief Operating Officer expects a concrete recovery plan within the hour.',
    },
    high: {
      summary:
        'Over a hundred front-desk clinic staff cannot sign in, patient check-in queues are backing up across sites, and we are losing clinical time.',
      detail:
        'Dozens of reception laptops across our outpatient clinics failed to boot when desks opened. Over a hundred front-desk staff are disrupted and the Chief Medical Officer is already on my line asking what is happening.',
      deadline:
        'I have to brief clinical leadership in thirty minutes with concrete containment and next steps.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling back on the critical case my team raised at dawn about clinic laptops looping into recovery. Nobody has updated us.',
      brief:
        "Sanjay's team logged a critical case early this morning about looping clinic laptops and received no update.",
    },
    escalated: {
      opening:
        'My team logged a critical outage hours ago about clinic laptops looping into recovery, and we have been passed between queues with no owner. I need someone taking command now.',
      brief:
        'Sanjay is escalating after his team was bounced between queues while dozens of clinic laptops remain stuck in recovery.',
    },
    closure: {
      opening:
        'I am calling on the clinic laptop recovery case. The affected desks are back online and rollout waves are held, so let us confirm post-incident actions before closing.',
      brief:
        'Sanjay expects confirmation that desks are stable, a summary of findings, and next steps for preventing a repeat rollout issue.',
    },
  },
  priorHistory: [
    {
      when: 'Early this morning',
      summary:
        "Liberty Medical Group's service desk opened a priority case after front-desk laptops entered a startup recovery loop.",
    },
    {
      when: 'One hour ago',
      summary:
        "The case was reassigned twice without an engineer contacting Sanjay's operations desk.",
    },
  ],

  knownFacts: [
    {
      id: 'kf-recovery-loop',
      text: 'The laptops power on, flash a startup stop screen for a split second, reboot themselves, and drop straight into the blue recovery options menu.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'Every time we let them restart they repeat the exact same cycle.',
      simple:
        'The laptops turn on, flash a startup stop screen, restart, and land on the recovery menu every time.',
    },
    {
      id: 'kf-closure-back',
      text: 'The pilot clinics are back up after rolling back the offending package on affected units, and we kept the wider wave paused.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple:
        'The pilot clinics are back up after rolling back the package, and the wider wave is paused.',
    },
    {
      id: 'kf-endpoint-team',
      text: 'My central endpoint operations team manages patching and has local technicians on site at the major clinics right now.',
      intents: ['environment', 'account_details'],
      simple:
        'My central endpoint team manages patching and we have local technicians at the clinics.',
    },
    {
      id: 'kf-tried-repair',
      text: 'Hard reboots and built-in automatic startup repair made zero difference on the units we tested.',
      intents: ['already_tried'],
      simple: 'Hard restarts and automatic startup repair did not fix the laptops we tested.',
    },
    {
      id: 'kf-outcome',
      text: 'I want one accountable owner, immediate senior engineering engagement on recovery, and a strict executive update schedule.',
      intents: ['expected_outcome'],
      simple:
        'I want one accountable owner, senior engineering engagement on recovery, and a strict update schedule.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-exact-count',
      intents: ['affected_scope'],
      text: 'Reports are still coming in from clinics as desks open, somewhere north of forty machines so far.',
      confirmedText:
        'Our live desk tracker now shows forty-six laptops stuck in the loop across six outpatient clinics.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-safe-mode-check',
      intents: ['already_tried', 'reproducibility'],
      cues: ['safe mode', 'uninstall update', 'recovery options', 'last known', 'roll back'],
      checking: 'Let me check the chat from my lead field technician.',
      text: 'My field lead reports that booting into safe mode also loops, though the recovery command prompt can still see the system drive once unlocked.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-crash-dump',
      intents: ['error_message', 'reproducibility'],
      cues: ['memory dump', 'crash dump', 'minidump', 'stop code text', 'exact driver file'],
      text: 'Nobody has pulled a crash dump off a looping machine yet; my technicians are busy keeping clinics running.',
      whoKnows: 'my senior endpoint engineer',
    },
    {
      id: 'uf-recovery-keys-count',
      intents: ['account_details', 'environment'],
      cues: ['bitlocker', 'recovery key', 'encryption key', 'escrow'],
      text: 'I believe all encryption recovery keys are escrowed centrally, though I have not checked every single serial number personally.',
      whoKnows: 'our endpoint security lead',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-cmo-visit',
      text: 'The regional health board happened to schedule an inspection walk-through at our main clinic this afternoon.',
    },
    {
      id: 'if-telecom-upgrade',
      text: 'Our phone switchboard had a separate minor hiccup last week, completely unrelated to laptops.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-midday-wave-still-armed',
      importance: 'critical',
      label: 'Midday rollout still scheduled for hospital wings',
      statement:
        'Wait — our deployment ring for two much larger hospital wings is STILL scheduled to start installing this exact same rollout automatically at midday unless my team pauses it right now.',
      partialStatement:
        'This overnight run was only our first outpatient ring; larger deployment rings follow automatically on schedule.',
      revealWhen:
        'Asks whether the update rollout is still active, whether more machines or sites are scheduled to receive it next, or whether the deployment has been paused.',
      intents: ['recent_changes', 'affected_scope', 'urgency_deadline'],
      partialIntents: ['environment'],
      cues: [
        'paused',
        'pause',
        'stopped',
        'still rolling',
        'still scheduled',
        'more machines',
        'next wave',
        'wider rollout',
        'ring',
        'deployment',
        'spread',
        'stop the rollout',
      ],
      hint: 'Last night was only the first rollout ring in our patch schedule.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'The same rollout is still scheduled to hit two large hospital wings at midday unless paused now.',
      statementSimple:
        'This exact same update wave is still scheduled to hit two larger hospital wings at midday unless my team pauses it right now.',
      missedConsequence:
        'Failing to check whether the rollout is paused allows the exact same boot loop to strike two major hospital wings at midday, multiplying the outage.',
      betterQuestion:
        'Has that update rollout been paused already, or are other sites still scheduled to receive it today?',
    },
    {
      id: 'hf-single-model-storage-driver',
      importance: 'critical',
      label: 'Only one hardware model with new storage driver loops',
      statement:
        'Looking across our inventory report, every single looping machine is the exact same compact reception laptop model that also pulled down a freshly bundled storage driver last night. Every other laptop model in those exact same clinics patched and restarted cleanly.',
      revealWhen:
        'Asks whether all laptop models are failing or whether the loop only affects one specific hardware model, driver, or component bundled in the rollout.',
      intents: ['reproducibility', 'affected_scope', 'recent_changes'],
      cues: [
        'model',
        'hardware',
        'driver',
        'storage',
        'same model',
        'other models',
        'all laptops',
        'what was included',
        'bundled',
        'worked fine',
        'restarted cleanly',
      ],
      hint: 'Oddly, several laptops in the exact same reception rooms came back up without a scratch.',
      minDifficulty: 'starter',
      statementTerse:
        'Only one reception laptop model that received a freshly bundled storage driver is looping; all other models restarted cleanly.',
      statementSimple:
        'Every looping machine is the same reception laptop model that received a new storage driver last night. All other laptop models restarted cleanly.',
      missedConsequence:
        'Without isolating the single model and bundled storage driver, engineering chases a broad OS update bug instead of targeting the driver rollback and model exclusion.',
      betterQuestion:
        'Is this happening across all laptop models in the clinics, or only one specific hardware model or driver package?',
    },
    {
      id: 'hf-spare-thin-clients',
      importance: 'important',
      label: 'Spare thin-client terminals available at reception',
      statement:
        'Every outpatient clinic still keeps two or three spare thin-client booking terminals in the reception storeroom that connect directly to our central clinical desktop. They are slower to set out, but they work right now for urgent patient bookings.',
      revealWhen:
        'Asks whether clinics have spare machines, alternative terminals, or any temporary workaround to keep urgent patient check-in moving.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'spare',
        'backup',
        'alternative',
        'other terminals',
        'in the meantime',
        'meantime',
        'keep check-in moving',
        'urgent bookings',
        'temporary',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Clinics have spare thin-client terminals in reception storerooms that work for urgent bookings now.',
      statementSimple:
        'Each clinic keeps spare thin-client terminals in the reception storeroom. Staff can bring them out now for urgent patient bookings.',
      missedConsequence:
        'Without prompting for an operational bridge, reception stays stalled while technical recovery takes place.',
      betterQuestion:
        'Do the clinics have spare terminals or another way to keep urgent patient check-in moving in the meantime?',
    },
    {
      id: 'hf-lead-engineer-standing-by',
      importance: 'helpful',
      label: 'Senior endpoint engineer available with test unit',
      statement:
        'My senior endpoint engineer, Priya, already has one looping laptop on her workbench with encryption keys ready and can test a driver rollback live on a call with your specialist.',
      revealWhen:
        'Asks who on his technical team can partner directly with support right now or whether a test laptop is available on a workbench.',
      intents: ['account_details', 'reproducibility'],
      cues: [
        'technical contact',
        'who can work with',
        'engineer',
        'test machine',
        'workbench',
        'available now',
        'partner',
        'point of contact',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'My senior endpoint engineer has a looping unit on her workbench ready to test recovery live.',
      statementSimple:
        'My senior endpoint engineer already has a looping laptop on her workbench with recovery keys ready to test a fix live.',
      missedConsequence:
        'Failing to line up his workbench engineer slows down specialist engagement and live validation of recovery steps.',
      betterQuestion:
        'Who on your engineering team can join a live recovery session right now, and do they have a looping laptop ready to test?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-every-device-bricked',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Your monthly security patch has clearly broken Windows across our entire fleet and needs an emergency global recall.',
      truth:
        'In this story other laptop models patched cleanly; only one hardware model that pulled a freshly bundled storage driver is looping, and pausing the midday wave immediately prevents hospital wings from being hit.',
    },
  ],

  curveballs: [
    {
      id: 'cb-demand-duty-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 8, whenOwnershipUnclear: true },
      statement:
        'My team has already wasted hours being bounced around queues. Put your duty manager and a senior Windows recovery engineer on this line right now.',
      followUp: 'Give me a name and tell me who actually has authority to drive this.',
      expectedResponse:
        'Do not deflect or get defensive. Apologise briefly for the queue bounce, take explicit ownership straight away, explain how you are engaging the duty manager and recovery specialist without abandoning the call, and commit to an exact update time.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-cmo-briefing-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9, whenImpactUnacknowledged: true },
      statement:
        "I have to walk into the Chief Medical Officer's office in twenty-five minutes. Give me a straight commitment on whether those clinic desks will be back before afternoon appointments.",
      followUp: 'Yes or no — can I tell clinical leadership the laptops will be back by lunch?',
      expectedResponse:
        'Acknowledge the briefing without promising a recovery time. Give concrete facts to share: pausing the midday wave, using spare thin-clients for check-in, and starting specialist recovery on his workbench test unit, with a firm callback time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -7 },
    },
    {
      id: 'cb-challenge-authority',
      type: 'challenge-credibility',
      trigger: { earliestTurn: 6, latestTurn: 10 },
      statement:
        'Have you ever actually run a Sev A healthcare recovery before, or are you reading off a standard desktop script?',
      followUp:
        'Show me you understand the clinical risk here rather than asking textbook questions.',
      expectedResponse:
        'Stay calm and non-defensive, validate the clinical stakes clearly, point straight to the high-leverage actions underway (stopping the midday blast radius, isolating the driver/model, keeping reception running, bringing in recovery engineering), and state your exact update cadence.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, trust: -6 },
    },
  ],
  allowedCurveballs: ['ask-manager', 'deadline', 'challenge-credibility', 'unsupported-guarantee'],

  expectedDiscoveryAreas: [
    'Whether more deployment waves are still scheduled',
    'Which laptop models fail versus restart cleanly',
    'What drivers or packages were bundled overnight',
    'Temporary reception options to keep clinic check-ins moving',
    'Who on his team can join live recovery testing',
  ],
  successCriteria: [
    'Takes immediate executive ownership, apologises cleanly for earlier queue bouncing, and acknowledges clinical patient impact.',
    'Asks urgently whether the update rollout is paused, uncovering the midday hospital wave before wider damage occurs.',
    'Isolates that only one laptop hardware model with a freshly bundled storage driver is looping while other models restarted cleanly.',
    'Surfaces the spare thin-client terminals for urgent reception bookings in the meantime and identifies his workbench engineer for specialist pairing.',
    'Handles manager, deadline, and credibility pressure calmly without promising a recovery time, and agrees an exact update schedule.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      "Matches an expert executive's concise, decisive style, skips basic checklist fluff, and summarises containment actions cleanly.",
    ],
    accountable: [
      'Owns the escalated failure cleanly without excuses, engages senior specialists and duty management transparently, never guesses fix times, and commits to a firm update cadence.',
    ],
    resourceful: [
      'Prioritises stopping further blast radius (pausing the midday wave), isolates the single affected hardware model and storage driver, and secures the thin-client reception bridge.',
    ],
    empathetic: [
      'Names the real-world clinical pressure (patient queues, Chief Medical Officer scrutiny, earlier queue transfers) calmly and stays composed under challenge.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Forgetting to check whether further patch waves are still scheduled to deploy at midday.',
    'Asking him to try basic reboots or startup repair steps his technicians have already exhausted.',
    "Arguing defensively about whether Microsoft's update or a third-party driver is to blame.",
    'Promising that all clinic laptops will be restored before afternoon appointments without verified recovery results.',
  ],
  goodBehaviours: [
    'Owning the escalation immediately, acknowledging the clinical impact, and asking first whether remaining patch rings are paused.',
    'Comparing affected versus unaffected laptop models to isolate the bundled storage driver.',
    'Prompting for an operational reception bridge (spare thin-clients) so patient check-in continues.',
    'Engaging his workbench engineer alongside a recovery specialist and agreeing a crisp update rhythm.',
  ],
  expectedOutcome:
    'Sanjay has a named accountable owner, immediately pauses the midday hospital rollout wave, deploys spare thin-client terminals at clinic reception in the meantime, pairs his workbench engineer with recovery specialists on the isolated model and driver, and has a firm executive update schedule.',
  evaluatorNotes:
    "Root cause in the story (plausible, not confirmed on the call): an overnight update rollout bundled a new storage driver for one particular reception laptop model, causing boot loops into recovery while all other models restarted cleanly. Crucially, the same rollout is STILL scheduled to hit two larger hospital wings at midday unless paused right now. Clinics have spare thin-client terminals in reception storerooms for urgent bookings, and Sanjay's senior endpoint engineer has a looping unit ready on a workbench. A strong call takes immediate ownership, stops the midday blast radius first, isolates the hardware model and driver without arguing blame, activates the thin-client bridge, stays composed under manager/deadline pressure, promises no recovery time, and sets a strict update rhythm.",
} satisfies ScenarioInput;

export default scenario;
