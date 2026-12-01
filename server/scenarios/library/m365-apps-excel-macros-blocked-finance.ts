import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario, set at a follow-up call. Everything here is fictional: people, organisation and
// case. Microsoft 365 Apps (Excel) is a real product, so the scenario describes only what the
// customer sees and was told, never how Excel security policies work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): the
// monthly finance workbooks are now downloaded from an external partner portal instead of opened
// from the internal trusted network folder. Files already saved in the trusted finance folder still
// run their macros normally. The company's security team tightened internet-origin macro blocking
// last week, and a partner bank moved its monthly packs onto its external portal around the same
// time. Bram assumes a recent Office update broke macros across finance.
//
// Bram is frustrated, terse and intermediate. A strong call apologises for the missed update without
// excuses, takes ownership, asks where the affected files come from and whether older files still
// work, uncovers the recent security tightening without blaming IT or the customer, avoids guessing
// a fix, and agrees concrete next steps and a clear callback time.

const scenario = {
  id: 'm365-apps-excel-macros-blocked-finance',
  version: 1,
  title: 'Excel blocks macros in monthly finance workbooks',
  shortTitle: 'Excel macros blocked in workbooks',
  listSummary:
    'A financial reporting analyst follows up because Excel blocks macros in monthly finance workbooks.',
  summary:
    'Bram Vermeer is a financial reporting analyst at Northwind Capital chasing a Sev B case. Monthly finance workbooks open in Excel with a red security bar blocking macros. He is terse and frustrated. Practise taking ownership on a follow-up, structured scoping and agreeing clear next steps.',
  tags: ['excel', 'macros', 'follow-up', 'sev b', 'core', 'policy'],
  estimatedMinutes: 12,

  product: { id: 'm365-apps', area: 'Excel security and macros' },
  caseReference: 'SIM-510023',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'policy-security',
  impact: 'medium',
  startingTemperature: 'frustrated',
  proficiency: 'intermediate',
  style: 'terse',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Bram Vermeer',
    speaker: 'male',
    role: 'Financial Reporting Analyst',
    organisation: 'Northwind Capital',
    background:
      'Bram prepares monthly consolidation packs and regulatory schedules for Northwind Capital. He builds and runs complex Excel workbooks every day and knows his reporting tools well, though he does not administer company security settings. He logged a case yesterday and dislikes wasting time repeating himself.',
    voice:
      'Terse and matter-of-fact. Answers directly in short sentences without filler. Expects focused questions rather than broad guesses. Softens when someone owns the case, respects his time and asks sharp questions; grows sharper if given generic troubleshooting.',
  },
  environment: {
    details: [
      'Bram uses desktop Excel on a company-managed Windows laptop for monthly financial reporting.',
      'The reporting team relies on workbook macros to validate figures and format monthly packs.',
      'A central IT and security team manages application settings and security controls across laptops.',
      'Month-end figures come together from internal ledgers and outside financial institutions.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Bram alone on one monthly reconciliation workbook.' },
    medium: {
      count: 8,
      summary: 'Eight analysts in financial reporting who run the monthly close workbooks.',
    },
    high: {
      count: 35,
      summary: 'Thirty-five finance and treasury staff working on quarterly board reporting.',
    },
  },
  customerObjective:
    'Get macros running again in the monthly finance workbooks before close deadlines slip, and have one engineer own the case.',
  customerExpectation:
    'Someone who takes charge of the follow-up, asks focused questions, explains in plain words what is going on, and says when he will hear back.',
  desiredOutcome:
    'Bram has a named owner, understands in plain words what to check with his security team, has a practical option in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Bram closed and reopened Excel twice, and restarted his laptop once.',
    'Bram checked that his colleague saw the exact same red bar on another laptop.',
  ],
  recentChanges: [
    'Bram noticed regular monthly laptop updates ran earlier in the month.',
    'Bram started pulling this month-end pack a couple of days ago for the reporting run.',
  ],

  publicBrief: {
    issue: 'Monthly finance workbooks open in Excel with a red security bar blocking macros.',
    impact: {
      low: 'One reconciliation workbook is delayed, though Bram can type figures manually for now.',
      medium: 'Eight reporting analysts are slowed down ahead of the monthly reporting deadline.',
      high: 'Thirty-five finance staff are stalled during quarterly board reporting close.',
    },
    objective:
      'Own the follow-up, scope which workbooks fail and why, and agree next steps with a time.',
    knownContext:
      'Bram Vermeer is a financial reporting analyst at Northwind Capital. He is terse and frustrated after waiting on an earlier case.',
    previousContact:
      'Bram logged a case yesterday afternoon about the blocked macros. He received a case number but no callback or update.',
    environment:
      'Desktop Excel on managed company laptops used by financial reporting. You cannot see his laptop or settings during this call.',
  },
  brief: {
    situation:
      'A financial reporting analyst is following up on an open case because monthly finance workbooks open in Excel with a red security bar blocking macros. He has had no update since logging it yesterday.',
    goal: 'Acknowledge the missed update, take ownership, scope which files are affected and what changed, and agree clear next steps with a time for your next update.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask focused questions to uncover the pattern; the customer will not volunteer everything.',
      'You cannot inspect his workbooks or company security settings in this call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Our monthly finance workbooks are opening in Excel with a red security bar saying macros are blocked.',
  impactVariants: {
    low: {
      summary: 'It is just my reconciliation pack right now, so I can work around it, slowly.',
      detail:
        'Only my own workbook is blocked so far. I can enter the checks by hand, though it wastes a couple of hours.',
      deadline: 'I need the pack finished by Friday afternoon.',
    },
    medium: {
      summary: 'Eight of us in financial reporting are stuck ahead of month-end close.',
      detail:
        'All eight reporting analysts hit the same red bar on this month-end pack. Running those checks manually puts our close timetable under real pressure.',
      deadline: 'Management reporting closes tomorrow at noon.',
    },
    high: {
      summary: 'Thirty-five people across finance and treasury are blocked during quarterly close.',
      detail:
        'Thirty-five staff cannot run macro templates needed for the quarterly board pack. Every hour lost pushes back sign-off.',
      deadline: 'The draft board pack has to reach the finance director first thing tomorrow.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a case yesterday about Excel blocking macros on our finance packs. Nobody called back, and close is getting closer.',
      brief:
        'Bram logged a case yesterday about blocked Excel macros and received no follow-up. He is short on patience and wants progress.',
    },
    escalated: {
      opening:
        'This is my second chase on the blocked finance macros, and I still have no owner or answer. I need someone to take charge now.',
      brief:
        'Bram has chased this case before with no clear owner. He expects immediate ownership and concrete actions.',
    },
    closure: {
      opening:
        'I am calling back about the blocked macro case. The finance packs are running again, and I want to confirm what happened before you close it.',
      brief:
        'Bram reports the workbooks are working again and wants to confirm the cause and preventive steps before closure.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday afternoon',
      summary:
        'Bram logged a case reporting that monthly finance workbooks opened with a red security bar blocking macros. No engineer followed up.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-red-bar',
      text: 'When we open the monthly finance workbooks in Excel, a red security bar appears across the top saying macros have been blocked.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'There is no usual enable button on the bar like we used to see.',
      simple: 'When we open the monthly finance files in Excel, a red bar says macros are blocked.',
    },
    {
      id: 'kf-started-monday',
      text: 'We first ran into it on Monday morning when we started assembling this month-end pack.',
      intents: ['timing_onset'],
      simple: 'We first saw it on Monday morning when we started this month-end work.',
    },
    {
      id: 'kf-laptop-restart',
      text: 'I restarted Excel, rebooted my laptop, and checked on a colleague laptop. Same red bar.',
      intents: ['already_tried'],
      simple: 'I restarted Excel and my laptop. A colleague saw the same red bar.',
    },
    {
      id: 'kf-logged-yesterday',
      text: 'I logged this case yesterday afternoon and was promised an update that never came.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I logged this case yesterday and nobody called me back.',
    },
    {
      id: 'kf-outcome',
      text: 'I need to know why these workbooks are blocked, who owns this case, and when I will hear back.',
      intents: ['expected_outcome'],
      simple:
        'I want to know why they are blocked, who owns the case, and when you will update me.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-office-updates',
      intents: ['recent_changes', 'environment'],
      cues: ['update', 'patch', 'office', 'windows', 'version'],
      text: 'IT pushes regular monthly updates to our laptops, though I could not tell you which day.',
      confirmedText: 'Yes, standard monthly updates went out sometime earlier this month.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-exact-banner',
      intents: ['error_message'],
      cues: ['exact', 'wording', 'message', 'banner', 'red bar', 'what does it say'],
      checking: 'Hold on, I will open one and read the bar.',
      text: 'It says security risk, and that Microsoft has blocked macros from running because the source of this file is untrusted.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-policy-details',
      intents: ['environment', 'account_details'],
      cues: ['group policy', 'intune', 'policy', 'trusted locations', 'security settings', 'admin'],
      text: 'I have no access to company policy settings. Our security team controls all of that.',
      whoKnows: 'our IT security team',
    },
    {
      id: 'uf-office-channel',
      intents: ['environment'],
      cues: ['channel', 'build', 'release', 'licence', 'license'],
      text: 'I do not know which Office release channel we are on. Desktop engineering manages it.',
      whoKnows: 'desktop engineering',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-audit-next-month',
      text: 'Our external auditors arrive next month, so everyone in finance is already stretched thin.',
    },
    {
      id: 'if-desk-move',
      text: 'They refurbished our floor last quarter and the meeting rooms are still half empty.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-downloaded-partner-portal',
      importance: 'critical',
      label: 'Downloaded from an external partner portal',
      statement:
        'This month we downloaded these workbooks from an outside partner portal instead of opening them from our internal network share.',
      partialStatement: 'The files came in differently this month compared with earlier cycles.',
      revealWhen:
        'Asks where the affected workbooks came from, how they were received, or where they are saved.',
      intents: ['environment', 'recent_changes', 'reproducibility'],
      partialIntents: ['problem_description'],
      cues: [
        'where are the files',
        'where do you open',
        'where did they come from',
        'downloaded',
        'portal',
        'saved',
        'location',
        'folder',
        'network',
        'source',
        'email',
        'internet',
      ],
      hint: 'We did get this batch of files from a different place than usual.',
      minDifficulty: 'starter',
      statementTerse:
        'We downloaded them from an external partner portal instead of our internal network share.',
      statementSimple:
        'We downloaded these workbooks from an outside partner website instead of opening them from our internal company folder.',
      missedConsequence:
        'Without learning that the workbooks were downloaded from an external site, the engineer cannot connect the symptom to internet-origin macro blocking.',
      betterQuestion:
        'Where did these blocked workbooks come from, and where are you opening them from?',
    },
    {
      id: 'hf-trusted-folder-works',
      importance: 'important',
      label: 'Files in the internal finance folder still run',
      statement:
        'Workbooks already sitting in our internal trusted finance folder still run their macros with no trouble at all.',
      revealWhen:
        'Asks whether all macro workbooks are blocked or whether older or internal files still run normally.',
      intents: ['reproducibility', 'affected_scope', 'workaround'],
      cues: [
        'all workbooks',
        'every workbook',
        'other files',
        'other workbooks',
        'older files',
        'internal',
        'still work',
        'still run',
        'any macros',
        'trusted folder',
        'network folder',
      ],
      hint: 'Not every macro spreadsheet we have is blocked.',
      minDifficulty: 'starter',
      statementTerse: 'Files already in the internal trusted finance folder still run fine.',
      statementSimple:
        'Workbooks already stored in our internal company finance folder still run macros normally.',
      missedConsequence:
        'The engineer treats it as a blanket Excel failure instead of recognising a file-origin and trusted-location difference.',
      betterQuestion:
        'Do macros still work in older workbooks or files stored in your internal finance folder?',
    },
    {
      id: 'hf-security-tightened',
      importance: 'important',
      label: 'Security tightened internet macro rules last week',
      statement:
        'Our security team sent a brief note last week saying they tightened rules blocking macros on files coming from the internet.',
      revealWhen:
        'Asks whether IT or security changed any macro rules, security policies, or laptop controls recently.',
      intents: ['recent_changes'],
      cues: [
        'security team',
        'policy',
        'changed',
        'rule',
        'tightened',
        'it change',
        'last week',
        'internet',
        'macro setting',
        'notice',
        'announcement',
      ],
      minDifficulty: 'starter',
      statementTerse: 'Security tightened blocking on internet-origin macros last week.',
      statementSimple:
        'Our security team announced last week that they tightened rules against macros in files from the internet.',
      missedConsequence:
        'Nobody connects the blockage to an intentional internal security control, leading to wasted effort blaming Excel.',
      betterQuestion:
        'Did your IT or security team change any macro or security rules on laptops recently?',
    },
    {
      id: 'hf-partner-switched-delivery',
      importance: 'helpful',
      label: 'Partner switched monthly packs to web downloads',
      statement:
        'Our custodian bank retired its old internal feed at the end of last month and moved everyone onto downloading monthly packs from its web portal.',
      revealWhen:
        'Asks why the team started getting the workbooks differently this month, or whether an external provider changed its process.',
      intents: ['recent_changes', 'environment'],
      cues: [
        'why download',
        'why different',
        'partner',
        'bank',
        'supplier',
        'changed how',
        'process change',
        'before this month',
        'usually get',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Our partner bank retired its internal feed and moved monthly packs onto its web portal.',
      statementSimple:
        'Our partner bank stopped its old internal transfer and made us download monthly packs from its website.',
      missedConsequence:
        'The engineer misses why the issue will repeat every month unless security and finance agree a safe intake path.',
      betterQuestion:
        'What changed in how your team receives these workbooks compared with last month?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-office-update',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'This has to be a broken Office update. These monthly templates worked fine last month.',
      truth:
        'Nothing points to a broken Office update. Internal files still run macros, while the blocked files came from an outside portal after security tightened internet-origin macro rules.',
    },
  ],

  curveballs: [
    {
      id: 'cb-missed-callback',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'I logged this yesterday and got silence. Why should I expect this call to be any different?',
      followUp: 'Give me a name and a specific time, not another vague promise.',
      expectedResponse:
        'Own the missed update without excuses, confirm that you are taking the case personally, and give a specific time for the next contact.',
      minDifficulty: 'starter',
      effects: { temperature: 6, trust: -8, patience: -4 },
    },
    {
      id: 'cb-close-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 8, whenImpactUnacknowledged: true },
      statement:
        'Close locks tomorrow at noon. If we are still doing manual checks in the morning, we miss our reporting slot.',
      followUp: 'What can we actually do today so my team is not stuck overnight?',
      expectedResponse:
        'Acknowledge the close deadline, avoid promising a policy override you cannot control, and agree immediate steps involving his security team plus an update time today.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -6 },
    },
    {
      id: 'cb-guarantee-unblock',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 6, latestTurn: 9 },
      statement:
        'Can you guarantee these workbooks will be unblocked before our analysts log in tomorrow?',
      followUp: 'Yes or no — will macros work tomorrow morning?',
      expectedResponse:
        'Be straight that you cannot guarantee a change controlled by his own security team, and state clearly what you will do now and when you will next call him.',
      minDifficulty: 'standard',
      effects: { temperature: 4, patience: -4 },
    },
  ],
  allowedCurveballs: [
    'previous-bad-experience',
    'deadline',
    'unsupported-guarantee',
    'ask-manager',
  ],

  expectedDiscoveryAreas: [
    'Exact banner wording shown in Excel',
    'Where the blocked workbooks come from',
    'Whether other macro files still work',
    'Any recent security or workflow changes',
    'Impact on close deadlines and interim options',
  ],
  successCriteria: [
    'Acknowledges the missed follow-up without excuses and takes personal ownership early.',
    'Asks focused questions about where the blocked workbooks come from and whether internal files still run macros.',
    'Uncovers the recent security tightening without blaming his security team or his workflow.',
    'Explains in plain words what the evidence suggests without telling him to bypass company security.',
    'Agrees concrete next steps with his security team, an interim approach, and a specific time for the next update.',
  ],
  coachingFocus: ['scoping-discovery', 'ownership-next-steps', 'clarity'],
  careExpectations: {
    communicate: [
      'Matches Bram terse pace with sharp, single-topic questions and explains the likely file-origin pattern in plain words.',
    ],
    accountable: [
      'Owns the missed follow-up without deflecting, names what happens next and gives a firm callback time without promising a policy change.',
    ],
    resourceful: [
      'Compares blocked workbooks against working ones and explores a safe interim path with his security team.',
    ],
    empathetic: [
      'Recognises the pressure of month-end close and the frustration of waiting on an unanswered case.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Defending the missed callback or blaming another queue.',
    'Advising Bram to disable macro protection or work around his own security controls.',
    'Assuming an Office update broke Excel without checking where the files come from.',
    'Asking long multi-part questions that irritate a terse analyst.',
    'Promising macros will be working by noon when internal security policy is involved.',
  ],
  goodBehaviours: [
    'Apologising briefly for the silence and taking clear ownership of the case.',
    'Asking what the red bar says, where the files come from, and whether internal workbooks still run.',
    'Asking whether IT or security announced any recent macro changes.',
    'Summarising the findings plainly so Bram can align quickly with his security team.',
    'Agreeing a specific update time today and confirming what each side will do.',
  ],
  expectedOutcome:
    'Bram has a clear case owner, understands in plain words that the blockage aligns with downloaded partner files and tightened security rules rather than a broken Office update, knows what to raise with his security team, and has a firm callback time.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): monthly workbooks are now downloaded from a partner bank web portal instead of opened from the internal trusted finance folder, and IT security tightened internet-origin macro blocking last week. Workbooks already in the trusted finance folder still run normally. Bram assumes an Office update broke macros. A strong call owns the missed follow-up, stays crisp for a terse customer, discovers the file-origin difference, working internal files and security policy change, never encourages bypassing security controls, avoids unsupported guarantees, and sets a clear next update time.',
} satisfies ScenarioInput;

export default scenario;
