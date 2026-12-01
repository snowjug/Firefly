import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario, set at a follow-up call. Everything here is fictional: people, organisation and
// case. Microsoft Intune (Windows Autopilot) is a real product, so the scenario describes only what
// the customer sees and was told, never how Autopilot ESP internals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): laptops
// imaged on Friday finished automated onboarding cleanly. On Monday someone added a large legacy
// security agent as a required blocking app during setup, and its installer waits for a hidden
// reboot that stalls provisioning indefinitely. Urgent new joiners can use spare loaner laptops
// already built last month while the blocking app list is trimmed and retested. Security requested
// the legacy agent before desktop handoff, so removing it from the blocking list needs a quick nod
// from the security lead.
//
// Darius is frustrated, terse and technically expert. A strong call owns the missed follow-up
// cleanly, matches his technical pace, isolates what changed between working Friday builds and
// stalled Monday builds, uncovers the legacy security agent and spare loaner laptops for urgent new
// joiners, avoids false fix promises, and agrees next steps with an exact callback time.

const scenario = {
  id: 'intune-autopilot-esp-stuck-provisioning',
  version: 1,
  title: 'New Windows laptops stall during automated setup',
  shortTitle: 'Windows laptops stall during setup',
  listSummary:
    'A modern workplace engineer follows up because new Windows laptops stall during automated setup.',
  summary:
    'Darius Jankauskas is a modern workplace engineer at Proseware Electronics following up on a Sev B case. New Windows laptops stall on the setup progress screen during automated onboarding. He is frustrated, terse and expert. Practise owning a follow-up, change-based scoping, surfacing interim options and firm next steps.',
  tags: ['autopilot', 'intune', 'follow-up', 'sev b', 'core', 'expert customer'],
  estimatedMinutes: 12,

  product: { id: 'intune', area: 'Windows Autopilot' },
  caseReference: 'SIM-510031',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'setup-deployment',
  impact: 'high',
  startingTemperature: 'frustrated',
  proficiency: 'expert',
  style: 'terse',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Darius Jankauskas',
    speaker: 'male',
    role: 'Modern Workplace Engineer',
    organisation: 'Proseware Electronics',
    background:
      'Darius builds and maintains automated Windows onboarding and device profiles at Proseware Electronics. He knows Autopilot and Intune inside out and takes pride in zero-touch builds. A large batch of new engineering hires starts soon, his earlier ticket went quiet, and he has zero patience for generic checklists.',
    voice:
      'Terse, exact and technically fluent. Answers in crisp fragments, pushes back if asked elementary network questions, and respects sharp diagnostic logic. Eases when someone owns the follow-up directly, focuses on what changed in the build pipeline, and commits to concrete times.',
  },
  environment: {
    details: [
      'Proseware Electronics provisions new Windows laptops using Windows Autopilot and Microsoft Intune.',
      'Devices run through the setup progress screen to install required company apps and security baselines before desktop sign-in.',
      'Darius administers device profiles alongside a separate information security team.',
      'New hire laptops are staged in batches at the central build bench.',
    ],
  },
  affectedUsers: {
    low: { count: 3, summary: 'Three replacement laptops stalled on the build bench.' },
    medium: { count: 15, summary: 'Fifteen new hire laptops stalled ahead of next week intake.' },
    high: {
      count: 42,
      summary: 'Forty-two new engineering and sales joiners starting Monday without laptops.',
    },
  },
  customerObjective:
    'Unblock automated Windows laptop provisioning quickly, keep Monday new joiners equipped, and have one named engineer own the case.',
  customerExpectation:
    'An engineer who takes charge of the follow-up, skips basic scripts, explains in plain words what to test first, helps keep joiners covered in the meantime, and says when he will hear back.',
  desiredOutcome:
    'Darius has a clear owner, has narrowed the stall to the newly added blocking app, has an interim plan for urgent new joiners using ready stock, and knows when he will hear back.',
  previousTroubleshooting: [
    'Darius wiped and retried three test laptops on two different office networks, and all three stalled at the same phase.',
    'Darius checked the Intune service health blade and confirmed no active provisioning incidents.',
  ],
  recentChanges: [
    'Darius confirmed the Windows Autopilot profile settings and hardware model stayed identical from last week.',
  ],

  publicBrief: {
    issue: 'New Windows laptops stall on the setup progress screen during automated onboarding.',
    impact: {
      low: 'Three bench builds are held up, with no immediate staff start date at risk.',
      medium: 'Fifteen new hire laptops are stalled ahead of next week onboarding.',
      high: 'Forty-two new joiners start Monday and their automated laptop builds are stalled.',
    },
    objective:
      'Own the follow-up, pinpoint what changed in provisioning, find interim cover, and agree next steps.',
    knownContext:
      'Darius Jankauskas is a modern workplace engineer at Proseware Electronics. He is terse, expert and frustrated after waiting on an open case.',
    previousContact:
      'Darius opened a case yesterday afternoon after three bench builds timed out. No engineer has contacted him yet.',
    environment:
      'Windows Autopilot with Microsoft Intune provisioning company laptops. You cannot view his Intune tenant during this call.',
  },
  brief: {
    situation:
      'A modern workplace engineer is following up on an open case because new Windows laptops stall on the setup progress screen during automated onboarding. He has heard nothing since logging the case yesterday and forty-two joiners start soon.',
    goal: 'Own the missed follow-up directly, scope what changed since the last clean build, check for an interim plan for urgent new joiners, and agree concrete next steps with a firm callback time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask sharp, peer-level questions; he is terse and will not volunteer every detail.',
      'You cannot view his Intune console or device logs in this call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'New Windows laptops are stalling indefinitely on the setup progress screen during automated onboarding.',
  impactVariants: {
    low: {
      summary: 'Three spare laptops are stuck on my bench, though nobody starts this week.',
      detail:
        'Three replacement machines timed out on the bench. Manageable for now, yet I cannot leave automated builds broken.',
      deadline: 'I need builds green again by the end of the week.',
    },
    medium: {
      summary: 'Fifteen new hire laptops are stalled and orientation starts next week.',
      detail:
        'Fifteen laptops for our regional intake all stalled on the progress screen. Building them by hand would eat the whole week.',
      deadline: 'We have to ship those fifteen laptops by Thursday afternoon.',
    },
    high: {
      summary:
        'Forty-two new joiners start Monday and automated laptop builds are completely stuck.',
      detail:
        'Forty-two engineering and sales hires arrive Monday morning. Every fresh laptop we stage stalls on the setup progress screen until it times out.',
      deadline: 'HR expects laptops ready for collection by Friday afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a case yesterday about our Autopilot builds stalling on the setup screen. Nobody called back and my new-hire bench is backing up.',
      brief:
        'Darius logged a case yesterday about stalled Autopilot builds and received no update. He is short on patience.',
    },
    escalated: {
      opening:
        'This is my second chase on our stalled Windows builds, and I still have no owner. Forty-two joiners start Monday and I need real progress.',
      brief:
        'Darius is escalating after repeated delays with no assigned owner while new-hire laptops remain stalled.',
    },
    closure: {
      opening:
        'I am calling back on the stalled Autopilot setup case. Test laptops are finishing cleanly again and I want to confirm wrap-up before closure.',
      brief: 'Builds are completing again. Darius wants to review root cause and close cleanly.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday afternoon',
      summary:
        'Darius reported that new Windows laptops stalled on the setup progress screen during automated onboarding. No engineer had followed up.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-stalls-apps-phase',
      text: 'Every new laptop passes device registration, then sits indefinitely on the apps step of the setup progress screen until the timeout hits.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'It stays stuck showing one remaining app installing for over an hour before timing out.',
      simple:
        'Laptops register fine, then get stuck on the apps step of the setup screen until they time out.',
    },
    {
      id: 'kf-retried-networks',
      text: 'I wiped and retried three laptops across two office networks and checked service health. Same hang every time.',
      intents: ['already_tried'],
      simple:
        'I wiped and retried three laptops on two networks, and they all hung at the same step.',
    },
    {
      id: 'kf-logged-yesterday',
      text: 'I raised this case yesterday afternoon and received zero follow-up.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I logged this case yesterday and nobody followed up.',
    },
    {
      id: 'kf-outcome',
      text: 'I need one engineer owning this, a fast way to isolate the stalled step, and a firm update time.',
      intents: ['expected_outcome'],
      simple: 'I want one owner, a clear way to isolate the stall, and a firm update time.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-timeout-window',
      intents: ['environment', 'timing_onset'],
      cues: ['timeout', 'how long', 'minutes', 'hours', 'wait'],
      text: 'Our setup progress timeout is set fairly long — somewhere around an hour or so before it gives up.',
      confirmedText: 'Yes, the timeout is set to sixty minutes before the screen fails.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-status-counter',
      intents: ['error_message', 'environment'],
      cues: [
        'which step',
        'which phase',
        'how many apps',
        'counter',
        'device setup',
        'account setup',
      ],
      checking: 'Let me glance at the laptop sitting on my bench.',
      text: 'It is sitting in device setup under apps, stuck on the final required app without moving.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-agent-switches',
      intents: ['environment'],
      cues: ['install switches', 'silent flag', 'exit code', 'return code', 'installer log'],
      text: 'I did not package that vendor installer myself, so I do not have its silent return codes to hand.',
      whoKnows: 'our security packaging team',
    },
    {
      id: 'uf-hr-start-stagger',
      intents: ['business_impact'],
      cues: ['stagger', 'hr schedule', 'remote joiners', 'shipping cutoff'],
      text: 'I do not control which joiners are remote versus coming into the office Monday. HR onboarding holds that roster.',
      whoKnows: 'HR onboarding',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-dock-shortage',
      text: 'Our docking station shipment is also running late from the supplier, which is a whole separate headache.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-legacy-security-agent-added',
      importance: 'critical',
      label: 'Legacy security agent added as a blocking app Monday',
      statement:
        'Actually, on Monday a colleague added a large legacy security agent to the required blocking app list during setup, and we know its installer often sits waiting for a hidden reboot.',
      partialStatement: 'Someone did adjust the required app list at the start of this week.',
      revealWhen:
        'Asks what apps are in the required blocking list, or whether any app or installer was added or changed since the last working build.',
      intents: ['recent_changes', 'environment'],
      partialIntents: ['timing_onset'],
      cues: [
        'required app',
        'blocking app',
        'app list',
        'added',
        'changed',
        'new app',
        'security agent',
        'installer',
        'reboot',
        'monday',
        'since last',
        'esp',
      ],
      hint: 'We did add one extra mandatory package to the onboarding list at the start of the week.',
      minDifficulty: 'starter',
      statementTerse:
        'Monday someone added a large legacy security agent as a required blocking app, and it waits on a hidden reboot.',
      statementSimple:
        'On Monday someone added a large older security app to the required setup list, and that installer waits for a hidden restart.',
      missedConsequence:
        'Without isolating the newly added blocking app, the engineer chases network or Intune platform faults while builds keep stalling.',
      betterQuestion:
        'Was any app added or changed in your required blocking app list right before the stalls started?',
    },
    {
      id: 'hf-friday-laptops-fine',
      importance: 'important',
      label: 'Laptops built on Friday finished cleanly',
      statement:
        'Every laptop we ran through automated onboarding on Friday finished cleanly in under half an hour with zero stalls.',
      revealWhen:
        'Asks when automated onboarding last worked cleanly, or whether recent builds succeeded before this started.',
      intents: ['timing_onset', 'reproducibility'],
      cues: [
        'last worked',
        'worked before',
        'last successful',
        'friday',
        'last week',
        'when did it last',
        'finish cleanly',
        'previous batch',
        'before this',
      ],
      hint: 'Builds were sailing straight through right at the end of last week.',
      minDifficulty: 'starter',
      statementTerse: 'Laptops built on Friday finished onboarding cleanly with zero stalls.',
      statementSimple:
        'Laptops we set up on Friday finished automated onboarding smoothly with no stalls.',
      missedConsequence:
        'Missing the clean Friday baseline makes it harder to narrow the change window down to Monday morning.',
      betterQuestion:
        'When did your automated laptop builds last finish cleanly, and what changed after that?',
    },
    {
      id: 'hf-loaner-laptops-available',
      importance: 'important',
      label: 'Built loaner laptops available for priority new joiners',
      statement:
        'We do have a cupboard of spare loaner laptops already built last month that urgent Monday joiners can use while we trim the blocking list and retest.',
      revealWhen:
        'Asks whether there are spare or pre-built laptops, loaners, or any interim option so urgent new joiners are not left empty-handed.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'loaner',
        'spare',
        'already built',
        'in the meantime',
        'meantime',
        'urgent joiners',
        'backup laptops',
        'temporary',
        'stock',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'We have spare loaner laptops already built last month for urgent new joiners while we trim and retest.',
      statementSimple:
        'We have spare loaner laptops already set up last month that urgent new joiners can use while we test the fix.',
      missedConsequence:
        'The team panics about Monday morning onboarding instead of using ready loaners to protect urgent hires.',
      betterQuestion:
        'Do you have spare or pre-built loaner laptops urgent new joiners can use in the meantime while we test trimming the setup app list?',
    },
    {
      id: 'hf-security-lead-signoff',
      importance: 'helpful',
      label: 'Security lead must approve removing app from blocking list',
      statement:
        'Information security insisted that legacy agent be mandatory before handoff, so taking it off the blocking list to install after desktop sign-in needs a quick nod from our security lead.',
      revealWhen:
        'Asks whether Darius can remove or defer the app himself, or who needs to sign off changing the blocking list.',
      intents: ['account_details', 'workaround'],
      cues: [
        'who approves',
        'can you remove',
        'sign off',
        'approval',
        'security lead',
        'security team',
        'defer',
        'post-setup',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Security required the agent before handoff, so moving it off the blocking list needs a quick nod from our security lead.',
      statementSimple:
        'Our security lead asked for that agent to block setup, so I need a quick nod from them before moving it to install later.',
      missedConsequence:
        'The engineer assumes Darius can change the blocking list immediately without factoring in security sign-off.',
      betterQuestion:
        'Can you test moving that app off the blocking list right away, or does another team need to sign off first?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-intune-backend-hang',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Since the Autopilot profile did not change, this looks like an Intune service hang during app tracking.',
      truth:
        'Friday builds finished cleanly; adding a large legacy security agent that waits for a hidden reboot as a blocking app on Monday explains the stall.',
    },
  ],

  curveballs: [
    {
      id: 'cb-missed-callback-frustration',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'I logged this yesterday with full details and heard nothing. Are you actually staying on this case or am I starting over again?',
      followUp: 'Give me your name and when you are calling me back today.',
      expectedResponse:
        'Own the missed update briefly without excuses, confirm you are personally staying on the case, and agree a specific callback time.',
      minDifficulty: 'starter',
      effects: { temperature: 6, trust: -8, patience: -4 },
    },
    {
      id: 'cb-monday-joiners-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 8, whenImpactUnacknowledged: true },
      statement:
        'Forty-two new hires walk in Monday morning. If builds are still hanging on Friday afternoon, onboarding blows up.',
      followUp: 'What concrete move are we making today so Friday does not fail?',
      expectedResponse:
        'Acknowledge the Monday onboarding risk, highlight the test plan (excluding the newly added agent from the blocking list with security sign-off) plus loaner laptops as fallback, and set a specific follow-up time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -6 },
    },
  ],
  allowedCurveballs: [
    'previous-bad-experience',
    'deadline',
    'challenge-credibility',
    'unsupported-guarantee',
  ],

  expectedDiscoveryAreas: [
    'Which phase of setup progress is stalling',
    'When automated builds last finished cleanly',
    'Any app added to the required blocking list',
    'Who approves adjusting the blocking app list',
    'Spare laptops available for urgent new joiners',
  ],
  successCriteria: [
    'Owns the missed follow-up without excuses and takes personal ownership early.',
    'Matches Darius technical level and pins down the exact stalling phase (required apps in device setup).',
    'Compares clean Friday builds against Monday to uncover the newly added legacy security agent waiting on a reboot.',
    'Checks interim cover for urgent joiners and surfaces the pre-built loaner laptops.',
    'Agrees a clear test step, alignment with his security lead, and a firm callback time.',
  ],
  coachingFocus: ['scoping-discovery', 'ownership-next-steps', 'clarity'],
  careExpectations: {
    communicate: [
      'Uses concise peer-level questions and recaps the test plan clearly so Darius can brief his security lead quickly.',
    ],
    accountable: [
      'Owns yesterday silence cleanly and commits to a firm callback time to review test build results without guaranteeing build times.',
    ],
    resourceful: [
      'Uses the Friday-versus-Monday comparison to pinpoint the blocking app and surfaces ready loaner laptops to protect urgent hires.',
    ],
    empathetic: [
      'Recognises the stress of forty-two incoming hires and respects Darius engineering expertise.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Making Darius repeat basic network checks he already ran on two networks.',
    'Defending yesterday missed follow-up or blaming queue volume.',
    'Chasing an Intune platform outage without asking what changed in the required app list since Friday.',
    'Overlooking spare loaner laptops to shield Monday new joiners.',
    'Ending without a firm follow-up time to review the trimmed-list test.',
  ],
  goodBehaviours: [
    'Apologising briefly for yesterday silence and taking direct ownership.',
    'Asking which setup phase is hanging and when builds last finished cleanly.',
    'Asking what changed in the required blocking app list since Friday.',
    'Checking whether ready loaner laptops can cover urgent new joiners in the meantime.',
    'Confirming who needs to approve a test change and setting an exact update time.',
  ],
  expectedOutcome:
    'Darius has one accountable owner, has isolated the stall to the legacy security agent added Monday as a blocking app, has loaner laptops lined up for urgent joiners in the meantime, and has a firm callback time after testing.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): Friday builds finished cleanly; on Monday a large legacy security agent that waits for a hidden reboot was added as a required blocking app during setup. Spare loaner laptops built last month can cover urgent new joiners while the app list is trimmed (with a quick nod from the security lead) and retested. Darius is terse, frustrated and technically expert. A strong call owns the missed follow-up, avoids basic checklists, isolates Friday-vs-Monday app changes, surfaces the loaner fallback and security sign-off need, and sets an exact callback time.',
} satisfies ScenarioInput;

export default scenario;
