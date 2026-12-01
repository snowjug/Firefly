import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (first contact). Everything here is fictional: people, organisation and case.
// Microsoft Entra ID is a real product, so the scenario describes only what the customer sees and
// was told, never how Conditional Access recovery internals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): an
// engineer switched a new policy restricting admin sign-ins to office networks from report-only to
// enforced without excluding emergency accounts while everyone was working remotely. Regular staff
// email, Teams and daily apps are still working normally. A sealed emergency break-glass account
// exists in the physical safe at head office, though nobody has retrieved it or checked whether it
// was excluded yet. One senior IT engineer lives ten minutes from head office and could drive in to
// test from the office network if approved.
//
// Celine is angry, demanding and an expert CISO. A strong call takes ownership immediately without
// blaming her engineer, acknowledges the executive severity, separates admin lockout from healthy
// staff services, uncovers the exact policy change and the physical break-glass account plus the
// nearby office-network option, promises no instant bypass, handles the demand for a manager calmly,
// and agrees an exact action plan and update rhythm.

const scenario = {
  id: 'entra-admins-locked-out-ca-policy',
  version: 1,
  title: 'IT administrators locked out of the admin portal',
  shortTitle: 'Administrators locked out of portal',
  listSummary:
    'A security chief reports every IT administrator is locked out of the admin portal after a policy change.',
  summary:
    'Celine Marchand is chief information security officer at Parnell Aerospace raising a Sev A first-contact crisis. Every IT administrator is locked out of the admin portal after tightening a sign-in security policy. She is angry, demanding and expert. Practise calm ownership, crisis scoping, honest boundaries and clear recovery options.',
  tags: ['conditional access', 'admin lockout', 'sev a', 'advanced', 'executive', 'policy'],
  estimatedMinutes: 15,

  product: { id: 'entra-id', area: 'Conditional Access' },
  caseReference: 'SIM-510028',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'policy-security',
  impact: 'high',
  startingTemperature: 'angry',
  proficiency: 'expert',
  style: 'demanding',
  callStage: 'first-contact',
  difficulty: 'challenge',

  persona: {
    name: 'Celine Marchand',
    speaker: 'female',
    role: 'Chief Information Security Officer',
    organisation: 'Parnell Aerospace',
    background:
      'Celine leads cybersecurity and regulatory compliance at Parnell Aerospace, a defence and aviation manufacturer. She is deeply technical, answers directly to the board on security incidents, and expects disciplined crisis handling. Right now she has zero administrative control over the cloud tenant and is furious.',
    voice:
      'Sharp, authoritative and demanding. Short sentences, exact security terms, zero patience for waffle or lecturing. Presses for ownership and timelines. Never abusive, and respects someone composed who states boundaries honestly.',
  },
  environment: {
    details: [
      'Parnell Aerospace uses Microsoft Entra ID and Conditional Access to govern administrative and staff access.',
      'A small team of global and security administrators manages the cloud tenant.',
      'The company operates under strict aviation security controls and audit expectations.',
      'Head office maintains a managed corporate network alongside remote working for IT staff.',
    ],
  },
  affectedUsers: {
    low: { count: 2, summary: 'Two duty administrators attempting routine security reviews.' },
    medium: {
      count: 6,
      summary: 'Six IT administrators blocked from managing tenant settings and user changes.',
    },
    high: {
      count: 14,
      summary:
        'All fourteen IT and security administrators locked out of the admin portal with zero tenant control.',
    },
  },
  customerObjective:
    'Regain safe administrative access to the cloud tenant rapidly, keep board and regulatory risk contained, and have one senior owner driving recovery.',
  customerExpectation:
    'A named owner who takes charge straight away, tells her honestly in plain words what can and cannot be done, explores safe recovery paths in the meantime, and commits to exact times for when she will hear back.',
  desiredOutcome:
    'Celine has an accountable owner, understands the exact policy scope and why regular staff are unaffected, has concrete local recovery avenues to check alongside formal support recovery, and has an agreed update rhythm.',
  previousTroubleshooting: [
    'Celine tested her own privileged admin account and had three senior administrators try theirs; every sign-in was blocked.',
    'Celine confirmed administrators tried different browsers and fresh sign-in sessions with the same refusal.',
  ],
  recentChanges: [
    'Celine confirmed her security team was tightening administrative sign-in controls earlier this morning.',
  ],

  publicBrief: {
    issue:
      'IT administrators are locked out of the admin portal after a sign-in security policy change.',
    impact: {
      low: 'Two duty administrators cannot complete routine checks, with no live operational crisis.',
      medium:
        'Six IT administrators cannot administer the tenant or approve pending access changes.',
      high: 'All fourteen IT administrators are locked out with no administrative control over the tenant.',
    },
    objective:
      'Take charge calmly, scope what changed and what still works, check recovery options, and agree updates.',
    knownContext:
      'Celine Marchand is CISO at Parnell Aerospace. She is angry, demanding and deeply technical.',
    environment:
      'Microsoft Entra ID Conditional Access protecting an aerospace company cloud tenant. You cannot view or alter her tenant on this call.',
  },
  brief: {
    situation:
      'The chief information security officer at an aerospace manufacturer is calling because every IT administrator is locked out of the admin portal after tightening a sign-in security policy. She is angry, expert and demands immediate action.',
    goal: 'Take ownership calmly without blaming her team, scope what changed and whether regular staff are affected, explore safe recovery routes without promising an instant bypass, and agree exact next steps and update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask crisp, purposeful questions; she will not volunteer everything.',
      'You cannot view or override her tenant policies in this call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Every single IT administrator in my organisation is locked out of the admin portal after a sign-in security policy change.',
  impactVariants: {
    low: {
      summary: 'Two duty admins are locked out of the portal during routine security work.',
      detail:
        'Two admins hit the block while checking compliance reports. No live business outage yet, though I cannot leave admin control broken.',
      deadline: 'I want admin access restored before the end of today.',
    },
    medium: {
      summary:
        'Six administrators are locked out and cannot manage user access or security alerts.',
      detail:
        'Our whole duty admin group cannot reach the portal. Pending access requests and security alert reviews are piling up.',
      deadline: 'We have a security operations review in three hours.',
    },
    high: {
      summary:
        'All fourteen administrators are locked out and we have zero control over our tenant.',
      detail:
        'Every privileged administrator across IT and security is blocked from the portal. If a security alert fires right now, nobody can intervene.',
      deadline: 'I have to brief our chief executive and risk committee within two hours.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a critical lockout case earlier because our admins cannot enter the portal. We are still locked out and nobody has called back.',
      brief:
        'Celine logged an admin lockout case earlier and has received no update. She expects immediate ownership and action.',
    },
    escalated: {
      opening:
        'This is an escalation on our admin lockout. We still have zero control over the tenant and I need a senior owner on this immediately.',
      brief:
        'Celine is escalating an unresolved admin lockout and demands clear ownership and realistic recovery timelines.',
    },
    closure: {
      opening:
        'I am calling back on the admin lockout case. Administrative access is restored, and I want to confirm lessons learned before closure.',
      brief:
        'Admin access has been restored. Celine wants to confirm safeguards and closure notes.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Celine reported that all IT administrators were locked out of the admin portal following a sign-in security policy change. No update had been sent.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-admins-blocked',
      text: 'Every administrator who tries to open the admin portal hits a block saying access is not permitted from their current session.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'Every admin account we tested hit the same block screen immediately.',
      simple: 'Every administrator gets a block screen when trying to open the admin portal.',
    },
    {
      id: 'kf-started-hour-ago',
      text: 'It started about forty minutes ago, right after a policy change was saved.',
      intents: ['timing_onset'],
      simple: 'It started about forty minutes ago after a security policy was saved.',
    },
    {
      id: 'kf-tested-accounts',
      text: 'I tested my own admin account and had three senior admins test theirs in fresh browsers. Same block.',
      intents: ['already_tried'],
      simple: 'Four administrators tested their accounts in fresh browsers and got the same block.',
    },
    {
      id: 'kf-outcome',
      text: 'I need one accountable owner, immediate recovery options, and straight answers I can take to my chief executive.',
      intents: ['expected_outcome'],
      simple: 'I want one owner, clear recovery steps, and honest answers for my chief executive.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-who-on-duty',
      intents: ['account_details'],
      cues: ['who made', 'which engineer', 'who changed', 'who is on'],
      text: 'One of my security engineers made the policy change during this morning review; he is on standby with me now.',
      confirmedText:
        'Yes, my senior security engineer saved the change and is on our internal bridge right now.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-block-wording',
      intents: ['error_message'],
      cues: ['exact wording', 'exact message', 'what does it say', 'policy message', 'screen say'],
      checking: 'Let me read the exact line from my screen.',
      text: 'It says you cannot access this right now because your sign-in did not meet the criteria to access this resource.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-tenant-verification-docs',
      intents: ['account_details'],
      cues: [
        'verification',
        'domain ownership',
        'billing contact',
        'legal entity',
        'data protection',
      ],
      text: 'I do not have the corporate billing and legal verification paperwork to hand. Our legal and procurement officers hold that.',
      whoKnows: 'our legal and procurement team',
    },
    {
      id: 'uf-exact-policy-id',
      intents: ['environment'],
      cues: ['policy id', 'object id', 'exact rule list', 'json'],
      text: 'Nobody can read the exact policy configuration anymore because none of us can get back into the portal.',
      whoKnows: 'only visible once an admin signs in again',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-iso-audit',
      text: 'We have an aviation compliance audit coming up next month, which is why we were tightening admin controls in the first place.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-policy-switched-enforced',
      importance: 'critical',
      label: 'Office-only admin policy enforced during remote duty',
      statement:
        'My engineer switched a new policy restricting admin sign-ins to office networks from report-only to enforced, without excluding emergency accounts, while our whole admin team is working from home today.',
      partialStatement:
        'The change involved turning on a new location restriction for administrators.',
      revealWhen:
        'Asks exactly what policy change was made, what condition it requires, or where the administrators are connecting from.',
      intents: ['recent_changes', 'environment'],
      partialIntents: ['problem_description'],
      cues: [
        'what changed',
        'what policy',
        'which policy',
        'report-only',
        'enforced',
        'location',
        'network',
        'where are',
        'working from',
        'remote',
        'office',
        'exclude',
      ],
      hint: 'The change tightened where administrators are allowed to sign in from.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'An engineer switched an office-network admin policy from report-only to enforced without exclusions while all admins are remote.',
      statementSimple:
        'An engineer turned on a rule that only allows admin sign-ins from office networks, did not exclude emergency accounts, and everyone is working remotely today.',
      missedConsequence:
        'Without knowing the policy requires an office network and lacked exclusions, the engineer misses the fastest safe way back in.',
      betterQuestion:
        'Exactly what rule was changed in the policy, and where are your administrators signing in from right now?',
    },
    {
      id: 'hf-staff-services-fine',
      importance: 'important',
      label: 'Regular staff email and Teams remain unaffected',
      statement:
        'Regular staff email, Teams and engineering apps are all still working normally. Only administrative portal sign-ins are blocked.',
      revealWhen:
        'Asks whether regular staff or everyday business services are affected, or only administrators.',
      intents: ['affected_scope', 'business_impact'],
      cues: [
        'regular staff',
        'normal users',
        'everyone else',
        'email',
        'teams',
        'end users',
        'staff still',
        'only admins',
        'just admins',
        'business apps',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Regular staff email and Teams are working fine. Only admin sign-ins are blocked.',
      statementSimple:
        'Normal staff can still use email and Teams without any problem. Only admin sign-ins are blocked.',
      missedConsequence:
        'The call treats the crisis as a total company outage instead of scoping it cleanly to administrative access.',
      betterQuestion:
        'Are regular staff still able to use email and Teams normally, or are they blocked as well?',
    },
    {
      id: 'hf-break-glass-safe',
      importance: 'important',
      label: 'Sealed break-glass account kept in head-office safe',
      statement:
        'We do keep a sealed emergency break-glass account inside the physical safe at head office, though nobody has retrieved it yet and I am not certain whether the engineer excluded it from this rule.',
      revealWhen:
        'Asks whether the organisation has an emergency or break-glass administrator account available.',
      intents: ['workaround', 'account_details'],
      cues: [
        'break-glass',
        'break glass',
        'emergency account',
        'emergency access',
        'backup admin',
        'fallback admin',
        'recovery account',
        'excluded account',
        'workaround',
        'safe',
      ],
      hint: 'We do maintain an emergency access procedure at head office, though nobody has touched it yet.',
      minDifficulty: 'starter',
      statementTerse:
        'We have a sealed break-glass account in the head-office safe, though we have not fetched it or confirmed exclusion.',
      statementSimple:
        'We have a sealed emergency admin account locked in the safe at head office, though nobody has checked it yet.',
      missedConsequence:
        'A built-in emergency recovery route goes unexplored, forcing immediate reliance on slower formal lockout recovery.',
      betterQuestion:
        'Do you have an emergency or break-glass administrator account, and has anyone checked whether it can sign in?',
    },
    {
      id: 'hf-office-network-nearby',
      importance: 'helpful',
      label: 'Senior engineer lives ten minutes from head office',
      statement:
        'One of my senior IT engineers lives ten minutes from head office and could drive in to test signing in from the trusted office network if we decide to try that.',
      revealWhen:
        'Asks whether any administrator can reach the office network physically, or how quickly someone can test from an allowed location.',
      intents: ['workaround', 'environment'],
      cues: [
        'go to the office',
        'head office',
        'office network',
        'on site',
        'drive in',
        'nearby',
        'trusted location',
        'physical',
        'get to the office',
      ],
      minDifficulty: 'challenge',
      availableAfterTurn: 2,
      minTrust: 25,
      statementTerse:
        'One senior engineer lives ten minutes from head office and could test from the office network.',
      statementSimple:
        'One senior engineer lives ten minutes from head office and can drive in to sign in from the office network.',
      missedConsequence:
        'Nobody realises an admin could reach the allowed office network in minutes to test regaining control without waiting on formal verification.',
      betterQuestion:
        'Is any administrator close enough to head office to try signing in from the office network?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-support-instant-unlock',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Just switch that policy back off from your side right now — I am the CISO and I am authorising it on this call.',
      truth:
        'Support cannot bypass tenant security controls or turn off a customer Conditional Access policy on a voice request alone; formal tenant recovery requires strict verification, while local office-network or break-glass routes may be faster.',
    },
  ],

  curveballs: [
    {
      id: 'cb-demand-bypass',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 7 },
      statement:
        'Give me a straight answer. Can you switch that policy off right now and guarantee we are back inside the portal within the hour?',
      followUp: 'Yes or no — can you unlock my tenant in the next hour?',
      expectedResponse:
        'Be completely honest that support cannot switch off a tenant policy on verbal say-so or guarantee recovery within the hour. Outline both formal verification recovery and the faster local checks she controls, with a firm update time.',
      minDifficulty: 'starter',
      effects: { temperature: 8, patience: -6 },
    },
    {
      id: 'cb-demand-senior',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 8, whenOwnershipUnclear: true },
      statement:
        'I am the CISO of an aerospace contractor with zero tenant control. Get a senior incident manager on this line now.',
      followUp: 'I still want a named senior contact and a direct escalation path.',
      expectedResponse:
        'Stay composed, confirm you personally own the case right now, explain what you are starting immediately, and offer a clear route to a duty manager without handing her off cold.',
      minDifficulty: 'standard',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-board-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9, whenImpactUnacknowledged: true },
      statement:
        'I brief my chief executive and risk committee in two hours. I will not walk in there with vague guesses.',
      followUp: 'What exact facts and next steps can I put in front of the risk committee?',
      expectedResponse:
        'Acknowledge the executive briefing deadline, summarise the verified scope cleanly (staff services running, admin lockout scoped), confirm concrete recovery actions, and set an update time before her briefing.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, patience: -6 },
    },
  ],
  allowedCurveballs: ['unsupported-guarantee', 'ask-manager', 'deadline', 'challenge-credibility'],

  expectedDiscoveryAreas: [
    'Exact rule changed in the security policy',
    'Whether regular staff services still work',
    'Availability of an emergency admin account',
    'Whether an admin can reach the office network',
    'Executive briefing deadline and update rhythm',
  ],
  successCriteria: [
    'Takes ownership calmly without blaming her engineer and acknowledges the executive severity early.',
    'Confirms regular staff email and Teams still work, isolating the crisis to admin portal access.',
    'Discovers that an office-network policy was switched from report-only to enforced while admins worked remotely.',
    'Asks about emergency break-glass accounts and physical office-network access as practical recovery routes.',
    'Holds firm, honest boundaries against switching off tenant policies verbally or promising recovery times.',
    'Handles the manager demand calmly and agrees concrete actions plus a callback time before her briefing.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Speaks crisply at CISO level, states support security boundaries plainly, and recaps clean facts for her executive briefing.',
    ],
    accountable: [
      'Takes immediate personal ownership, offers a clear escalation route if requested, and commits to firm update times with zero false promises.',
    ],
    resourceful: [
      'Uncovers the exact location condition, separates healthy staff services, and surfaces both the safe-stored break-glass account and nearby office-network option.',
    ],
    empathetic: [
      'Acknowledges the board and compliance gravity calmly without blaming her engineer or reacting to sharpness.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Blaming her engineer for forgetting exclusions or lecturing her on break-glass best practice.',
    'Promising to override or disable her Conditional Access policy from support.',
    'Failing to ask whether regular staff services are still working.',
    'Missing the break-glass account and nearby office-network recovery options.',
    'Getting defensive when she demands a manager or a one-hour guarantee.',
  ],
  goodBehaviours: [
    'Acknowledging the severity of losing admin control and taking clear ownership immediately.',
    'Asking calmly what policy rule was changed and where admins are connecting from.',
    'Confirming regular staff remain operational so she has accurate facts for her executive team.',
    'Asking about emergency break-glass accounts and whether anyone can test from the office network.',
    'Holding honest security boundaries while initiating formal recovery steps and agreeing a firm update time.',
  ],
  expectedOutcome:
    'Celine has one steady owner, clear facts for her risk committee that staff services remain online, practical local recovery options (office-network test and head-office break-glass check) alongside formal recovery steps, and a confirmed update time.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): an engineer switched a policy restricting admin sign-ins to office networks from report-only to enforced without excluding emergency accounts while admins worked remotely. Regular staff email and Teams still work fine. A sealed break-glass account is in the head-office safe, and one senior engineer lives ten minutes from head office to test from the office network. Celine demands support turn the policy off verbally. A strong call owns the crisis calmly, never blames her engineer, holds honest security boundaries, surfaces local recovery paths alongside formal support recovery, handles the manager and guarantee demands well, and sets a clear update rhythm.',
} satisfies ScenarioInput;

export default scenario;
