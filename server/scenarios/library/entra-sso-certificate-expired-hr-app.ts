import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (first contact). Everything here is fictional: people, organisation and case.
// Microsoft Entra ID is a real product, so the scenario describes only what the customer sees and
// was told, never how single sign-on certificate internals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): every
// other single sign-on app works normally. The signing certificate for the payroll and HR portal
// expired at midnight, and the renewal reminder went to the inbox of an engineer who left last
// spring. HR administrators still have a local fallback sign-in on the payroll tool for urgent
// approvals while single sign-on is restored. Nora initially suspects a wider identity service
// issue because everyone in the company is getting blocked on the portal at once.
//
// Nora is frustrated, terse and technically expert. A strong call skips beginner scripts, scopes
// whether other single sign-on apps still work, uncovers the midnight timing and expired signing
// certificate, finds the local HR admin fallback for urgent payroll approvals, promises no fix
// time without vendor coordination, and agrees concrete next steps and a callback time.

const scenario = {
  id: 'entra-sso-certificate-expired-hr-app',
  version: 1,
  title: 'Staff blocked from HR portal single sign-on',
  shortTitle: 'HR portal single sign-on blocked',
  listSummary:
    'An identity systems engineer reports staff cannot sign in to the HR portal via single sign-on.',
  summary:
    'Nora Halvorsen is an identity systems engineer at Trey Research raising a Sev B first-contact case. Staff are blocked from signing in to the payroll and HR portal through company single sign-on. She is terse and technically expert. Practise peer-level scoping, finding interim workarounds and crisp ownership.',
  tags: ['single sign-on', 'entra id', 'sev b', 'core', 'expert customer', 'hr portal'],
  estimatedMinutes: 12,

  product: { id: 'entra-id', area: 'Enterprise single sign-on' },
  caseReference: 'SIM-510026',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'sign-in-access',
  impact: 'high',
  startingTemperature: 'frustrated',
  proficiency: 'expert',
  style: 'terse',
  callStage: 'first-contact',
  difficulty: 'standard',

  persona: {
    name: 'Nora Halvorsen',
    speaker: 'female',
    role: 'Identity Systems Engineer',
    organisation: 'Trey Research',
    background:
      'Nora runs enterprise identity integrations at Trey Research and manages dozens of connected business apps. She knows single sign-on architecture well and speaks precisely. Payroll approvals are due today, so HR leadership is pressing her for answers and she has no patience for basic user checks.',
    voice:
      'Terse, crisp and technically fluent. Answers straight to the point in short sentences and expects the engineer to match her pace. Pushes back if asked elementary browser questions. Relaxes when someone scopes smartly, takes ownership and treats her as a technical peer.',
  },
  environment: {
    details: [
      'Trey Research uses Microsoft Entra ID enterprise single sign-on for staff business applications.',
      'The payroll and HR portal is a third-party cloud service connected to company single sign-on.',
      'Nora administers enterprise apps day to day, while the HR vendor controls its side of the trust.',
      'Staff use the portal to submit timesheets, leave and payroll approvals.',
    ],
  },
  affectedUsers: {
    low: { count: 4, summary: 'Four HR coordinators checking employee records.' },
    medium: { count: 45, summary: 'Forty-five managers trying to approve monthly timesheets.' },
    high: {
      count: 600,
      summary:
        'Around six hundred staff blocked from the payroll and HR portal on payroll run day.',
    },
  },
  customerObjective:
    'Restore single sign-on to the payroll and HR portal rapidly and keep urgent payroll approvals moving without missing pay run cut-off.',
  customerExpectation:
    'An engineer who takes charge quickly, keeps up technically, confirms what is going on in plain words for HR leadership, and says when she will hear back.',
  desiredOutcome:
    'Nora has a named owner, a clear picture of what failed and what needs updating with the HR vendor, a holding plan for urgent payroll approvals in the meantime, and a firm callback time.',
  previousTroubleshooting: [
    'Nora tested sign-in with her own account and two test accounts, all blocked at the portal redirect.',
    'Nora checked the Microsoft service health dashboard and saw no reported identity incidents.',
  ],
  recentChanges: [
    'Nora confirmed nobody on her team knowingly edited the HR app configuration this week.',
  ],

  publicBrief: {
    issue:
      'Staff are blocked from signing in to the payroll and HR portal through company single sign-on.',
    impact: {
      low: 'Four HR coordinators are delayed checking staff records, with no tight deadline.',
      medium: 'Forty-five managers cannot approve timesheets ahead of payroll checks.',
      high: 'Around six hundred staff are blocked from the payroll portal on pay run day.',
    },
    objective:
      'Scope the outage at peer level, find what failed and any fallback, and agree next steps.',
    knownContext:
      'Nora Halvorsen is an identity systems engineer at Trey Research. She is terse, expert and pressed by HR leadership.',
    environment:
      'Enterprise single sign-on in Microsoft Entra ID linked to a third-party HR and payroll portal. You cannot inspect her tenant on this call.',
  },
  brief: {
    situation:
      'An identity systems engineer is calling because staff are blocked from signing in to the payroll and HR portal through company single sign-on. She is terse, technically strong and under pressure from HR.',
    goal: 'Match her technical level, scope whether other apps work and what changed at the onset time, check for an interim fallback, and agree clear next steps and a callback time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask focused technical questions; she answers concisely and will not volunteer everything.',
      'You cannot view her tenant or the HR portal settings in this call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Staff are completely blocked from signing in to our payroll and HR portal through company single sign-on.',
  impactVariants: {
    low: {
      summary:
        'Four HR staff cannot get in to update records, though payroll is not running today.',
      detail:
        'Four coordinators in HR noticed it this morning. It slows routine onboarding paperwork, nothing critical yet.',
      deadline: 'HR would like it sorted before tomorrow morning.',
    },
    medium: {
      summary: 'Forty-five managers cannot approve timesheets before payroll review starts.',
      detail:
        'Line managers across the business cannot open the portal to sign off monthly timesheets, and HR is chasing me for an estimate.',
      deadline: 'Timesheet sign-off closes at five today.',
    },
    high: {
      summary: 'All six hundred staff are blocked from the payroll portal on pay run day.',
      detail:
        'Nobody can sign in through single sign-on, and payroll needs final approvals submitted before the bank file locks today.',
      deadline: 'Payroll sign-off has to clear by three this afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a case earlier about our HR portal single sign-on failing. Staff are still blocked and I need an update now.',
      brief:
        'Nora is following up on an open case about the blocked HR single sign-on and has received no update.',
    },
    escalated: {
      opening:
        'This is my second call about our payroll portal single sign-on being down. I need an engineer who owns this and moves fast.',
      brief:
        'Nora is escalating because the payroll portal single sign-on remains down and previous contact made no progress.',
    },
    closure: {
      opening:
        'I am calling back on the HR single sign-on case. Staff can sign in again and I want to review preventive steps before closing.',
      brief:
        'Single sign-on is working again. Nora wants to verify what caused the outage and how to avoid a repeat before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this morning',
      summary:
        'Nora reported that staff were blocked from signing in to the payroll and HR portal through single sign-on. No engineer had called back.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-sso-rejected',
      text: 'Users pass company sign-in, then the HR portal rejects the sign-in response and sends them to an access failed screen.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'It fails consistently for every regular staff account we tried.',
      simple:
        'Staff sign in with their company account, and then the HR portal rejects it and blocks them.',
    },
    {
      id: 'kf-started-morning',
      text: 'The first failures started showing up right after midnight, and tickets flooded in when people started work this morning.',
      intents: ['timing_onset'],
      simple: 'The failures began right after midnight and staff reported them this morning.',
    },
    {
      id: 'kf-checked-health',
      text: 'I tested with multiple accounts and checked service health. Nothing is reported on the platform.',
      intents: ['already_tried'],
      simple: 'I tested several accounts and checked service health. No outage is listed.',
    },
    {
      id: 'kf-outcome',
      text: 'I need a clear owner, confirmation on what broke, and a plan I can share with HR right away.',
      intents: ['expected_outcome'],
      simple: 'I want an owner, to know what broke, and a plan I can share with HR.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-vendor-turnaround',
      intents: ['environment', 'urgency_deadline'],
      cues: ['vendor', 'hr provider', 'upload', 'metadata', 'how long'],
      text: 'Our HR vendor usually has to import updated trust details on their side, though I am not sure how fast their support turns that round.',
      confirmedText:
        'Yes, the HR vendor has an admin console where either our HR lead or their support uploads the updated trust details.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-portal-error',
      intents: ['error_message'],
      cues: ['exact error', 'message', 'logs', 'audit', 'sign-in log', 'what does it say'],
      checking: 'Let me check the error text from our test capture.',
      text: 'The HR portal says the sign-in signature could not be validated.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-hr-vendor-sla',
      intents: ['account_details', 'environment'],
      cues: ['contract', 'sla', 'vendor contact', 'account manager'],
      text: 'I do not hold the vendor support contract details. Our HR operations manager has those.',
      whoKnows: 'our HR operations manager',
    },
    {
      id: 'uf-payroll-exact-count',
      intents: ['business_impact'],
      cues: ['how many approvals', 'pending approvals', 'exact payroll', 'bank cut-off'],
      text: 'I do not know how many individual approvals are still pending inside payroll. Only HR sees that queue.',
      whoKnows: 'the payroll lead',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-identity-migration',
      text: 'We are also migrating our building badge system next quarter, so my calendar is packed.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-cert-expired-midnight',
      importance: 'critical',
      label: 'HR app signing certificate expired at midnight',
      knowledge: 'after-checking',
      checking: 'Give me a second, I will open the app single sign-on blade now.',
      statement:
        'Right — I am looking at it now. The token signing certificate for the HR app expired at midnight.',
      partialStatement: 'I have not looked inside the app certificate dates yet today.',
      revealWhen:
        'Asks about the single sign-on signing certificate, expiry date, or trust configuration for the HR application.',
      intents: ['environment', 'recent_changes', 'error_message'],
      partialIntents: ['timing_onset'],
      cues: [
        'certificate',
        'cert',
        'expir',
        'signing',
        'token',
        'renew',
        'trust',
        'midnight',
        'sso settings',
        'valid',
      ],
      hint: 'It stopped cleanly right at midnight, which makes me wonder if something timed out.',
      minDifficulty: 'starter',
      statementTerse: 'Found it — the HR app signing certificate expired at midnight.',
      statementSimple:
        'I just checked the app settings. The signing certificate for the HR portal expired at midnight.',
      missedConsequence:
        'Without checking the signing certificate expiry, the engineer chases platform outages instead of certificate renewal and vendor upload.',
      betterQuestion:
        'Have you checked the expiry date on the single sign-on signing certificate for the HR app?',
    },
    {
      id: 'hf-other-apps-fine',
      importance: 'important',
      label: 'Every other single sign-on app works normally',
      statement:
        'Every other company app we connect — finance, expenses, travel and email — is signing people in with no issue at all.',
      revealWhen:
        'Asks whether other single sign-on applications or company sign-ins are affected, or only the HR portal.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'other apps',
        'other applications',
        'every app',
        'only hr',
        'just hr',
        'just the hr',
        'other single sign-on',
        'other sso',
        'email',
        'anything else',
        'still working',
      ],
      hint: 'I have not had a single ticket about any of our other connected apps today.',
      minDifficulty: 'starter',
      statementTerse: 'Every other single sign-on app works fine. Only the HR portal fails.',
      statementSimple:
        'All our other single sign-on apps work normally. Only the HR portal is failing.',
      missedConsequence:
        'The engineer fails to isolate the issue to one enterprise app and risks investigating the whole tenant.',
      betterQuestion:
        'Are your other single sign-on apps working normally, or is this affecting sign-in across the board?',
    },
    {
      id: 'hf-reminder-leaver-inbox',
      importance: 'important',
      label: 'Renewal alerts went to a departed colleague inbox',
      statement:
        'Looking at the notification field, the certificate renewal reminders were still pointed at the inbox of an engineer who left last spring, so nobody ever saw the warnings.',
      revealWhen:
        'Asks why the expiry was missed, where renewal alerts go, or who normally maintains that app.',
      intents: ['account_details', 'recent_changes'],
      cues: [
        'reminder',
        'notification',
        'alert',
        'warning',
        'missed',
        'who gets',
        'renewal',
        'maintained',
        'left',
        'inbox',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'The renewal alerts were set to an engineer who left last spring, so nobody saw them.',
      statementSimple:
        'The renewal warning emails were still going to an engineer who left last spring, so our team never saw them.',
      missedConsequence:
        'The team fixes today outage without updating alert recipients, leaving other apps exposed to the same surprise expiry.',
      betterQuestion:
        'Who receives the certificate renewal reminders for that app, and did anyone see an expiry warning?',
    },
    {
      id: 'hf-local-hr-fallback',
      importance: 'important',
      label: 'HR admins still have a local fallback sign-in',
      statement:
        'Our HR administrators still keep a separate local admin sign-in directly on the payroll portal, so they can process urgent payroll approvals while we swap the certificate.',
      revealWhen:
        'Asks whether HR has a local sign-in, direct login, or any fallback way to handle urgent payroll approvals.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'fallback',
        'local',
        'direct',
        'in the meantime',
        'meantime',
        'bypass sso',
        'admin login',
        'urgent payroll',
        'alternative',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'HR admins still have a direct local sign-in on the portal for urgent payroll approvals.',
      statementSimple:
        'HR administrators still have a local sign-in on the payroll portal so they can finish urgent approvals while we fix single sign-on.',
      missedConsequence:
        'Payroll approvals stall unnecessarily while waiting for the vendor certificate update.',
      betterQuestion:
        'Do your HR administrators have a local fallback sign-in on the portal to handle urgent payroll approvals in the meantime?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-platform-sso-bug',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Nobody on my team touched the HR app this week, so this looks like an identity service fault on Microsoft side.',
      truth:
        'Other single sign-on apps are unaffected; the cause is an expired signing certificate on the HR app whose renewal alerts went to a departed colleague.',
    },
  ],

  curveballs: [
    {
      id: 'cb-payroll-cutoff',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 7, whenImpactUnacknowledged: true },
      statement:
        'Payroll locks at three this afternoon. HR is standing behind my desk waiting to know if staff get paid on time.',
      followUp: 'What can I tell HR right now about making three o-clock?',
      expectedResponse:
        'Acknowledge the payroll cut-off, explore the local HR admin fallback for urgent approvals, commit to clear steps and a specific update time, and make no unsupported promises about vendor turnaround.',
      minDifficulty: 'starter',
      effects: { temperature: 6, patience: -6 },
    },
    {
      id: 'cb-challenge-expertise',
      type: 'challenge-credibility',
      trigger: { earliestTurn: 5, latestTurn: 8 },
      statement:
        'Have you actually handled enterprise single sign-on breakages before, or are we going to spend an hour checking browser caches?',
      followUp: 'I need someone who knows enterprise apps, not a basic script.',
      expectedResponse:
        'Stay calm and non-defensive, validate her time pressure, focus immediately on concrete single sign-on scoping, and offer specialist backup if needed while keeping ownership.',
      minDifficulty: 'standard',
      effects: { temperature: 6, trust: -6 },
    },
  ],
  allowedCurveballs: ['deadline', 'challenge-credibility', 'unsupported-guarantee', 'ask-manager'],

  expectedDiscoveryAreas: [
    'Whether other company cloud apps accept sign-ins',
    'Exact rejection message from the HR portal',
    'Signing certificate status and expiry date',
    'Where renewal notifications are sent',
    'Any interim way to handle payroll sign-off meanwhile',
  ],
  successCriteria: [
    'Matches Nora technical pace without wasting turns on basic browser troubleshooting.',
    'Confirms that other single sign-on apps still work, isolating the issue to the HR app.',
    'Prompts checking the signing certificate and uncovers the midnight expiry and departed-engineer alert address.',
    'Asks about an interim route and surfaces the local HR admin fallback for urgent payroll approvals.',
    'Agrees clear next steps for certificate rollover and vendor coordination plus a firm callback time.',
  ],
  coachingFocus: ['scoping-discovery', 'ownership-next-steps', 'clarity'],
  careExpectations: {
    communicate: [
      'Uses concise peer-level wording with Nora and helps frame a plain update she can pass straight to HR leadership.',
    ],
    accountable: [
      'Owns the case, outlines the certificate rollover steps clearly, and agrees a concrete follow-up time without guessing vendor speed.',
    ],
    resourceful: [
      'Isolates the single failing app quickly, checks certificate expiry and alert routing, and uncovers the local HR fallback.',
    ],
    empathetic: [
      'Recognises the real pressure of payroll day and respects Nora expertise when she pushes back.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Asking an identity engineer to clear browser cookies or reboot laptops.',
    'Arguing defensively about whether Microsoft identity services are down.',
    'Missing the local HR admin fallback while payroll cut-off approaches.',
    'Forgetting to check why renewal alerts were missed so other apps do not fail next.',
    'Ending without a clear owner or specific callback time.',
  ],
  goodBehaviours: [
    'Acknowledging payroll urgency and taking immediate case ownership.',
    'Asking early whether other enterprise single sign-on apps are still working.',
    'Checking the HR portal rejection wording and prompting a check on the signing certificate expiry.',
    'Asking how HR can process urgent approvals in the meantime.',
    'Confirming next steps, alert-recipient cleanup and an exact follow-up time.',
  ],
  expectedOutcome:
    'Nora has a named owner, has identified the expired HR signing certificate and misrouted renewal alerts, knows HR admins can use their local fallback for urgent payroll approvals in the meantime, and has a firm callback time.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): the HR portal signing certificate expired at midnight, and renewal notifications still went to an engineer who left last spring. Every other single sign-on app works fine, and HR admins have a local fallback sign-in for urgent payroll approvals. Nora is terse, frustrated and technically expert. A strong call skips beginner scripts, isolates the single app, prompts checking the signing certificate and alert routing, uncovers the local fallback, stays calm if challenged, and agrees clear next steps and callback timing.',
} satisfies ScenarioInput;

export default scenario;
