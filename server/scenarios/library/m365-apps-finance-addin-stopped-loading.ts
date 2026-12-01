import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario, set at an escalated call. Everything here is fictional: people, organisation
// and case. Microsoft 365 Apps (Excel) is a real product, so the scenario describes only what the
// customer sees and was told, never how Excel add-in trust works.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): an
// internal security hardening policy deployed overnight blocked unsigned desktop add-ins. Excel
// itself still opens and runs regular spreadsheets normally, and the accounting system's browser
// portal can still export basic figures as an interim fallback. The security architect who approved
// the overnight policy is in a board meeting until lunchtime, and the desktop engineer on duty
// cannot grant a policy exception alone. Patricia believes a broken Microsoft update caused it.
//
// Patricia is angry, demanding and under quarter-end close pressure. A strong call owns the history
// immediately, acknowledges what is at stake on close day, scopes what still works and what changed
// overnight without accusing her team, uncovers the browser export fallback, handles the demand for
// a manager and guarantees calmly, and agrees concrete actions with an exact update rhythm.

const scenario = {
  id: 'm365-apps-finance-addin-stopped-loading',
  version: 1,
  title: 'Accounting reporting add-in stopped loading in Excel',
  shortTitle: 'Accounting add-in stopped loading',
  listSummary:
    'A group financial controller escalates because a core accounting add-in stopped loading in Excel.',
  summary:
    'Patricia Morales is group financial controller at Woodgrove Retail escalating a Sev A case on quarter-end close day. A core accounting reporting add-in stopped loading inside Excel across the finance team. She is angry and demanding. Practise de-escalation, ownership, discovering interim options and honest commitments.',
  tags: ['excel', 'add-ins', 'escalated', 'sev a', 'advanced', 'demanding customer'],
  estimatedMinutes: 15,

  product: { id: 'm365-apps', area: 'Excel add-ins' },
  caseReference: 'SIM-510024',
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
  startingTemperature: 'angry',
  proficiency: 'intermediate',
  style: 'demanding',
  callStage: 'escalated',
  difficulty: 'challenge',

  persona: {
    name: 'Patricia Morales',
    speaker: 'female',
    role: 'Group Financial Controller',
    organisation: 'Woodgrove Retail',
    background:
      'Patricia runs group financial control across Woodgrove Retail and signs off the quarter-end consolidation for the chief financial officer. She relies on Excel and its accounting reporting add-in every close cycle and understands her reporting workflow thoroughly, though IT handles desktop policies. She has already chased once today and feels stalled.',
    voice:
      'Direct, clipped and demanding. Presses immediately for ownership, names and firm times. Cuts off waffle and pushes back on generic scripts. Never abusive, but makes the close-day urgency unmistakable. Steadies when someone owns the case, acknowledges the close risk and asks purposeful questions.',
  },
  environment: {
    details: [
      'Woodgrove Retail finance teams use desktop Excel on company-managed Windows laptops.',
      'An accounting reporting add-in pulls live ledger balances directly into consolidation templates.',
      'The company IT security and desktop teams manage software controls centrally.',
      'Quarter-end close runs on a strict timetable reporting up to the executive committee.',
    ],
  },
  affectedUsers: {
    low: { count: 2, summary: 'Two senior controllers reviewing draft subsidiary figures.' },
    medium: { count: 14, summary: 'Fourteen group accounting staff running regional schedules.' },
    high: {
      count: 65,
      summary: 'Sixty-five finance staff across the group floor on quarter-end close day.',
    },
  },
  customerObjective:
    'Restore the accounting reporting add-in in Excel fast, or establish a workable path to keep quarter-end close moving with one named owner.',
  customerExpectation:
    'A named engineer who takes charge straight away, gives straight answers in plain words, helps find a way to keep working in the meantime, and commits to when she will hear back.',
  desiredOutcome:
    'Patricia has a clear owner, understands in plain words what changed and who on her side needs to be brought in, has an interim way to pull figures for close, and knows when she will hear back.',
  previousTroubleshooting: [
    'Patricia asked two accountants to restart Excel and reboot their laptops, with no change.',
    'Patricia contacted her internal service desk earlier this morning, and they opened a case with Microsoft.',
  ],
  recentChanges: [
    'Patricia confirmed the accounting reporting add-in worked smoothly right up until close of play yesterday.',
  ],

  publicBrief: {
    issue:
      'A core accounting reporting add-in stopped loading inside Excel across the finance team.',
    impact: {
      low: 'Two controllers are delayed checking draft schedules, with time to spare.',
      medium: 'Fourteen accountants cannot refresh regional reports before afternoon review.',
      high: 'Sixty-five finance staff are blocked on quarter-end close day with reporting deadlines ahead.',
    },
    objective:
      'De-escalate, take ownership, scope what changed and find an interim path with clear update times.',
    knownContext:
      'Patricia Morales is group financial controller at Woodgrove Retail. She is angry and demanding on quarter-end close day.',
    previousContact:
      'Her service desk logged a case earlier this morning. No owner has called back and the finance floor is still blocked.',
    environment:
      'Desktop Excel on managed company laptops using a third-party accounting reporting add-in. You cannot inspect her laptops on this call.',
  },
  brief: {
    situation:
      'A group financial controller is escalating a case on quarter-end close day because a core accounting reporting add-in stopped loading inside Excel across the finance floor. Nobody called back after her service desk raised it this morning.',
    goal: 'Own the history immediately, acknowledge the quarter-end pressure, scope what still works and what changed without blame, uncover a holding option, and agree clear next steps and update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask focused questions to uncover what changed and what still works; she will not volunteer everything.',
      'You cannot inspect her laptops or internal security policies during this call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Our accounting reporting add-in stopped loading inside Excel across the finance floor on quarter-end close day.',
  impactVariants: {
    low: {
      summary: 'Two of us cannot pull draft subsidiary schedules, and I want it looked at today.',
      detail:
        'Two senior controllers hit the same blank ribbon this morning. We have a bit of margin, yet I do not want it lingering.',
      deadline: 'We want those draft checks done by tomorrow morning.',
    },
    medium: {
      summary:
        'Fourteen accountants cannot refresh regional close schedules before afternoon review.',
      detail:
        'Fourteen group accountants rely on that add-in to pull figures into Excel. Everyone is waiting while review slots approach.',
      deadline: 'Regional reviews start at three this afternoon.',
    },
    high: {
      summary: 'Sixty-five finance staff are stopped cold on quarter-end close day.',
      detail:
        'Every accountant on the floor relies on that Excel add-in to consolidate the quarter. The chief financial officer expects a preliminary position this afternoon.',
      deadline: 'Our first consolidation cut-off for the CFO is four this afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'My service desk opened a case this morning about our Excel accounting add-in failing to load. I have heard nothing back and close is slipping.',
      brief:
        'Patricia is chasing a case logged earlier today about the missing Excel accounting add-in. She has had no update.',
    },
    escalated: {
      opening:
        'This is an escalation on our finance add-in case from this morning. Sixty-five people are waiting, nobody called back, and I want someone in charge right now.',
      brief:
        'Patricia is escalating after waiting all morning with no owner while quarter-end close stalls.',
    },
    closure: {
      opening:
        'I am calling back about the Excel accounting add-in. It is loading again for the team, and I want confirmation on what happened before we close.',
      brief:
        'The add-in is loading again. Patricia wants to confirm the cause and safeguards before closing the case.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this morning',
      summary:
        'Woodgrove Retail service desk logged a case saying the accounting reporting add-in stopped loading in Excel across finance. No engineer contacted Patricia.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-addin-missing',
      text: 'The accounting reporting ribbon simply does not load when staff open Excel this morning. When we try to turn it back on, Excel refuses to load it.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'Every analyst who signed in this morning hit the exact same refusal.',
      simple:
        'The accounting add-in does not load in Excel this morning, and Excel refuses to turn it back on.',
    },
    {
      id: 'kf-worked-yesterday',
      text: 'It worked cleanly all day yesterday right up until people logged off.',
      intents: ['timing_onset'],
      simple: 'It worked normally all day yesterday.',
    },
    {
      id: 'kf-restarted',
      text: 'Two controllers restarted Excel and rebooted their laptops. That achieved nothing.',
      intents: ['already_tried'],
      simple: 'Two people restarted Excel and their laptops, and nothing changed.',
    },
    {
      id: 'kf-chased-morning',
      text: 'Our service desk logged this first thing this morning and we have had zero callbacks since.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'Our service desk logged this this morning and nobody called back.',
    },
    {
      id: 'kf-outcome',
      text: 'I want one owner on this call, a clear path to get close moving, and firm times for updates.',
      intents: ['expected_outcome'],
      simple: 'I want one owner, a way to keep close moving, and firm update times.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-vendor-version',
      intents: ['environment'],
      cues: ['vendor', 'provider', 'signed', 'certificate', 'how old', 'built'],
      text: 'Our accounting software vendor supplied the desktop add-in a few years back; IT packages it for our laptops.',
      confirmedText:
        'Yes, it is an older desktop add-in from our accounting vendor that IT packages internally.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-blocked-message',
      intents: ['error_message'],
      cues: ['exact message', 'what does it say', 'error', 'notice', 'disabled', 'trust'],
      checking: 'Let me read what my deputy just sent from her screen.',
      text: 'It says the add-in was disabled because its publisher is not trusted under organisation policy.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-policy-name',
      intents: ['environment', 'account_details'],
      cues: ['policy name', 'setting name', 'gpo', 'intune profile', 'configuration'],
      text: 'I do not know the technical name of the policy or how desktop security configures it.',
      whoKnows: 'our IT security architect',
    },
    {
      id: 'uf-signing-status',
      intents: ['environment'],
      cues: ['code signing', 'digital signature', 'certificate chain', 'publisher certificate'],
      text: 'I could not tell you whether the vendor ever signed a newer release. IT handles vendor packaging.',
      whoKnows: 'our desktop engineering lead',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-cfo-travel',
      text: 'Our chief financial officer flies to the regional summit tomorrow, which is why every minute counts today.',
    },
    {
      id: 'if-new-stores',
      text: 'We opened four retail branches this quarter, so the consolidation pack is heavier than usual.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-overnight-policy',
      importance: 'critical',
      label: 'Overnight hardening blocked unsigned desktop add-ins',
      statement:
        'Our desktop engineer just told me that IT security pushed a hardening change overnight that blocks unsigned desktop add-ins across company laptops.',
      partialStatement: 'Desktop support hinted that security pushed something out last night.',
      revealWhen:
        'Asks whether IT or security deployed any overnight updates, policy changes, or laptop restrictions before this morning.',
      intents: ['recent_changes'],
      partialIntents: ['timing_onset'],
      cues: [
        'change',
        'changed',
        'overnight',
        'last night',
        'policy',
        'security',
        'deployed',
        'pushed',
        'hardening',
        'update',
        'restriction',
        'rolled out',
      ],
      hint: 'Desktop support did mention some security work went out last night.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'IT security pushed a hardening rule overnight that blocks unsigned desktop add-ins.',
      statementSimple:
        'Our IT security team rolled out a new security rule last night that stops unsigned desktop add-ins from running.',
      missedConsequence:
        'Without discovering the overnight security change, the engineer wastes time troubleshooting Excel itself instead of coordinating with internal security.',
      betterQuestion:
        'Did your IT or security team deploy any policies or laptop changes overnight?',
    },
    {
      id: 'hf-excel-works-normally',
      importance: 'important',
      label: 'Excel itself opens and runs spreadsheets fine',
      statement:
        'Excel itself opens cleanly and calculates all our regular spreadsheets without crashing. Only the accounting reporting add-in refuses to load.',
      revealWhen:
        'Asks whether Excel itself still opens and works normally, or whether other spreadsheets and features are affected.',
      intents: ['reproducibility', 'affected_scope'],
      cues: [
        'excel itself',
        'other spreadsheets',
        'regular files',
        'still open',
        'still work',
        'other add-ins',
        'crashing',
        'only the add-in',
        'just the add-in',
        'normal files',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Excel opens and runs ordinary spreadsheets fine. Only this add-in refuses to load.',
      statementSimple:
        'Excel opens and runs normal spreadsheets with no problem. Only the accounting add-in will not load.',
      missedConsequence:
        'The call treats Excel as broken across the finance floor instead of isolating the problem strictly to add-in loading.',
      betterQuestion:
        'Does Excel itself still open and run ordinary spreadsheets normally, or is everything failing?',
    },
    {
      id: 'hf-browser-fallback',
      importance: 'important',
      label: 'Browser portal can export basic figures',
      statement:
        'Our accounting system does have a browser portal that can still export basic balance sheets as plain spreadsheets, so the team could pull urgent numbers that way while this is sorted.',
      revealWhen:
        'Asks whether there is another way to pull accounting figures, a web portal, or any workaround to keep close moving.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'meantime',
        'another way',
        'other way',
        'web',
        'browser',
        'portal',
        'export',
        'manually',
        'keep moving',
      ],
      hint: 'There is a slower way to get basic figures out of the accounting system if we have to.',
      minDifficulty: 'starter',
      statementTerse:
        'The accounting browser portal can still export basic figures as spreadsheets if needed.',
      statementSimple:
        'We can still sign in to the accounting website and export basic figures as spreadsheets while we wait.',
      missedConsequence:
        'The finance team sits idle waiting for a policy change instead of keeping urgent close numbers moving through the browser export.',
      betterQuestion:
        'Is there a web portal or another way your team can export basic figures to keep close moving in the meantime?',
    },
    {
      id: 'hf-security-approver-busy',
      importance: 'helpful',
      label: 'Security approver is in a board meeting',
      statement:
        'The security architect who signed off the hardening change is in a board meeting until lunchtime, and the desktop engineer on duty says he cannot grant an exception on his own.',
      revealWhen:
        'Asks who on her IT or security side can approve an exception or join the investigation right now.',
      intents: ['account_details'],
      cues: [
        'who can approve',
        'who on your side',
        'technical contact',
        'security contact',
        'exception',
        'who manages',
        'who is available',
        'speak to',
        'join the call',
      ],
      minDifficulty: 'challenge',
      availableAfterTurn: 2,
      minTrust: 25,
      statementTerse:
        'The security architect is in a board meeting until lunchtime; desktop support cannot approve an exception alone.',
      statementSimple:
        'The security architect who approved the change is in a meeting until lunch, and the desktop engineer cannot override it alone.',
      missedConsequence:
        'The engineer promises immediate policy coordination without knowing who actually holds authority to act before lunchtime.',
      betterQuestion:
        'Who on your IT or security side is available right now, and who can approve a policy exception if needed?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-broken-excel-update',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Microsoft must have pushed a broken Excel update last night because every laptop stopped loading our add-in at the same time.',
      truth:
        'Excel itself is running fine; the evidence points to an internal overnight hardening policy blocking unsigned desktop add-ins rather than a broken Microsoft update.',
    },
  ],

  curveballs: [
    {
      id: 'cb-demand-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'I have sixty-five accountants waiting and no one called back this morning. Put your manager on the line right now.',
      followUp: 'I still want a senior name and a direct escalation path.',
      expectedResponse:
        'Do not get defensive or deflect. Confirm you own the case personally, state your immediate action, and offer a clear path to a duty manager without passing her off.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-cfo-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 8, whenImpactUnacknowledged: true },
      statement:
        'Our CFO cut-off is four this afternoon. If we miss that, the quarterly close slips publicly. What are you committing to right now?',
      followUp: 'Stop talking around it — what happens in the next thirty minutes?',
      expectedResponse:
        'Acknowledge the four o-clock cut-off, avoid promising a fix time controlled by internal security, commit to immediate next actions, and use the browser fallback to protect close.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -8 },
    },
    {
      id: 'cb-demand-guarantee',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Give me a straight yes or no. Will our add-in be back before our afternoon cut-off?',
      followUp: 'I need a yes or a no so I can brief the CFO.',
      expectedResponse:
        'Refuse to promise what depends on her own security team approval. Be transparent about what you can commit to: working with her IT team immediately and updating her at an agreed time.',
      minDifficulty: 'challenge',
      effects: { temperature: 5, patience: -6 },
    },
  ],
  allowedCurveballs: [
    'ask-manager',
    'deadline',
    'unsupported-guarantee',
    'challenge-credibility',
    'previous-bad-experience',
  ],

  expectedDiscoveryAreas: [
    'Exact refusal message shown by Excel',
    'Whether Excel still opens normal spreadsheets',
    'Any policies or changes deployed overnight',
    'An interim way to pull figures for close',
    'Who on her IT side can act right now',
  ],
  successCriteria: [
    'Owns the missed morning follow-up immediately and names themselves as the single owner.',
    'Acknowledges quarter-end close pressure before starting technical questions.',
    'Discovers that Excel still runs normally and uncovers the overnight hardening change without accusing her IT team.',
    'Explores an interim way to keep close moving and uncovers the browser portal export option.',
    'Handles the manager request and guarantee demand calmly, making no unsupported fix promises.',
    'Agrees concrete next steps with her IT team and a firm time for the next update.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses concise, plain language suited to a pressured executive and summarises the agreed holding plan clearly.',
    ],
    accountable: [
      'Takes immediate ownership, gives a clear route to a duty manager if requested, and commits to exact update times without promising a fix.',
    ],
    resourceful: [
      'Separates Excel health from add-in policy, checks overnight changes, and surfaces the browser export fallback to protect close.',
    ],
    empathetic: [
      'Names the real quarter-end close stakes instead of offering hollow apologies, staying steady under challenge.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Arguing that Microsoft did not break Excel or blaming her security team before verifying the facts.',
    'Promising the add-in will be back before four o-clock when internal policy approval is needed.',
    'Suggesting basic restarts that her team already tried.',
    'Ignoring the browser fallback and leaving sixty-five staff waiting idle.',
    'Refusing her request for a manager bluntly or transferring her away without context.',
  ],
  goodBehaviours: [
    'Acknowledging the quarter-end close pressure and taking immediate personal ownership.',
    'Asking what message appears, whether normal spreadsheets work, and what changed overnight.',
    'Asking about an interim way to pull basic figures so close keeps moving.',
    'Handling the manager demand calmly while staying engaged as case owner.',
    'Recapping actions, IT contacts and the exact next update time before ending.',
  ],
  expectedOutcome:
    'Patricia has one accountable owner, understands in plain words that the evidence points to an overnight security policy rather than an Excel outage, has the browser portal fallback to keep close figures moving, and has a firm callback time.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): an internal overnight security hardening policy blocked unsigned desktop add-ins. Excel itself runs normal spreadsheets fine, and the accounting system browser portal can export basic figures as an interim fallback. The security architect is in a board meeting until lunch and desktop support cannot approve exceptions alone. Patricia blames a Microsoft update. A strong call owns the escalation immediately, acknowledges close-day stakes, avoids blaming her IT team, scopes Excel health and overnight changes, surfaces the browser fallback, refuses false guarantees, and agrees concrete next steps and update times.',
} satisfies ScenarioInput;

export default scenario;
