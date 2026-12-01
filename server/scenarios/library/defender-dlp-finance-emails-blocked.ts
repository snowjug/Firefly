import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard follow-up scenario. Everything here is fictional: people, organisation and case.
// Defender for Office 365 and Microsoft Purview are real products, so the scenario describes only
// what the customer sees and was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// Woodgrove Insurance's compliance team switched a newly configured Microsoft Purview sensitive
// information policy from monitor mode to block mode yesterday afternoon, and forgot to add the
// external audit firm's domain to the exception list. Internal emails carrying the same quarterly
// finance spreadsheets deliver normally; only outbound messages to the external auditors are
// blocked. The auditors can still receive the packs via the approved secure document portal as an
// interim bridge while compliance and IT review the exception.
//
// Malcolm is frustrated and demanding on a follow-up call after no one updated him. A strong call
// apologises for the silence without excuses, takes clear ownership, scopes internal versus
// external delivery and recent policy changes without blaming compliance, uncovers the approved
// secure portal workaround so the audit filing stays on track, never promises a policy override
// without approval, and sets a firm update time.

const scenario = {
  id: 'defender-dlp-finance-emails-blocked',
  version: 1,
  title: 'Microsoft Purview policy blocking finance emails to external auditors',
  shortTitle: 'Purview blocking finance emails',
  listSummary:
    'An audit liaison chases a follow-up case after Microsoft Purview blocks quarterly finance emails.',
  summary:
    'Sev B core follow-up call. Malcolm Fraser at Woodgrove Insurance reports that a Microsoft Purview data loss prevention policy is wrongly blocking quarterly finance emails addressed to external auditors. He is frustrated and demanding after waiting for an update. Practise ownership, scoping policy changes, and interim workarounds.',
  tags: ['sev b', 'core', 'purview', 'dlp', 'follow-up', 'ownership'],
  estimatedMinutes: 12,

  product: { id: 'defender-office-365', area: 'Microsoft Purview DLP' },
  caseReference: 'SIM-510035',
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
  startingTemperature: 'frustrated',
  proficiency: 'intermediate',
  style: 'demanding',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Malcolm Fraser',
    speaker: 'male',
    role: 'External Audit Liaison',
    organisation: 'Woodgrove Insurance',
    background:
      'Malcolm coordinates quarterly statutory reporting between Woodgrove Insurance finance teams and their external audit firm. He understands business email tools and compliance rules well, though he does not administer security policies himself. Missing filing windows draws immediate scrutiny from the audit committee.',
    voice:
      'Brisk, direct and demanding. Speaks in clear business terms, presses for named owners and deadlines, and pushes back if told to wait without a plan. Softens when someone apologises cleanly for the delay, owns the case and works constructively on an interim path.',
  },
  environment: {
    details: [
      'Finance managers email quarterly reconciliations and reserve spreadsheets to external auditors during close week.',
      'Woodgrove Insurance uses Microsoft Purview policies alongside its Microsoft 365 email protection.',
      'The company compliance team and IT security engineers manage outbound data protection rules.',
      'Malcolm coordinates audit deliverables but does not hold administrator access to policy consoles.',
    ],
  },
  affectedUsers: {
    low: { count: 2, summary: 'Malcolm and one senior accountant sending one audit pack.' },
    medium: {
      count: 8,
      summary: 'Eight finance reporting leads preparing quarterly schedules for the auditors.',
    },
    high: {
      count: 24,
      summary:
        'Twenty-four finance and actuarial staff facing a statutory quarterly audit cut-off.',
    },
  },
  customerObjective:
    'Unblock legitimate quarterly finance mail to the external auditors quickly and ensure audit deliverables meet the statutory cut-off.',
  customerExpectation:
    'An owner who takes charge of the follow-up, explains in plain words what is needed, helps find a way to keep the audit moving in the meantime, and commits to when he will hear back.',
  desiredOutcome:
    'Malcolm has a named owner, understands why outbound messages are hitting the rule, has an agreed interim route for urgent packs in the meantime, and knows the exact next update time.',
  previousTroubleshooting: [
    'Malcolm asked a colleague in finance to send the same quarterly summary from a second mailbox, and it received the same block notice.',
    'Malcolm removed extra attachments and sent a smaller file, which was still stopped.',
  ],
  recentChanges: [
    'Malcolm has been emailing the same external audit contacts with quarterly files for over two years with no prior blocks.',
  ],

  publicBrief: {
    issue: 'Finance emails to external auditors are being blocked by a Microsoft Purview policy.',
    impact: {
      low: 'One audit pack is held up, with comfortable time before the filing cut-off.',
      medium: 'Several quarterly finance schedules are delayed and auditors are chasing updates.',
      high: 'Quarterly audit deliverables are blocked right before a strict statutory reporting deadline.',
    },
    objective:
      'Own the follow-up, scope what is blocked and why, identify an interim path, and set update times.',
    knownContext:
      'Malcolm Fraser coordinates external audits at Woodgrove Insurance. He is frustrated after waiting on a case and expects firm commitments.',
    previousContact:
      'Malcolm logged this case yesterday evening after outbound audit emails were rejected. No engineer has called him back yet.',
    environment:
      'Finance staff send quarterly files via Microsoft 365 email protected by Microsoft Purview policies.',
  },
  brief: {
    situation:
      'An external audit liaison is chasing an open case because a Microsoft Purview data loss prevention policy is blocking quarterly finance emails addressed to external auditors. He is frustrated and demanding.',
    goal: 'Acknowledge the missed update without excuses, take ownership, scope what works versus what fails and what changed, uncover a safe interim route, and agree clear next steps with times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot view or change Woodgrove Insurance policies in this practice call, so rely on what Malcolm tells you.',
    ],
  },

  openingCore:
    'A Microsoft Purview policy keeps blocking our legitimate quarterly finance emails to our external auditors.',
  impactVariants: {
    low: {
      summary: 'It is holding up one early review pack, though we still want it sorted promptly.',
      detail:
        'Only myself and one accountant are trying to send a preliminary schedule right now, so there is breathing room before the formal sign-off.',
      deadline: 'We would like this cleared within the next couple of days.',
    },
    medium: {
      summary: 'Several quarterly schedules are stuck and the audit manager is already chasing me.',
      detail:
        'Eight finance reporting leads cannot email their working packs out to the audit firm, and we are losing half a day of review time.',
      deadline: 'The auditors need those schedules by end of business tomorrow.',
    },
    high: {
      summary:
        'We have a statutory quarterly audit cut-off approaching and twenty-four finance staff cannot send a single pack out.',
      detail:
        'Twenty-four finance and actuarial staff are locked out of emailing quarterly files to our external auditors. If we miss the audit committee window, it becomes a formal governance breach.',
      deadline: 'The partner sign-off pack must reach the auditors by four o clock this afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged this case yesterday evening about our quarterly audit emails being stopped, and nobody has called me back. We are running out of time.',
      brief:
        'Malcolm opened a case yesterday evening about blocked finance audit emails and has received no update since.',
    },
    escalated: {
      opening:
        'This is now my second chase on our blocked audit emails, and I still have no named engineer owning it. Our reporting window will not wait.',
      brief:
        'Malcolm has chased the case more than once with no named owner while his reporting deadline approaches.',
    },
    closure: {
      opening:
        'I am calling back on the blocked audit emails case. Our outbound packs are going through again, so I want to confirm everything before we close it.',
      brief:
        'Malcolm expects to confirm delivery is restored, review what changed, and agree how to avoid surprises next quarter.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday evening',
      summary:
        'Malcolm raised a case reporting that quarterly finance emails to external auditors were receiving a policy block notice.',
    },
    {
      when: 'This morning',
      summary:
        'No engineer had contacted him yet, and a fresh batch of spreadsheets hit the same block.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-block-notice',
      text: 'Every time we email quarterly spreadsheets to our external auditors, the message bounces back saying it matches a sensitive data rule.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'There is no override button offered to the sender; it simply stops the message from leaving.',
      simple:
        'When we email our quarterly spreadsheets to the external auditors, the message bounces back saying it matches a sensitive data rule.',
    },
    {
      id: 'kf-closure-working',
      text: 'The test pack reached the audit partner cleanly this morning after the exception was put in place.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'The test pack reached the audit partner cleanly this morning.',
    },
    {
      id: 'kf-file-contents',
      text: 'The attachments hold reserve tables and account reference numbers that our auditors must legally review.',
      intents: ['environment', 'problem_description'],
      simple:
        'The attachments contain reserve tables and account reference numbers that our auditors must inspect.',
    },
    {
      id: 'kf-tried',
      text: 'A finance colleague tried sending from another mailbox and we also tested a smaller single spreadsheet, and both were blocked.',
      intents: ['already_tried'],
      simple:
        'A colleague tried from another mailbox and we tested a smaller spreadsheet. Both were blocked.',
    },
    {
      id: 'kf-outcome',
      text: "I need one engineer to own this, help us get today's audit packs delivered safely, and coordinate the rule fix.",
      intents: ['expected_outcome'],
      simple:
        "I need one engineer to own this, help us send today's audit packs safely, and coordinate the rule fix.",
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-started',
      intents: ['timing_onset'],
      text: 'It seemed to start late yesterday, because our morning draft files went through without a hitch.',
      confirmedText:
        'Looking at our sent timestamps, an email at eleven in the morning delivered fine, and the next one at three in the afternoon was blocked.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-bounce-wording',
      intents: ['error_message'],
      cues: ['exact message', 'bounce', 'notice', 'wording', 'what does it say', 'policy tip'],
      checking: 'Give me a second to pull up the rejection email on my screen.',
      text: 'The notice says delivery was stopped because the attachment contains regulated financial identifiers restricted from leaving the organisation.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-rule-configuration',
      intents: ['environment', 'account_details'],
      cues: ['rule name', 'conditions', 'exact policy', 'priority', 'admin centre', 'classifier'],
      text: 'I cannot open the compliance console to see the exact rule configuration. Our compliance manager and IT security hold those permissions.',
      whoKnows: 'our compliance manager and IT security',
    },
    {
      id: 'uf-other-departments',
      intents: ['affected_scope'],
      cues: ['underwriting', 'claims', 'hr', 'other departments', 'whole company'],
      text: 'I do not know whether claims or underwriting are hitting the same rule; I only work with the finance audit team.',
      whoKnows: 'our IT service desk',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-audit-partner',
      text: 'Our lead external auditor flew in from Edinburgh this morning and is sitting in a conference room waiting on these schedules.',
    },
    {
      id: 'if-new-office',
      text: 'Finance moved up to the fourth floor last month, so half the printers still drop jobs.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-internal-delivers-fine',
      importance: 'important',
      label: 'Internal finance emails send normally',
      statement:
        'When we send those exact same quarterly spreadsheets internally between finance colleagues, they deliver right away with no block at all. It only stops when addressed outside the company.',
      partialStatement:
        'Not every copy fails; colleagues inside our office still received the same spreadsheets fine.',
      revealWhen:
        'Asks whether the same spreadsheets can be sent internally or to other recipients, or whether only external messages are blocked.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['problem_description'],
      cues: [
        'internal',
        'internally',
        'inside the company',
        'other recipients',
        'only external',
        'outside',
        'same spreadsheet',
        'between colleagues',
        'every recipient',
      ],
      hint: 'Oddly enough, sending the exact same files inside our own team still works.',
      minDifficulty: 'starter',
      statementTerse:
        'Internal mail with the same spreadsheets delivers fine. Only external fails.',
      statementSimple:
        'When we email those same spreadsheets inside the company, they deliver fine. They only stop when sent outside.',
      missedConsequence:
        'Without confirming internal delivery works, the investigation can waste time on file corruption or general mail flow rather than an outbound scope rule.',
      betterQuestion:
        'Do those exact same spreadsheets send normally between internal colleagues, or are only external recipients blocked?',
    },
    {
      id: 'hf-compliance-block-mode',
      importance: 'critical',
      label: 'Compliance switched new policy to enforcement',
      statement:
        "I got a quick message from our compliance analyst ten minutes ago: they moved a new sensitive information rule from testing into full blocking mode yesterday afternoon, and nobody added the audit firm's domain to the exception list.",
      revealWhen:
        'Asks whether any security or compliance team changed policies, turned on enforcement, or updated rules around the time the blocks started.',
      intents: ['recent_changes'],
      cues: [
        'change',
        'changed',
        'compliance',
        'new policy',
        'turned on',
        'block mode',
        'enforced',
        'enforcement',
        'exception',
        'exclusion',
        'domain',
        'yesterday',
      ],
      hint: 'Our compliance team was rolling out a new data protection rule this week.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        "Compliance switched a new sensitive-data rule to block mode yesterday afternoon without exempting the audit firm's domain.",
      statementSimple:
        'Our compliance team moved a new sensitive information rule into block mode yesterday afternoon. They did not add the audit firm domain to the exception list.',
      missedConsequence:
        'The root cause behind the sudden rejections is missed, leaving the engineer guessing at service faults instead of coordinating an approved exception with compliance and IT.',
      betterQuestion:
        'Did your compliance or IT security team turn on or tighten any data protection policy yesterday?',
    },
    {
      id: 'hf-secure-portal-bridge',
      importance: 'important',
      label: 'Approved secure document portal available',
      statement:
        'We do have an approved secure document portal that the external auditors already have logins for. Uploading there takes a few extra minutes per pack, so we usually prefer email, but compliance already signed it off.',
      revealWhen:
        'Asks whether there is any approved alternative or temporary way to share the files with the auditors while the email exception is reviewed.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'alternative',
        'another way',
        'in the meantime',
        'meantime',
        'portal',
        'temporary',
        'upload',
        'share securely',
        'other way',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Auditors already have access to our approved secure document portal, though uploading takes longer.',
      statementSimple:
        'We have an approved secure document portal that the auditors can already use. Uploading there takes a few extra minutes, but compliance already approved it.',
      missedConsequence:
        'Without surfacing the approved portal, Malcolm feels trapped waiting on an exception while the statutory audit cut-off passes.',
      betterQuestion:
        'Is there another approved way to share these files with the auditors in the meantime while the email exception is reviewed?',
    },
    {
      id: 'hf-compliance-signoff-needed',
      importance: 'helpful',
      label: 'Head of compliance must approve exemptions',
      statement:
        'Our IT engineers will not add an external domain exemption without written sign-off from our Head of Compliance, who is in a board meeting until early afternoon.',
      revealWhen:
        "Asks who on the customer's side can approve or make a policy exception change and when they are available.",
      intents: ['account_details', 'urgency_deadline'],
      cues: [
        'who can approve',
        'who approves',
        'who can change',
        'sign-off',
        'authorise',
        'authorize',
        'available',
        'it contact',
        'compliance lead',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'IT needs written sign-off from our Head of Compliance, who is in a board meeting until early afternoon.',
      statementSimple:
        'IT cannot add a domain exception without written approval from our Head of Compliance. She is in a board meeting until early afternoon.',
      missedConsequence:
        'The engineer promises or plans an immediate rule change that cannot happen until internal approval is secured.',
      betterQuestion:
        'Who on your side can approve and apply an exception to that rule, and are they reachable today?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-microsoft-changed-filter',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Microsoft must have altered the mail filter overnight, because we sent these exact files fine for years.',
      truth:
        "In this scenario Woodgrove's own compliance team moved a new rule into block mode yesterday without exempting the audit domain; the engineer should investigate calmly without blaming either side.",
    },
  ],

  curveballs: [
    {
      id: 'cb-disable-rule-now',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Can you just turn off this blocking rule from your side right now and guarantee our afternoon pack will go straight through?',
      followUp:
        'Why cannot support just override it for a couple of hours while we finish the audit?',
      expectedResponse:
        "Explain calmly that Microsoft support cannot bypass or alter Woodgrove's own data protection policies, avoid blaming compliance, reinforce the approved portal route for urgent files, and outline the exact steps for IT and compliance.",
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -6 },
    },
    {
      id: 'cb-escalate-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 5, latestTurn: 9, whenOwnershipUnclear: true },
      statement:
        'Nobody called me back since yesterday evening. Put a manager on the line who will actually take responsibility for this.',
      followUp: 'I want a named person accountable for this before I hang up.',
      expectedResponse:
        'Apologise cleanly for the missed follow-up without excuses, take explicit personal ownership, offer a path to a duty manager if he still wants one, and commit to a concrete next update time.',
      minDifficulty: 'standard',
      effects: { temperature: 7, trust: -7, patience: -5 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'ask-manager',
    'deadline',
    'previous-bad-experience',
  ],

  expectedDiscoveryAreas: [
    'Exact block message and when it began',
    'Whether internal delivery works normally',
    'Any recent compliance or policy changes',
    'Approved alternative ways to deliver urgent files',
    'Who internally can approve an exception',
  ],
  successCriteria: [
    'Apologises for the missed follow-up without making excuses and takes clear ownership early.',
    'Acknowledges the statutory audit pressure before diving into troubleshooting.',
    "Scopes internal versus external delivery and uncovers yesterday's compliance policy switch without blaming anyone.",
    'Identifies the approved secure document portal as an interim bridge to protect the audit deadline.',
    'Explains plainly why support cannot unilaterally override customer security rules and agrees concrete next steps with a specific update time.',
  ],
  coachingFocus: ['ownership-next-steps', 'scoping-discovery', 'empathy-deescalation'],
  careExpectations: {
    communicate: [
      'Uses clear, direct business language suited to an impatient liaison and summarises agreed steps before closing.',
    ],
    accountable: [
      'Apologises cleanly for the delayed callback, takes named ownership, refuses unauthorised policy overrides honestly, and gives a firm update time.',
    ],
    resourceful: [
      'Checks internal versus external delivery, recent policy changes, and who holds approval authority.',
      'Uncovers the approved secure document portal so urgent audit files are not stalled.',
    ],
    empathetic: [
      'Acknowledges the statutory deadline pressure and frustration from waiting overnight without getting defensive.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    "Blaming Woodgrove's compliance team for forgetting the exception instead of keeping the focus constructive.",
    "Making excuses for why nobody called him back after yesterday's case.",
    'Promising to turn off the Microsoft Purview rule directly from Microsoft support.',
    'Missing the approved secure portal workaround while waiting on afternoon compliance sign-off.',
  ],
  goodBehaviours: [
    'Owning the missed follow-up immediately and naming yourself as the case owner.',
    'Asking whether the same spreadsheets deliver internally and whether any data protection rule changed yesterday.',
    'Proposing the approved secure portal as a compliant interim route for urgent packs.',
    'Confirming who internally must approve the domain exception and agreeing an exact callback time.',
  ],
  expectedOutcome:
    'Malcolm has a named owner, understands why outbound audit emails are blocked, uses the approved secure document portal in the meantime for urgent packs, and has a clear plan and update time for coordinating the approved exception.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): compliance moved a new Microsoft Purview sensitive-information rule from test to block mode yesterday afternoon without adding the external audit firm domain to exceptions. Internal emails with the same spreadsheets work fine. The approved secure document portal provides a compliant interim bridge while IT awaits written sign-off from the Head of Compliance. Malcolm is frustrated and demanding on a follow-up call. A strong call owns the missed callback, stays neutral without blaming compliance, uncovers the policy switch and portal bridge, refuses to promise an unauthorised override, and agrees an exact update time.',
} satisfies ScenarioInput;

export default scenario;
