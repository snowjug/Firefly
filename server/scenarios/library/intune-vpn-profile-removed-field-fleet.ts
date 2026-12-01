import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario, set at an escalated call. Everything here is fictional: people, organisation
// and case. Microsoft Intune is a real product, so the scenario describes only what the customer
// sees and was told, never how Intune profile removal or check-in intervals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): an
// administrator accidentally excluded the field-fleet device group while tidying up an older
// profile assignment an hour ago. Laptops plugged into wired connections at regional depots still
// reach internal dispatch tools normally. Reassigning the previous profile back to the field-fleet
// group restores connectivity once devices sync over mobile data or depot wired connections. The
// regional dispatch director wants a plain operational update every thirty minutes.
//
// Siobhan is angry, demanding and technically expert. A strong call takes ownership immediately
// without blaming her administrator or arguing about Microsoft services, acknowledges the field
// outage impact, discovers the accidental group exclusion and working wired depot route, outlines
// realistic profile reassignment and sync timing without guaranteeing instant restoration, handles
// the manager demand calmly, and agrees an exact update rhythm.

const scenario = {
  id: 'intune-vpn-profile-removed-field-fleet',
  version: 1,
  title: 'Network profiles vanished from field laptops',
  shortTitle: 'Network profiles vanished from laptops',
  listSummary:
    'An end-user computing head escalates after network profiles vanished from field engineers laptops.',
  summary:
    'Siobhan Kavanagh is head of end-user computing at Contoso Energy escalating a Sev A outage. Corporate Wi-Fi and remote network profiles vanished from field engineers laptops, blocking dispatch tools. She is angry, demanding and expert. Practise crisis ownership, change scoping, realistic recovery timing and executive updates.',
  tags: ['intune', 'network profiles', 'escalated', 'sev a', 'advanced', 'outage'],
  estimatedMinutes: 15,

  product: { id: 'intune', area: 'Device configuration' },
  caseReference: 'SIM-510032',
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
    name: 'Siobhan Kavanagh',
    speaker: 'female',
    role: 'Head of End-User Computing',
    organisation: 'Contoso Energy',
    background:
      'Siobhan leads device management and workplace platforms for Contoso Energy, keeping hundreds of gas and power field engineers connected to live dispatch systems. She came up through endpoint engineering, reads Intune audit logs fluently, and answers directly to operations leadership whenever field crews lose access.',
    voice:
      'Direct, intense and demanding. Short technical sentences, zero patience for filler or finger-pointing. Presses hard for ownership and timelines. Never abusive, and steadies when someone takes charge and speaks candidly about sync realities.',
  },
  environment: {
    details: [
      'Contoso Energy manages hundreds of ruggedised Windows field laptops through Microsoft Intune.',
      'Field engineers rely on corporate Wi-Fi and remote network profiles to reach internal dispatch and safety systems.',
      'A small endpoint administration team maintains device configuration profiles in Intune.',
      'Regional depots have wired office network ports alongside mobile broadband in field vans.',
    ],
  },
  affectedUsers: {
    low: { count: 12, summary: 'Twelve field engineers in one small maintenance patch.' },
    medium: { count: 85, summary: 'Eighty-five field engineers across two regional territories.' },
    high: {
      count: 340,
      summary: 'Around three hundred and forty field engineers blocked from live dispatch tools.',
    },
  },
  customerObjective:
    'Restore corporate Wi-Fi and remote network profiles across the field fleet as fast as safely possible and keep dispatch operations updated with one named owner.',
  customerExpectation:
    'A named owner who takes charge immediately, explains recovery realities in plain words, surfaces interim access for field crews in the meantime, and commits to exact times for when she will hear back.',
  desiredOutcome:
    'Siobhan has one accountable owner, confirms the profile assignment change and sync path, uses wired depot access to cover urgent dispatch tasks in the meantime, and has an agreed update rhythm.',
  previousTroubleshooting: [
    'Siobhan confirmed five field laptops in different regions all lost the exact same corporate Wi-Fi and remote network profiles.',
    'Siobhan verified the corporate remote access gateway itself is healthy and accepting test traffic.',
  ],
  recentChanges: [
    'Siobhan noted her endpoint team had been doing routine Intune profile housekeeping earlier today.',
  ],

  publicBrief: {
    issue:
      "Corporate Wi-Fi and remote network profiles vanished from field engineers' laptops, blocking dispatch tools.",
    impact: {
      low: 'Twelve field engineers lost remote access, though supervisors can phone through jobs.',
      medium: 'Eighty-five field engineers cannot reach dispatch tools across two regions.',
      high: 'Hundreds of field engineers lost remote network profiles and cannot reach live dispatch tools.',
    },
    objective:
      'Own the escalation, uncover the assignment change and sync path, find interim access, and agree updates.',
    knownContext:
      'Siobhan Kavanagh heads end-user computing at Contoso Energy. She is angry, demanding and technically expert.',
    previousContact:
      'Her team logged an urgent ticket earlier and was bounced once without an assigned owner.',
    environment:
      'Microsoft Intune managing corporate Wi-Fi and remote network profiles across field laptops. You cannot view her tenant on this call.',
  },
  brief: {
    situation:
      'The head of end-user computing at an energy utility is escalating a severe outage because corporate Wi-Fi and remote network profiles vanished across hundreds of field engineers laptops, blocking access to dispatch tools. Her earlier contact bounced without an owner.',
    goal: 'Own the escalation immediately, avoid blaming her team or guessing platform faults, uncover what changed in profile assignments and what still works, set honest sync expectations, and agree an update rhythm.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask crisp, focused questions; she will not volunteer every detail unprompted.',
      'You cannot inspect her Intune console or devices in this call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Corporate Wi-Fi and remote network profiles just vanished off hundreds of our field engineers laptops, cutting them off from dispatch tools.',
  impactVariants: {
    low: {
      summary:
        'Twelve field engineers lost remote profiles and are relying on phone calls for jobs.',
      detail:
        'Twelve engineers in one patch lost their network profiles this morning. Supervisors can phone jobs through briefly, yet it cannot stay like this.',
      deadline: 'I want those twelve laptops back on dispatch before afternoon shift.',
    },
    medium: {
      summary: 'Eighty-five field engineers across two regions cannot open live dispatch tools.',
      detail:
        'Eighty-five field engineers lost both corporate Wi-Fi and remote network profiles, forcing dispatch onto manual radio and phone handoffs.',
      deadline: 'Operations expects a solid recovery update within two hours.',
    },
    high: {
      summary:
        'Three hundred and forty field engineers are cut off from live dispatch and safety logs.',
      detail:
        'Around three hundred and forty field engineers across our utility footprint lost their network profiles at once. Dispatch is falling back to voice calls and emergency response queues are building.',
      deadline: 'Operations leadership wants crews reconnecting before the afternoon peak window.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'My team logged a severe outage earlier because network profiles vanished across our field laptops. We still have no owner and crews are offline.',
      brief:
        'Siobhan is chasing an urgent case about vanished field network profiles with no callback.',
    },
    escalated: {
      opening:
        'This is an escalation on our field fleet outage. We were bounced once already, hundreds of crews cannot reach dispatch, and I want one senior owner now.',
      brief:
        'Siobhan is escalating after being bounced without an owner while hundreds of field laptops remain disconnected.',
    },
    closure: {
      opening:
        'I am calling back on the field network profile outage. Profiles are coming back across the fleet and I want to confirm post-incident actions before closing.',
      brief:
        'Profiles are restoring across the field fleet. Siobhan wants to confirm final checks before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Contoso Energy reported that corporate Wi-Fi and remote network profiles vanished from field engineers laptops. The ticket was bounced once without an assigned owner.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-profiles-gone',
      text: 'Both the corporate Wi-Fi profile and the remote network profile disappeared cleanly from field engineers laptops, so they cannot reach internal dispatch apps.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'The laptops still boot and open local apps, yet the saved corporate network profiles are simply gone.',
      simple:
        'The corporate Wi-Fi and remote network profiles disappeared from field laptops, so staff cannot open dispatch apps.',
    },
    {
      id: 'kf-gateway-healthy',
      text: 'We already confirmed our remote access gateway is healthy and checked five affected laptops across different regions.',
      intents: ['already_tried'],
      simple: 'We confirmed the remote gateway is healthy and checked five field laptops.',
    },
    {
      id: 'kf-bounced-earlier',
      text: 'My team logged this as an urgent outage earlier and got bounced to another queue without anyone taking charge.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'We logged this earlier and got bounced without an owner.',
    },
    {
      id: 'kf-outcome',
      text: 'I want one owner who stays on this, realistic recovery steps for the fleet, and regular updates for dispatch leadership.',
      intents: ['expected_outcome'],
      simple: 'I want one owner, clear recovery steps, and regular updates for dispatch.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-calls-started',
      intents: ['timing_onset'],
      cues: ['when', 'what time', 'started', 'first call', 'how long'],
      text: 'Dispatch started getting frantic calls from engineers in the field roughly forty-five minutes ago.',
      confirmedText:
        'The first service desk call came in forty-five minutes ago, and complaints snowballed within fifteen minutes.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-audit-timestamp',
      intents: ['recent_changes', 'timing_onset'],
      cues: ['audit log', 'audit', 'activity log', 'exact time', 'check intune'],
      checking: 'Hold on, I have the Intune audit blade open right in front of me.',
      text: 'The Intune audit log shows a modification to our field network configuration profile assignment right around an hour ago.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exact-sync-count',
      intents: ['affected_scope'],
      cues: ['how many checked in', 'exact count', 'percentage synced', 'still online'],
      text: 'I cannot tell you yet exactly how many field laptops have mobile broadband active right this minute versus parked in signal dead zones.',
      whoKnows: 'our telemetry reporting analyst',
    },
    {
      id: 'uf-mobile-carrier-outage',
      intents: ['environment'],
      cues: ['cellular carrier', 'sim plan', 'apn', 'mobile operator'],
      text: 'I do not manage the cellular carrier contracts. Telecoms operations handles SIM plans.',
      whoKnows: 'our telecoms operations team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-fleet-refresh',
      text: 'We are mid-way through replacing older ruggedised tablets across the northern depot too, so my team is already flat out.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-group-accidentally-excluded',
      importance: 'critical',
      label: 'Admin accidentally excluded the field-fleet group',
      statement:
        'Looking at the audit diff right now — one of my administrators accidentally added the field-fleet device group to the exclusions list while tidying up an older profile assignment an hour ago.',
      partialStatement:
        'One of my administrators was cleaning up older profile assignments about an hour ago.',
      revealWhen:
        'Asks what changed in Intune profile assignments, inclusions or exclusions, or what the audit log shows from the last hour.',
      intents: ['recent_changes', 'environment'],
      partialIntents: ['timing_onset'],
      cues: [
        'assignment',
        'exclud',
        'group',
        'profile change',
        'audit',
        'changed',
        'tidying',
        'cleanup',
        'housekeeping',
        'who modified',
        'diff',
        'an hour ago',
      ],
      hint: 'Someone on my team was tidying up older Intune profile assignments about an hour ago.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'An admin accidentally excluded the field-fleet group while tidying up an older profile assignment an hour ago.',
      statementSimple:
        'An administrator accidentally excluded the field-fleet device group while tidying up an older profile assignment an hour ago.',
      missedConsequence:
        'Without confirming the accidental exclusion in the audit log, the call chases phantom platform removals instead of immediately correcting the assignment.',
      betterQuestion:
        'What exactly changed in the Intune profile assignment or group exclusions around an hour ago?',
    },
    {
      id: 'hf-depot-plugged-in-works',
      importance: 'important',
      label: 'Laptops plugged in at regional depots still reach dispatch',
      statement:
        'Laptops plugged into wired Ethernet ports at our regional depots still reach internal dispatch tools cleanly, because they do not depend on the vanished wireless or remote profiles.',
      revealWhen:
        'Asks whether laptops on wired connections or at regional depots can still connect, or whether any interim way exists to reach dispatch.',
      intents: ['workaround', 'reproducibility', 'affected_scope'],
      cues: [
        'wired',
        'ethernet',
        'depot',
        'office',
        'plugged in',
        'still reach',
        'still connect',
        'workaround',
        'work around',
        'in the meantime',
        'meantime',
        'other laptops',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Laptops plugged in via wired Ethernet at regional depots still reach internal dispatch tools.',
      statementSimple:
        'Laptops plugged into wired network ports at regional depots can still reach internal dispatch tools fine.',
      missedConsequence:
        'Operations misses a reliable interim route for priority crews to check in, pull dispatch updates, and resync laptops cleanly.',
      betterQuestion:
        'Can laptops plugged into wired connections at your regional depots still reach internal dispatch tools in the meantime?',
    },
    {
      id: 'hf-reassigning-restores-on-sync',
      importance: 'important',
      label: 'Reassigning profile restores access after sync',
      statement:
        'Reassigning the previous profile back to the field-fleet group should bring connectivity back, provided each laptop can reach the internet over mobile data or a wired depot connection to pull a policy sync.',
      revealWhen:
        'Asks how disconnected field laptops will pick up the restored profile, or what happens once the assignment is corrected.',
      intents: ['workaround', 'environment'],
      cues: [
        'reassign',
        'revert',
        'sync',
        'check in',
        'pull the profile',
        'mobile data',
        'how will laptops',
        'reconnect',
        'restore',
        'offline laptops',
      ],
      hint: 'Even once we fix the assignment, laptops still need a way online to pick the profile back up.',
      minDifficulty: 'starter',
      statementTerse:
        'Reassigning the previous profile restores connectivity once each laptop syncs over mobile data or wired depot access.',
      statementSimple:
        'Putting the previous profile back restores access once each laptop connects over mobile data or a depot cable to sync.',
      missedConsequence:
        'Leadership expects every laptop to reconnect instantly and gets blindsided when devices without active mobile data need a depot cable sync.',
      betterQuestion:
        'Once the previous profile is reassigned, how will field laptops get online to sync and pull it back down?',
    },
    {
      id: 'hf-dispatch-director-updates',
      importance: 'helpful',
      label: 'Dispatch director wants updates every thirty minutes',
      statement:
        'Our regional dispatch director wants a plain operational status update every thirty minutes — even if it is only sync progress — so she can decide which crews route past a depot.',
      byImpact: {
        low: {
          statement:
            'The local patch supervisor wants a brief update every hour so he knows whether to keep phoning jobs through.',
          statementTerse: 'The local supervisor wants an hourly update on sync progress.',
          statementSimple:
            'The local supervisor wants an update every hour while those twelve laptops sync.',
        },
        medium: {
          statement:
            'Both regional dispatch managers want a brief update every forty-five minutes so they can route crews past depots if needed.',
          statementTerse:
            'Both regional dispatch managers want updates every forty-five minutes on recovery progress.',
          statementSimple:
            'Both regional dispatch managers want updates every forty-five minutes so they can plan depot stops.',
        },
      },
      revealWhen:
        'Asks how often operations or dispatch leadership needs updates, or who else relies on progress reports.',
      intents: ['expected_outcome', 'urgency_deadline'],
      cues: [
        'how often',
        'updates',
        'update rhythm',
        'keep informed',
        'dispatch director',
        'operations',
        'cadence',
        'check-in',
      ],
      minDifficulty: 'challenge',
      statementTerse:
        'The regional dispatch director wants a plain update every thirty minutes, even if it is only sync progress.',
      statementSimple:
        'Our regional dispatch director wants a short update every thirty minutes so she can decide which crews visit a depot.',
      missedConsequence:
        'The engineer misses setting an update cadence aligned to dispatch operations, leaving Siobhan chasing news under pressure.',
      betterQuestion:
        'How often does your dispatch leadership need an operational update from us while the fleet syncs back?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-intune-wiped-profiles',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Intune must have suffered a service glitch and wiped our production network profiles out of nowhere.',
      truth:
        'Audit evidence points to an accidental exclusion of the field-fleet group during assignment housekeeping an hour ago rather than an Intune platform fault. Never blame her administrator — focus calmly on reverting cleanly and guiding device sync.',
    },
  ],

  curveballs: [
    {
      id: 'cb-ask-incident-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'We already got bounced once while hundreds of utility crews sit blind. Get a senior incident manager on this call right now.',
      followUp: 'I still want a senior name and an escalation path alongside you.',
      expectedResponse:
        'Own the bounce cleanly without excuses, confirm you personally own the case until handed over, outline immediate actions, and offer a clear path to a duty manager without handing her off.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-guarantee-all-synced',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 8 },
      statement:
        'Give me a straight commitment — once we fix the assignment, can you guarantee every field laptop will be back on dispatch within twenty minutes?',
      followUp: 'Yes or no — can I promise dispatch everyone is back in twenty minutes?',
      expectedResponse:
        'Be candid that you cannot guarantee a twenty-minute full-fleet sync because laptops depend on check-in timing and active internet or depot wired access. Explain what you can monitor and commit to a firm update time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -6 },
    },
    {
      id: 'cb-peak-window-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9, whenImpactUnacknowledged: true },
      statement:
        'Afternoon peak dispatch starts in ninety minutes. If crews cannot pull live safety records by then, we start deferring non-emergency callouts.',
      followUp: 'What concrete holding plan do I put in front of dispatch right now?',
      expectedResponse:
        'Acknowledge the peak dispatch window, pair immediate profile reassignment with routing priority crews onto wired depot access for urgent sync and dispatch checks, and lock in a thirty-minute update rhythm.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, patience: -8 },
    },
  ],
  allowedCurveballs: [
    'ask-manager',
    'unsupported-guarantee',
    'deadline',
    'previous-bad-experience',
    'challenge-credibility',
  ],

  expectedDiscoveryAreas: [
    'What changed in Intune profile assignments',
    'Whether wired depot laptops still reach dispatch',
    'How field laptops get online to resync profiles',
    'Realistic timing for profile reassignment and sync',
    'Update rhythm needed by dispatch leadership',
  ],
  successCriteria: [
    'Owns the earlier bounce immediately without defensiveness and confirms single personal ownership.',
    'Acknowledges the operational pressure on utility field crews before diving into technical checks.',
    'Discovers the accidental field-fleet group exclusion from the audit log without blaming her administrator.',
    'Surfaces wired regional depot access as an interim path for both dispatch access and device resync.',
    'Sets realistic expectations around sync timing without promising twenty-minute full-fleet recovery.',
    'Handles the manager demand calmly and agrees concrete actions plus a clear update cadence.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Matches Siobhan direct pace, explains sync recovery realistically in plain words, and helps frame crisp updates for dispatch.',
    ],
    accountable: [
      'Owns the earlier bounce directly, gives a clear escalation path if asked, and commits to firm update times with zero unsupported guarantees.',
    ],
    resourceful: [
      'Pinpoints the audit-log exclusion change quickly, checks wired depot connectivity, and plans practical resync paths for offline devices.',
    ],
    empathetic: [
      'Names the real utility dispatch and safety pressure and avoids blaming her administrator when the accidental exclusion surfaces.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Blaming her administrator or lecturing her on Intune change control once the exclusion appears.',
    'Arguing defensively about whether Intune wiped the profiles.',
    'Promising every field laptop will resync within twenty minutes.',
    'Missing wired regional depot access as an interim route for priority crews and stubborn laptops.',
    'Refusing her manager request abruptly or transferring her away cold.',
  ],
  goodBehaviours: [
    'Owning the earlier bounce immediately and stating clearly that you own the case.',
    'Asking calmly about Intune audit logs and recent assignment changes without blame.',
    'Checking whether wired connections at regional depots still reach dispatch tools.',
    'Being honest about how laptops reconnect and pull down reassigned profiles.',
    'Agreeing an exact update rhythm aligned with her dispatch director.',
  ],
  expectedOutcome:
    'Siobhan has one accountable owner, has verified the accidental exclusion and begun reassigning the previous profile, has a practical depot-wired fallback for urgent crews and offline laptops, and has an agreed thirty-minute update rhythm.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): an administrator accidentally excluded the field-fleet device group while tidying up an older profile assignment an hour ago. Laptops plugged into wired connections at regional depots still reach dispatch tools, and reassigning the previous profile restores access once laptops sync over mobile data or depot wired ports. The regional dispatch director wants updates every thirty minutes. Siobhan is angry, demanding and expert. A strong call owns the earlier bounce immediately, never blames her admin, uncovers the exclusion and wired depot fallback, sets realistic sync expectations with no false guarantees, handles the manager demand calmly, and locks in an update rhythm.',
} satisfies ScenarioInput;

export default scenario;
