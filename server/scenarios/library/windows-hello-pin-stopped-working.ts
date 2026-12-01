import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard follow-up scenario. Everything here is fictional: people, organisation and case.
// Windows is a real product, so the scenario describes only what the customer sees and was told,
// in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): the
// company security team pushed a refreshed sign-in policy to the design department device group
// yesterday afternoon without telling desktop support first. That policy disrupted facial
// recognition and PIN sign-in across the newly issued batch of laptops assigned to that group.
// Affected staff can still sign in with their regular work password as an interim fallback, while
// older laptops in the distribution building still accept PIN sign-in normally.
//
// Klara is frustrated, intermediate and terse on a follow-up call after getting no response to
// yesterday's ticket. A strong call owns the missed follow-up without excuses, respects her terse
// pace with sharp focused questions, confirms the password fallback, contrasts affected versus
// unaffected device groups, uncovers yesterday's security policy push without blaming anyone,
// promises no instant fix, and agrees concrete next steps and an update time.

const scenario = {
  id: 'windows-hello-pin-stopped-working',
  version: 1,
  title: 'Windows Hello facial recognition and PIN sign-in stopped working',
  shortTitle: 'Windows Hello sign-in stopped',
  listSummary:
    'A desktop support lead chases a follow-up case after Windows Hello sign-in stopped on new laptops.',
  summary:
    'Sev B core follow-up call. Klara Lindner at Adventure Works Cycles reports that Windows Hello facial recognition and PIN sign-in suddenly stopped working across a newly issued batch of Windows laptops. She is frustrated and terse after waiting on an earlier ticket. Practise crisp discovery, follow-up ownership, and realistic next steps.',
  tags: ['sev b', 'core', 'windows hello', 'sign-in', 'follow-up', 'terse customer'],
  estimatedMinutes: 11,

  product: { id: 'windows-11', area: 'Windows Hello sign-in' },
  caseReference: 'SIM-510038',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'windows',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },

  issueType: 'sign-in-access',
  impact: 'medium',
  startingTemperature: 'frustrated',
  proficiency: 'intermediate',
  style: 'terse',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Klara Lindner',
    speaker: 'female',
    role: 'Desktop Support Lead',
    organisation: 'Adventure Works Cycles',
    background:
      'Klara leads desktop support for an engineering and manufacturing firm, handling laptop rollouts, sign-in help and floor-walk tickets. She knows Windows client administration well, though central identity and security policies sit with a separate security team. She dislikes long speeches and values engineers who ask targeted questions.',
    voice:
      'Terse, practical and brisk. Gives short factual answers without extra padding, gets sharper if asked to repeat details already in the ticket, and relaxes noticeably when someone owns the case cleanly and asks sharp, relevant questions.',
  },
  environment: {
    details: [
      'Adventure Works Cycles recently issued a fresh batch of Windows laptops to staff in its main design office.',
      'Klara manages local device builds and floor support, while a separate security team controls enterprise sign-in policies.',
      'Older managed laptops remain in use in a separate distribution building across the yard.',
      'Staff rely on quick sign-in throughout the day as they move between workshops and desks.',
    ],
  },
  affectedUsers: {
    low: { count: 3, summary: 'Three product designers on the new laptop batch.' },
    medium: {
      count: 18,
      summary: 'Eighteen staff in the design department using the newly issued batch of laptops.',
    },
    high: {
      count: 65,
      summary:
        'Sixty-five staff across product design and workshop engineering on the new rollout.',
    },
  },
  customerObjective:
    'Find out why facial recognition and PIN sign-in suddenly stopped on the new laptops and get a clear plan to restore normal sign-in.',
  customerExpectation:
    'An owner who takes charge of the follow-up, explains in plain words what to check next, respects what works in the meantime, and gives a clear time for when she will hear back.',
  desiredOutcome:
    'Klara has a named owner, understands how the recent security policy change ties to the device group, keeps staff working on their fallback sign-in in the meantime, and knows when she will hear back.',
  previousTroubleshooting: [
    'Klara rebooted two of the affected laptops and checked camera hardware on both; the cameras work normally.',
    'Klara tried re-enrolling a PIN on one test laptop and saw a notice saying the option was unavailable.',
  ],
  recentChanges: [
    "Klara's desktop team rolled out this batch of laptops two weeks ago and Windows Hello worked fine until yesterday.",
  ],

  publicBrief: {
    issue: 'Facial recognition and PIN sign-in stopped working on newly issued Windows laptops.',
    impact: {
      low: 'A few designers have lost quick sign-in, generating minor helpdesk noise.',
      medium:
        'A newly issued department batch lost quick sign-in, causing steady helpdesk tickets.',
      high: 'Dozens of workshop and design staff lost quick sign-in, overwhelming desktop support.',
    },
    objective:
      'Own the follow-up cleanly, scope affected groups and recent policy changes, and agree concrete next steps.',
    knownContext:
      'Klara Lindner leads desktop support at Adventure Works Cycles. She is terse, practical and frustrated by waiting.',
    previousContact:
      'Klara logged this ticket late yesterday after quick sign-in stopped across new laptops. No engineer has contacted her yet.',
    environment:
      'Managed Windows laptops in a corporate environment with a separate security policy team.',
  },
  brief: {
    situation:
      'A desktop support lead is following up because facial recognition and PIN sign-in suddenly stopped working across a newly issued batch of Windows laptops. She is frustrated and terse.',
    goal: 'Acknowledge the missed update without excuses, take ownership, use focused questions to scope fallback access, device differences and recent changes, and agree clear next steps with a time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      "You cannot inspect her company's laptops or security policies in this practice call, so rely on what she tells you.",
    ],
  },

  openingCore:
    'Facial recognition and PIN sign-in suddenly stopped working across our newly issued batch of Windows laptops.',
  impactVariants: {
    low: {
      summary:
        'Three designers flagged it so far, and I want to stop it spreading before more call in.',
      detail:
        'Only three people on the new batch have logged tickets today, though I do not want the rest of the rollout hitting the same wall.',
      deadline: 'I would like a clear diagnosis before the end of tomorrow.',
    },
    medium: {
      summary:
        'Eighteen design staff on the new batch lost quick sign-in and my service desk queue is backing up.',
      detail:
        'Eighteen people in the design office wake up their laptops a dozen times a day between lab benches and desks. Every one of them is pinging my team asking why their camera and PIN quit.',
      deadline: 'I need a clear plan to share with our IT manager by late afternoon.',
    },
    high: {
      summary:
        'Sixty-five staff across design and workshop engineering lost quick sign-in and my desk is flooded.',
      detail:
        'Sixty-five engineers on our new fleet rollout are raising tickets nonstop, and several workshops are complaining about delays logging into shared test benches.',
      deadline: 'Our head of engineering wants an update before the afternoon shift handover.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a ticket late yesterday about Windows Hello quitting on our new laptop batch, and nobody has called back. I need someone owning this today.',
      brief:
        'Klara logged a ticket late yesterday about Windows Hello failing on new laptops and has had no callback.',
    },
    escalated: {
      opening:
        'This is my second call since yesterday about our new laptops losing facial and PIN sign-in, and I still have no owner or answer.',
      brief:
        'Klara has chased support twice about Windows Hello failing on new laptops with no named owner.',
    },
    closure: {
      opening:
        'I am calling back on the Windows Hello ticket. Facial and PIN sign-in came back on the new batch, so I want to wrap up and confirm our notes.',
      brief:
        'Klara expects confirmation that quick sign-in is restored and clarity on how to avoid policy clashes next time.',
    },
  },
  priorHistory: [
    {
      when: 'Late yesterday',
      summary:
        'Klara raised a case after newly issued laptops stopped accepting facial recognition and PIN sign-in.',
    },
    {
      when: 'This morning',
      summary:
        'More users on the same batch reported the issue while Klara waited for an assigned engineer.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-hello-prompt',
      text: 'At the lock screen, both facial recognition and PIN say the sign-in option is currently unavailable and ask for another sign-in method.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'Even going into account sign-in settings shows the PIN and face choices greyed out.',
      simple:
        'At the lock screen, facial recognition and PIN both say the option is unavailable and ask for another sign-in method.',
    },
    {
      id: 'kf-closure-restored',
      text: 'After the policy sync ran this morning, staff on the design batch can register and use their PIN and camera sign-in again.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Staff on the design batch can use their PIN and camera sign-in again this morning.',
    },
    {
      id: 'kf-new-batch',
      text: 'These are brand-new corporate laptops we rolled out to the design group two weeks ago, all managed centrally.',
      intents: ['environment'],
      simple:
        'These are new managed corporate laptops rolled out to the design group two weeks ago.',
    },
    {
      id: 'kf-tried-reboots',
      text: 'I rebooted two machines, verified the cameras work in video calls, and tried setting up a fresh PIN, which is greyed out.',
      intents: ['already_tried'],
      simple:
        'I restarted two machines, confirmed the cameras work, and tried setting up a new PIN, which is greyed out.',
    },
    {
      id: 'kf-outcome',
      text: 'I want an owner, a straight answer on why those options vanished, and clear next steps for working with our security team.',
      intents: ['expected_outcome'],
      simple:
        'I want one owner, a clear reason why those options vanished, and next steps with our security team.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-timing',
      intents: ['timing_onset'],
      text: 'Reports started coming in sometime yesterday afternoon, right after lunch.',
      confirmedText:
        'The first ticket came in around three o clock yesterday afternoon, and everyone else noticed it after restarting overnight.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-settings-banner',
      intents: ['error_message'],
      cues: ['banner', 'message in settings', 'greyed out', 'says in settings', 'managed by'],
      checking: 'Let me check the test laptop sitting beside me.',
      text: 'At the top of the sign-in options page there is a note saying some settings are managed by the organisation.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-policy-settings',
      intents: ['environment', 'account_details'],
      cues: [
        'exact policy',
        'policy settings',
        'certificate',
        'trust model',
        'tenant config',
        'intune profile',
      ],
      text: "I do not have read access to the security team's policy profiles. Only the enterprise security admins can inspect the exact toggles.",
      whoKnows: 'our enterprise security team',
    },
    {
      id: 'uf-event-logs',
      intents: ['error_message', 'reproducibility'],
      cues: ['event viewer', 'diagnostic log', 'provisioning log', 'detailed log'],
      text: 'I have not pulled the detailed Windows sign-in diagnostic logs off the laptops yet.',
      whoKnows: 'my desktop engineering colleague',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-trade-bike',
      text: 'The design floor is busy finishing prototypes for an autumn cycling show, so everyone is walking around with carbon frames.',
    },
    {
      id: 'if-badge-readers',
      text: 'Facilities replaced the building door badges last month too, though that is completely separate.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-password-fallback-works',
      importance: 'important',
      label: 'Staff still sign in with work passwords',
      statement:
        'Nobody is actually locked out of their laptop. Staff can still sign in using their normal work password as a fallback, so work is still moving even if it slows them down.',
      partialStatement:
        'People can still get onto their desktops, just not with the quick sign-in methods.',
      revealWhen:
        'Asks whether users are completely locked out or whether they can still sign in using their regular password or another fallback method.',
      intents: ['workaround', 'business_impact'],
      partialIntents: ['problem_description'],
      cues: [
        'locked out',
        'password',
        'sign in another way',
        'workaround',
        'work around',
        'fallback',
        'still log in',
        'still sign in',
        'in the meantime',
        'meantime',
        'can they still',
      ],
      hint: 'At least nobody is completely locked out of their desk today.',
      minDifficulty: 'starter',
      statementTerse:
        'Nobody is locked out; staff can still sign in with their regular work password.',
      statementSimple:
        'Nobody is locked out of their laptop. Staff can still sign in using their regular work password.',
      missedConsequence:
        'Without verifying password sign-in works, the engineer misjudges severity as a full lockout instead of calibrating response and interim guidance accurately.',
      betterQuestion:
        'Are affected staff completely locked out, or can they still sign in with their regular work password in the meantime?',
    },
    {
      id: 'hf-security-policy-push',
      importance: 'critical',
      label: 'Security pushed refreshed policy yesterday',
      statement:
        'I checked our internal change log just before calling: the security team pushed a refreshed sign-in policy specifically to that new department device group yesterday afternoon without letting desktop support know.',
      revealWhen:
        'Asks whether any policy, device profile, security baseline, or administrative change was pushed around yesterday afternoon.',
      intents: ['recent_changes'],
      cues: [
        'change',
        'changed',
        'policy',
        'pushed',
        'profile',
        'security team',
        'baseline',
        'group',
        'yesterday',
        'rolled out',
        'modified',
      ],
      hint: 'Our security team does push device profiles independently from my desk.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'Security pushed a refreshed sign-in policy to that department device group yesterday afternoon.',
      statementSimple:
        'The security team pushed a refreshed sign-in policy to that department device group yesterday afternoon. They did not inform desktop support.',
      missedConsequence:
        "Missing yesterday's targeted policy push leaves the engineer troubleshooting local cameras or laptop hardware instead of coordinating policy review with security.",
      betterQuestion:
        'Did your security or endpoint team push any refreshed sign-in policy or device profile yesterday?',
    },
    {
      id: 'hf-older-building-unaffected',
      importance: 'important',
      label: 'Older laptops in other building work normally',
      statement:
        'Our older managed laptops over in the distribution building still accept PIN sign-in completely normally today. It is only this newly issued department group that lost it.',
      revealWhen:
        'Asks whether all laptops across the organisation are affected or whether other buildings, device models, or groups still sign in normally.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'other laptops',
        'other buildings',
        'older laptops',
        'everyone',
        'all devices',
        'only this batch',
        'only that group',
        'working fine',
        'unaffected',
        'who else',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Older laptops in the distribution building still accept PIN sign-in normally; only the new department group fails.',
      statementSimple:
        'Older laptops in the distribution building still accept PIN sign-in normally. Only this newly issued department group is affected.',
      missedConsequence:
        'Failing to contrast affected versus unaffected groups makes it much harder to prove the trigger is group-scoped rather than a tenant-wide outage.',
      betterQuestion:
        'Do older laptops or staff in other buildings still sign in with a PIN normally, or is every device affected?',
    },
    {
      id: 'hf-security-contact-available',
      importance: 'helpful',
      label: 'Security policy lead available in one hour',
      statement:
        'The security engineer who manages those sign-in policies is wrapping up a workshop and can join a joint troubleshooting session in about an hour if we send over what to compare.',
      revealWhen:
        'Asks who on the security team can inspect or compare the policy and when they are available to join.',
      intents: ['account_details', 'urgency_deadline'],
      cues: [
        'who from security',
        'security engineer',
        'security contact',
        'join a call',
        'available',
        'who can inspect',
        'who manages',
        'work with',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Our security engineer is free in about an hour to join and compare the policy profiles.',
      statementSimple:
        'The security engineer who handles those policies is free in about an hour to join a call and compare the profiles.',
      missedConsequence:
        'Without identifying the right security contact and availability, the next step stalls on back-and-forth emails.',
      betterQuestion:
        'Who on your security team can review that sign-in policy with us, and when are they free to join?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-faulty-batch-hardware',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I worried we got a dodgy hardware batch of cameras or security chips on these new laptops.',
      truth:
        "In this story the cameras work normally and sign-in ran fine for two weeks until yesterday's security policy push hit that specific device group.",
    },
  ],

  curveballs: [
    {
      id: 'cb-tired-of-chasing',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Look, last time I logged a follow-up with support, three different people asked me the exact same questions and nothing moved for two days. Are you actually staying on this?',
      followUp: 'I just want to know whether you own this or I am getting handed off again.',
      expectedResponse:
        'Acknowledge the frustration without defending past tickets, confirm clearly that you own the case, recap what you already noted so she never repeats herself, and give a specific follow-up time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, trust: -6 },
    },
    {
      id: 'cb-manager-update-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'My IT manager is walking into a review meeting in ninety minutes and wants a straight answer on whether quick sign-in will be back today.',
      followUp: 'Can I tell him it will be sorted before five o clock?',
      expectedResponse:
        'Acknowledge the meeting calmly without guaranteeing a fix time, summarise the clear working hypothesis and password fallback she can share, and commit to a joint review once her security engineer is free.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -5 },
    },
  ],
  allowedCurveballs: [
    'previous-bad-experience',
    'deadline',
    'unsupported-guarantee',
    'ask-manager',
  ],

  expectedDiscoveryAreas: [
    'Exact message shown on lock screen and settings',
    'Whether users can still sign in with a password',
    'Which buildings or laptop groups work normally',
    'Any policy or profile pushed yesterday afternoon',
    'Who from security can review the policy next',
  ],
  successCriteria: [
    'Apologises cleanly for the delayed callback without excuses and states clear personal ownership.',
    "Matches Klara's terse, practical pace with focused questions rather than long speeches.",
    'Discovers that password sign-in works as a fallback, older laptops in the other building are unaffected, and security pushed a refreshed policy yesterday afternoon.',
    'Avoids blaming the security team or promising an unverified restore time.',
    'Agrees a concrete next step involving her security engineer and sets a specific callback time.',
  ],
  coachingFocus: ['scoping-discovery', 'ownership-next-steps', 'clarity'],
  careExpectations: {
    communicate: [
      'Keeps questions brief and pointed for a terse technical lead and recaps key findings cleanly without making her repeat herself.',
    ],
    accountable: [
      'Owns the missed follow-up without excuses, stays as named owner, avoids guessing fix times, and commits to an exact update time.',
    ],
    resourceful: [
      'Checks whether password fallback keeps staff working, compares affected and unaffected device groups, and probes recent policy pushes.',
    ],
    empathetic: [
      'Acknowledges the burden of fielding repeated desktop tickets while waiting on support without being overly wordy.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Ignoring the missed follow-up or making excuses about ticket queues.',
    'Talking in long rambling paragraphs to a terse desktop support lead.',
    'Blaming the security team for pushing a policy without telling desktop support.',
    'Treating the problem as a faulty laptop batch before comparing working groups and recent policy changes.',
  ],
  goodBehaviours: [
    "Taking ownership right away and apologising briefly for yesterday's silence.",
    'Checking first whether staff can still sign in with their work passwords in the meantime.',
    "Comparing the affected new batch against older laptops in other buildings and asking about yesterday's policy changes.",
    'Agreeing to compare the working and affected policy profiles with her security engineer at a specific time.',
  ],
  expectedOutcome:
    "Klara has a named owner, understands how yesterday's group-scoped policy push compares with unaffected laptops, keeps staff working on password sign-in in the meantime, and has a concrete time for the joint policy review.",
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): the security team pushed a refreshed sign-in policy to the design department device group yesterday afternoon without alerting desktop support. Older laptops in the distribution building still accept PIN sign-in normally, and affected staff can still sign in with their normal work password as a fallback. Klara is frustrated, intermediate and terse on a follow-up call. A strong call apologises cleanly for the missed follow-up, stays crisp, uncovers the fallback, unaffected building and policy push without blaming security, refuses to guarantee a fix time, and sets a clear joint review time.',
} satisfies ScenarioInput;

export default scenario;
