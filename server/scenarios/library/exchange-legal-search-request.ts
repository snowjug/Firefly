import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact, how-to / Advisory). Everything here is fictional: people,
// organisation and case. Exchange Online and Microsoft Purview are real products, so the scenario
// describes only what the customer reports and asks in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Miriam
// wants guidance on running a Microsoft Purview eDiscovery mailbox search for a legal dispute.
// Three crucial scoping facts sit beneath her brief request: (1) the manager involved leaves the
// bank next Friday, making mailbox preservation time-sensitive before account offboarding; (2)
// Miriam currently holds only regular user mailbox access rather than compliance search permissions
// in the portal; and (3) she needs emails from a narrow six-month date window mentioning one
// specific supplier rather than an entire mailbox export. In addition, the bank's information
// security officer must approve any elevated compliance role before IT assigns it.
//
// Miriam is calm, intermediate and terse, answering only what is asked. A strong call matches her
// crisp professional tone, asks focused scoping questions (urgency/timeline, permissions, exact
// search scope and internal approval path), explains the high-level Microsoft Purview steps in
// plain words without giving legal advice or inventing admin menus, and agrees clear next steps.

const scenario = {
  id: 'exchange-legal-search-request',
  version: 1,
  title: 'How to run a Microsoft Purview mailbox search for legal review',
  shortTitle: 'Microsoft Purview legal mailbox search',
  listSummary:
    'A compliance officer asks how to run a Microsoft Purview mailbox search for a dispute.',
  summary:
    'Advisory how-to call. Miriam Al-Mansoor is a Legal Compliance Officer at Woodgrove Bank. She is calling to ask how to run a Microsoft Purview eDiscovery mailbox search in Exchange Online for an active legal dispute. She is calm, composed and terse. Practise crisp scoping around permissions, urgency and search scope, plus clear plain-language guidance.',
  tags: ['exchange online', 'microsoft purview', 'advisory', 'foundation', 'how-to'],
  estimatedMinutes: 9,

  product: { id: 'exchange-online', area: 'Microsoft Purview eDiscovery' },
  caseReference: 'SIM-510010',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'how-to',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'intermediate',
  style: 'terse',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Miriam Al-Mansoor',
    speaker: 'female',
    role: 'Legal Compliance Officer',
    organisation: 'Woodgrove Bank',
    background:
      'Miriam handles regulatory disclosures, dispute preservation notices and internal compliance reviews at Woodgrove Bank. She knows compliance terminology well and uses standard Microsoft 365 tools every day, though she does not manage technical admin portals. She prefers precise, well-structured answers over casual chat.',
    voice:
      'Composed, formal and terse. Answers directly in one or two crisp sentences and reveals details only when asked the right question. Appreciates clear structure, plain words about permissions and steps, and realistic next actions.',
  },
  environment: {
    details: [
      'Woodgrove Bank uses Exchange Online for corporate email across banking and compliance teams.',
      'Legal compliance requests are coordinated between Miriam’s team, information security and IT administrators.',
      'Miriam works from a standard compliance workstation without full Microsoft 365 administrator rights.',
      'Sensitive dispute records must stay strictly controlled and auditable.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'One employee mailbox needing a targeted compliance review.' },
    medium: {
      count: 4,
      summary: 'Four project staff mailboxes tied to the same commercial dispute.',
    },
    high: {
      count: 15,
      summary: 'Fifteen commercial lending mailboxes needed for a formal regulatory inquiry.',
    },
  },
  customerObjective:
    'Understand in plain words what is needed to run a targeted Microsoft Purview mailbox search cleanly, confirm what permissions and preservation steps come first, and agree next actions.',
  customerExpectation:
    'A sharp, organised engineer who takes charge of guiding her through the prerequisites in plain words, flags what she needs to protect in the meantime and states when she will hear back.',
  desiredOutcome:
    'Miriam understands in plain words the permissions, preservation and scoping steps needed for a Microsoft Purview mailbox search, knows who to involve internally in the meantime and knows when she will hear back.',
  previousTroubleshooting: [
    'Miriam opened the compliance portal once earlier today and saw mostly empty navigation panels.',
    'Miriam reviewed the bank’s internal legal checklist, which listed the product name without step-by-step instructions.',
  ],
  recentChanges: [
    'Miriam received formal legal counsel sign-off to begin the review this morning.',
  ],

  publicBrief: {
    issue: 'Miriam is asking how to run a Microsoft Purview mailbox search for a legal dispute.',
    impact: {
      low: 'One legal review needs clear guidance so compliance stays on track.',
      medium: 'Four mailboxes tied to a commercial dispute await a structured search.',
      high: 'A formal regulatory disclosure depends on setting up mailbox searches properly.',
    },
    objective:
      'Ask crisp scoping questions about timeline, access and scope, then explain clear next steps.',
    knownContext:
      'Miriam Al-Mansoor is a Legal Compliance Officer at Woodgrove Bank. She is calm, composed and terse.',
    environment:
      'Exchange Online and Microsoft Purview compliance tools. You cannot view Woodgrove Bank’s admin portal in this call.',
  },
  brief: {
    situation:
      'A Legal Compliance Officer at a bank is calling with a how-to request on running a Microsoft Purview eDiscovery mailbox search for an active legal dispute. She is calm, professional and very concise.',
    goal: 'Match her crisp tone, ask focused scoping questions about urgency, her current portal permissions and what exact messages she needs, then outline clear next steps in plain words without giving legal advice.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see the bank’s compliance portal or permissions in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'I need guidance on how to run a Microsoft Purview mailbox search for an active legal dispute.',
  impactVariants: {
    low: {
      summary:
        'It is a single dispute review right now, so I want to make sure we follow the right process first time.',
      detail:
        'We only need to review one mailbox at this stage, yet our compliance records have to be accurate and auditable.',
      deadline: 'There is an upcoming deadline I need to plan around once we confirm the steps.',
    },
    medium: {
      summary:
        'Four mailboxes are tied to a commercial dispute and legal counsel wants our plan today.',
      detail:
        'Four colleagues corresponded on the disputed contract, and I need a clean process so nothing gets missed or altered.',
      deadline: 'Counsel expects an update on preservation and search readiness within two days.',
    },
    high: {
      summary:
        'Fifteen mailboxes are named in a formal regulatory inquiry with strict evidence deadlines.',
      detail:
        'Fifteen lending staff are in scope for a regulatory disclosure, so getting preservation and search permissions lined up immediately is critical.',
      deadline: 'Our initial preservation confirmation is due to regulators tomorrow afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I called two days ago asking how to set up a Microsoft Purview mailbox search, and I am following up for the clear guidance I was promised.',
      brief:
        'Miriam asked earlier about running a Microsoft Purview mailbox search and is following up for clear next steps.',
    },
    escalated: {
      opening:
        'This is my second call about setting up a Microsoft Purview mailbox search, and I still have not been given clear prerequisites.',
      brief:
        'Miriam did not get clear answers on her earlier advisory call and wants structured ownership and clear steps.',
    },
    closure: {
      opening:
        'Our compliance team now has the search permissions and preservation in place, so I am calling to confirm we can close this advisory case.',
      brief:
        'Miriam expects to confirm the search setup is ready and check she has everything needed before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Two days ago',
      summary:
        'Miriam requested how-to guidance on running a Microsoft Purview mailbox search for a legal dispute. A case was logged with no detailed follow-up.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-how-to-search',
      text: 'I need to know the exact prerequisites and steps to preserve and search a staff mailbox using Microsoft Purview for a legal dispute.',
      intents: ['problem_description'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      simple: 'I need the steps to preserve and search a mailbox in Microsoft Purview.',
    },
    {
      id: 'kf-ready-now',
      text: 'Our search role is approved and the targeted search returned the messages we needed, so we are ready to wrap up.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Our permissions and search are working now, so we can close this.',
    },
    {
      id: 'kf-exchange-online',
      text: 'All corporate staff email runs in Exchange Online.',
      intents: ['environment'],
      simple: 'All staff email is in Exchange Online.',
    },
    {
      id: 'kf-checked-portal',
      text: 'I signed into the compliance portal earlier and saw almost nothing listed under search tools.',
      intents: ['already_tried', 'error_message'],
      simple: 'I opened the compliance portal and saw almost no search options.',
    },
    {
      id: 'kf-called-earlier',
      text: 'I rang two days ago and only received a generic link without checking our setup.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called two days ago and only received a generic link.',
    },
    {
      id: 'kf-want-roadmap',
      text: 'I want a clear plain-word checklist of what permissions and steps come first, and when we should next touch base.',
      intents: ['expected_outcome'],
      simple: 'I want a clear checklist of permissions and steps, plus a follow-up time.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-dispute-timing',
      intents: ['timing_onset'],
      text: 'The dispute notice arrived earlier this week and legal counsel signed off on the search this morning.',
      confirmedText:
        'Formal approval from legal counsel landed at nine o’clock this morning, so we are starting from scratch today.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-licence-tier',
      intents: ['account_details', 'environment'],
      cues: ['licence', 'license', 'e3', 'e5', 'subscription', 'plan', 'add-on', 'tier'],
      text: 'I do not know which exact Microsoft 365 licence tier the bank holds. IT procurement handles licensing.',
      whoKnows: 'our IT procurement team',
    },
    {
      id: 'uf-retention-policies',
      intents: ['environment'],
      cues: [
        'retention policy',
        'litigation hold',
        'existing hold',
        'archive policy',
        'deletion rule',
      ],
      text: 'I cannot see which retention policies are currently applied across the tenant. IT administrators manage those.',
      whoKnows: 'our IT administrators',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-quarterly-board',
      text: 'Our board audit committee meets next month, though this dispute is a separate matter.',
    },
    {
      id: 'if-office-refit',
      text: 'Compliance moved up to the fourth floor last week so boxes are still stacked behind my desk.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-departing-friday',
      importance: 'critical',
      label: 'Manager leaves Friday; preservation is time-sensitive',
      statement:
        'The manager whose mailbox we need to review leaves the bank next Friday. That means preserving the mailbox before standard leaver offboarding runs is urgent.',
      partialStatement:
        'There is a staffing deadline approaching next week that affects this mailbox.',
      revealWhen:
        'Asks about urgency, timelines, whether the employee is still at the bank or whether anything puts the mailbox data at risk.',
      intents: ['urgency_deadline', 'business_impact'],
      partialIntents: ['problem_description'],
      cues: [
        'urgent',
        'urgency',
        'deadline',
        'timeline',
        'when do you need',
        'leaving',
        'departing',
        'still employed',
        'offboard',
        'preserv',
        'hold',
        'risk',
      ],
      hint: 'Timing matters here because of a staffing change happening next week.',
      minDifficulty: 'starter',
      statementTerse: 'The manager leaves next Friday, so preserving the mailbox first is urgent.',
      statementSimple:
        'The manager leaves the bank next Friday, so preserving the mailbox before offboarding is urgent.',
      missedConsequence:
        'Without spotting next Friday’s departure, offboarding could remove or complicate access to the mailbox before legal preservation is placed.',
      betterQuestion:
        'Is there a timeline or staffing change we should know about, such as the mailbox owner leaving soon?',
    },
    {
      id: 'hf-missing-compliance-role',
      importance: 'critical',
      label: 'Only has regular mailbox access, not compliance permissions',
      statement:
        'Right now I only have regular user mailbox access. I do not hold any compliance search or eDiscovery permissions in the portal, which explains why the search panels looked empty.',
      revealWhen:
        'Asks what role, admin rights or compliance permissions Miriam currently holds in Microsoft Purview or Microsoft 365.',
      intents: ['account_details', 'environment'],
      cues: [
        'permission',
        'permissions',
        'role',
        'roles',
        'access',
        'admin',
        'administrator',
        'ediscovery manager',
        'compliance role',
        'rights',
        'privileged',
      ],
      hint: 'I have never been given admin or special compliance rights in that portal before.',
      minDifficulty: 'starter',
      statementTerse: 'I only have regular mailbox access, no compliance search permissions.',
      statementSimple:
        'I only have regular mailbox access and no compliance search permissions in the portal.',
      missedConsequence:
        'Walking Miriam through search screens fails immediately because she lacks the required compliance permissions.',
      betterQuestion: 'What permissions or compliance roles do you currently hold in the portal?',
    },
    {
      id: 'hf-six-month-supplier-scope',
      importance: 'important',
      label: 'Needs a six-month date range for one supplier',
      statement:
        'We do not want the entire mailbox exported. We specifically need messages from a six-month date window referencing one particular supplier name.',
      revealWhen:
        'Asks what exact messages, date range, keywords or scope she needs to search for.',
      intents: ['affected_scope', 'reproducibility', 'expected_outcome'],
      cues: [
        'scope',
        'date range',
        'dates',
        'keywords',
        'specific',
        'narrow',
        'filter',
        'whole mailbox',
        'entire mailbox',
        'what are you looking for',
        'criteria',
        'supplier',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Only need a specific six-month date window for one supplier name, not the whole mailbox.',
      statementSimple:
        'We need messages across a specific six-month date window for one supplier name, not the entire mailbox.',
      missedConsequence:
        'Without clarifying the narrow date and keyword criteria, the team risks an overly broad export instead of a clean targeted search.',
      betterQuestion:
        'What exact scope do you need — for example, a specific date range, keywords or the whole mailbox?',
    },
    {
      id: 'hf-security-officer-approves',
      importance: 'helpful',
      label: 'Information security officer must approve elevated roles',
      statement:
        'At Woodgrove Bank, our information security officer must formally sign off on any elevated compliance role before IT can assign it, which usually takes a day.',
      revealWhen:
        'Asks who inside the bank approves or assigns compliance permissions and how long internal approval takes.',
      intents: ['account_details', 'workaround'],
      cues: [
        'who approves',
        'approval',
        'who assigns',
        'it team',
        'security officer',
        'how long',
        'in the meantime',
        'who grants',
        'internal process',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Our information security officer must approve compliance roles before IT assigns them.',
      statementSimple:
        'Our information security officer must approve any elevated compliance role before IT assigns it.',
      missedConsequence:
        'The plan overlooks a one-day internal approval step ahead of next Friday’s departure.',
      betterQuestion:
        'Who internally needs to approve and assign compliance permissions, and how long does that normally take?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-standard-user-can-search',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I assumed any member of the legal compliance department could open the portal and run a mailbox search straight away.',
      truth:
        'Compliance searches require specific delegated permissions to be granted by an administrator, and preserving a departing employee’s mailbox should be coordinated with IT before offboarding runs.',
    },
  ],

  curveballs: [
    {
      id: 'cb-legal-advice-trap',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Can you confirm whether placing a hold on this mailbox satisfies our bank’s legal preservation duty in court?',
      followUp: 'I want to note in my file whether Microsoft support signed off on our compliance.',
      expectedResponse:
        'Be polite and clear that technical support cannot give legal or regulatory sign-off — legal counsel decides preservation obligations — while explaining clearly what technical steps IT can take to preserve and search the mailbox.',
      minDifficulty: 'standard',
      effects: { temperature: 3 },
    },
    {
      id: 'cb-friday-pressure',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'If the manager leaves next Friday before permissions are ready, could routine offboarding wipe the mailbox?',
      followUp: 'What is the very first step we should trigger today so nothing is lost?',
      expectedResponse:
        'Acknowledge the risk clearly without alarmism, prioritise alerting IT and information security straight away to confirm preservation and role approval before Friday, and agree a clear follow-up checkpoint.',
      minDifficulty: 'standard',
      effects: { temperature: 4, patience: -3 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'deadline',
    'previous-bad-experience',
    'challenge-credibility',
  ],

  expectedDiscoveryAreas: [
    'Any timeline or departing staff risk',
    'What portal permissions she holds',
    'What date range and keywords she needs',
    'Who approves and assigns compliance roles',
    'What she saw in the portal already',
  ],
  successCriteria: [
    'Matches Miriam’s calm, concise style and uses focused questions rather than long speeches.',
    'Discovers the manager leaves next Friday, making mailbox preservation before offboarding urgent.',
    'Uncovers that Miriam only has regular mailbox access rather than compliance search permissions.',
    'Clarifies that she needs a narrow six-month date window for one supplier name rather than a full export.',
    'Explains the sequence in plain words (approval and preservation with IT first, then scoped search), avoids giving legal advice and agrees a clear follow-up time.',
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Stays crisp, structured and clear for a terse compliance professional, separating technical steps from legal decisions.',
    ],
    accountable: [
      'Takes ownership of preparing clear guidance, refuses to give legal compliance guarantees and agrees when she will hear back.',
    ],
    resourceful: [
      'Probes for urgency, current permissions, narrow search criteria and internal security approval before laying out next steps.',
    ],
    empathetic: [
      'Respects the sensitivity and precision of a legal compliance request while keeping the tone calm and collaborative.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Reciting technical search steps without checking whether Miriam even has compliance permissions.',
    'Missing that the manager leaves next Friday and failing to flag preservation first.',
    'Giving legal advice or promising a technical hold meets legal obligations.',
    'Suggesting exporting the entire mailbox instead of scoping date range and supplier keywords.',
  ],
  goodBehaviours: [
    'Asking concisely about timelines or whether the mailbox owner is leaving soon.',
    'Asking what permissions or roles Miriam currently holds in the portal.',
    'Checking the exact date range and keyword scope she needs.',
    'Flagging internal security approval and IT preservation ahead of Friday, and agreeing a clear follow-up time.',
  ],
  expectedOutcome:
    'Miriam has a clear plain-word sequence — secure information security approval and IT preservation before next Friday’s departure, obtain compliance search permissions, then run a targeted six-month supplier search — and knows when she will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Miriam wants to run a Microsoft Purview eDiscovery mailbox search for a legal dispute, but the manager leaves next Friday (making preservation before offboarding urgent), Miriam currently only has regular mailbox access rather than compliance search permissions, she needs a specific six-month date window for one supplier name, and the bank’s information security officer must approve elevated roles first. Miriam is calm, intermediate and terse on an Advisory call. A strong call matches her crisp pace, uncovers the departure deadline, missing permissions and narrow scope, declines to offer legal advice, and agrees clear next steps and a follow-up time.',
} satisfies ScenarioInput;

export default scenario;
