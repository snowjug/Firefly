import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// SharePoint Online is a real product, so the scenario describes only what the customer sees and
// was told, never how permission inheritance works internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): every other folder
// in the same SharePoint document library opens normally for staff. Only the annual budget
// subfolder shows access denied because the finance manager restricted that single folder on Friday
// for an audit review and removed the wider department group by mistake. The museum's SharePoint
// site owner is the person who can restore access once told which group is missing.
//
// Chloe is calm, friendly, non-technical and gives vague answers until asked one focused question
// at a time. A strong call puts her at ease, scopes whether other folders work and what changed on
// Friday, identifies who owns the site, explains in plain words and agrees clear next steps.

const scenario = {
  id: 'sharepoint-folder-access-broken-inheritance',
  version: 1,
  title: 'Department staff get access denied on one budget subfolder',
  shortTitle: 'Access denied on budget subfolder',
  listSummary:
    'A grant administrator says staff see an access-denied message on one SharePoint budget subfolder.',
  summary:
    'Chloe Beaumont administers grants at Baldwin Museum of Science. In this Sev C foundation call, staff see an access-denied screen when trying to open one budget subfolder in SharePoint. She is calm, polite and vague until asked focused questions. Practise structured scoping, plain language and clear next steps.',
  tags: ['permissions', 'SharePoint', 'vague customer', 'Sev C', 'starter'],
  estimatedMinutes: 9,

  product: { id: 'sharepoint-online', area: 'Library permissions' },
  caseReference: 'SIM-510014',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'permissions',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'vague',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Chloe Beaumont',
    speaker: 'female',
    role: 'Grant Administrator',
    organisation: 'Baldwin Museum of Science',
    background:
      'Chloe administers charitable grants and exhibition budgets at Baldwin Museum of Science. She uses SharePoint every day to store funding applications and spreadsheets, but she is not technical and never touches site settings. She is patient and polite, and she tends to answer broadly until someone asks a specific question.',
    voice:
      'Calm, polite and initially vague. Gives general answers like "it just blocks us" until asked one clear question at a time, then shares useful detail. Avoids technical words and appreciates plain, reassuring explanations.',
  },
  environment: {
    details: [
      'Baldwin Museum of Science stores grant files and budgets in a shared SharePoint document library.',
      'Chloe and her department colleagues open files in their web browser on museum laptops.',
      'Staff sign in with their regular work accounts, and email and other tools are working normally.',
      'Chloe does not manage SharePoint access settings herself.',
    ],
  },
  affectedUsers: {
    low: { count: 3, summary: 'Chloe and two grant colleagues who need the budget sheets.' },
    medium: {
      count: 10,
      summary: 'Ten staff across grants and curatorial planning preparing next quarter figures.',
    },
    high: {
      count: 28,
      summary:
        'Twenty-eight museum staff preparing trustees funding packs ahead of a committee deadline.',
    },
  },
  customerObjective:
    'Understand why her team cannot open the budget subfolder and know the right step to get access restored.',
  customerExpectation:
    'Someone patient who explains in plain words what might have happened, takes charge of guiding the next step, checks how she can carry on in the meantime, and says when she will hear back.',
  desiredOutcome:
    'Chloe understands in plain words why only that subfolder may be blocked, knows who can restore access, has a simple plan in the meantime, and knows when she will hear back.',
  previousTroubleshooting: [
    'Chloe refreshed her browser and signed out and back into SharePoint with the same result.',
    'Chloe tried opening the link in a different web browser and saw the same screen.',
  ],
  recentChanges: [
    'Chloe remembered the budget subfolder opened normally when she checked figures late last week.',
  ],

  publicBrief: {
    issue:
      'Department staff see an access-denied screen when opening one budget subfolder in SharePoint.',
    impact: {
      low: 'A few grant staff cannot open one subfolder, with no urgent deadline today.',
      medium: 'Several department staff are waiting on budget figures needed later this week.',
      high: 'Many museum staff are blocked from budget files needed for a trustees review.',
    },
    objective:
      'Ask focused plain questions to clarify vague answers, explain simply and agree next steps.',
    knownContext:
      'Chloe Beaumont is a grant administrator at Baldwin Museum of Science. She is calm, non-technical and gives general answers at first.',
    environment:
      'Department team using a SharePoint document library in a web browser on museum laptops.',
  },
  brief: {
    situation:
      'A grant administrator is calling because department staff get an access-denied screen on one budget subfolder in SharePoint. She is calm and polite, but vague until asked focused questions.',
    goal: 'Use one clear question at a time to narrow down what works, what changed and who controls access, explain in plain words, and agree what happens next and when she will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer answers broadly until you ask something specific.',
      'You cannot see her SharePoint site in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Our department staff keep getting an access-denied screen when we try to open our budget subfolder in SharePoint.',
  impactVariants: {
    low: {
      summary:
        "It isn't an emergency, just inconvenient because we keep our working figures in there.",
      detail:
        "It's me and two colleagues on the grants team. We can get on with other paperwork today, though we'd like to get back in soon.",
      deadline: 'There is no rush today, just sometime in the next day or two would be lovely.',
    },
    medium: {
      summary: 'Ten of us across grants and planning need those figures for our weekly review.',
      detail:
        'Ten colleagues in grants and curatorial planning are blocked from the budget sheets we use to prepare next quarter numbers.',
      deadline: 'We have a department planning meeting on Thursday morning.',
    },
    high: {
      summary: 'Almost thirty staff need those budget files for the trustees funding pack.',
      detail:
        'Twenty-eight people across the museum need the budget subfolder to finish the trustees funding pack, and everyone is asking me what happened.',
      deadline: 'The trustees pack goes out tomorrow afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        "I rang earlier this week because our team couldn't open the budget subfolder in SharePoint, and I haven't had an update yet.",
      brief:
        'Chloe called earlier this week about an access-denied message on one budget subfolder. A case was logged and she has heard nothing since.',
    },
    escalated: {
      opening:
        "This is my second call about our budget subfolder showing access denied, and my colleagues still can't get into it.",
      brief:
        'Chloe has contacted support before about access denied on the budget subfolder, and her team is still blocked.',
    },
    closure: {
      opening:
        "I'm ringing to let you know our team can open the budget subfolder again and to check everything is settled before closing.",
      brief:
        'Chloe expects to confirm access is back for her team and understand how to avoid it happening again.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this week',
      summary:
        'Chloe reported that department staff saw an access-denied screen on one budget subfolder in SharePoint. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-access-denied-screen',
      text: 'Whenever we click the budget subfolder, the page says we need permission to access it.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'There is even a little box offering to request access, though nobody has had a reply from it.',
      simple: 'When we click the budget subfolder, it says we need permission to open it.',
    },
    {
      id: 'kf-browser-checks',
      text: 'I tried refreshing the browser, signing out and back in, and even opening it in a second browser, and it looked just the same.',
      intents: ['already_tried'],
      simple: 'I signed out and back in, and tried another browser. It stayed the same.',
    },
    {
      id: 'kf-signed-in-normal',
      text: 'Our normal museum accounts work everywhere else, including email and the rest of Microsoft 365.',
      intents: ['environment'],
      cues: ['account', 'sign in', 'email', 'other apps', 'rest of microsoft'],
      simple: 'Our museum work accounts work normally in email and other apps.',
    },
    {
      id: 'kf-want-plain-help',
      text: "I'd just like to understand why it's locked us out and know the right way to get the team back in.",
      intents: ['expected_outcome'],
      simple: 'I want to understand why we are blocked and how to get the team back in.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-blocked',
      intents: ['timing_onset'],
      text: "I think it started sometime at the end of last week, though I'm not completely sure which day.",
      confirmedText:
        'Now I check my notebook, I definitely opened a file in there on Thursday afternoon, and on Monday morning it was blocked.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-group-names',
      intents: ['account_details', 'environment'],
      cues: ['security group', 'group name', 'permission level', 'exact group', 'sharepoint group'],
      text: "I wouldn't know the exact name of our SharePoint permission group. Whoever runs the site would know that.",
      whoKnows: 'our SharePoint site owner',
    },
    {
      id: 'uf-audit-logs',
      intents: ['reproducibility', 'recent_changes'],
      cues: ['audit log', 'activity log', 'history', 'version history', 'who clicked'],
      text: "I don't know where to see a log of permission changes. I only ever open and save documents.",
      whoKnows: 'our IT support contact or site owner',
    },
    {
      id: 'uf-other-departments',
      intents: ['affected_scope'],
      cues: ['other departments', 'whole museum', 'everyone in the museum', 'other sites'],
      text: "I haven't checked with other departments outside our library, so I couldn't say about their sites.",
      whoKnows: 'our operations manager',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-dinosaur-gallery',
      text: 'We are getting ready to reopen the fossil wing next month, so the office has been full of display mock-ups.',
    },
    {
      id: 'if-new-printer',
      text: 'Our floor got a new colour printer last Tuesday that nobody has figured out how to load with heavy card yet.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-other-folders-open',
      importance: 'critical',
      label: 'Every other folder in the library still opens normally',
      statement:
        'Every other folder in the exact same SharePoint library still opens without any trouble for me and my colleagues. It is only that one budget subfolder that stops us.',
      partialStatement: 'Most of our library seems fine, actually; it is not the whole site.',
      revealWhen:
        'Asks whether staff can still open other folders in the same library or whether the whole SharePoint site is blocked.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['problem_description'],
      cues: [
        'other folders',
        'rest of the library',
        'whole library',
        'whole site',
        'only that folder',
        'just that folder',
        'anything else open',
        'other files',
      ],
      hint: 'We can still reach plenty of our other documents in that same place.',
      minDifficulty: 'starter',
      statementTerse:
        'Every other folder in the library opens fine. Only the budget subfolder is blocked.',
      statementSimple:
        'Every other folder in the same library opens normally for us. Only that one budget subfolder blocks us.',
      missedConsequence:
        'Without knowing other folders still open, the engineer may look at site-wide access or account problems instead of one folder.',
      betterQuestion:
        'Can you and your team still open the other folders in that same SharePoint library?',
    },
    {
      id: 'hf-friday-audit-restriction',
      importance: 'critical',
      label: 'Finance manager restricted the folder for a Friday audit',
      statement:
        'Come to think of it, our finance manager mentioned locking down that one folder on Friday afternoon for an audit review, and I suspect the wider department group got taken off by mistake.',
      revealWhen:
        'Asks whether anyone changed access, locked down the folder, or ran a review or audit on it recently.',
      intents: ['recent_changes'],
      cues: [
        'change',
        'changed',
        'friday',
        'locked',
        'restricted',
        'audit',
        'finance',
        'removed',
        'touched',
        'updated',
        'permission',
      ],
      hint: 'Finance was doing a review on those budget numbers right before the weekend.',
      minDifficulty: 'starter',
      statementTerse:
        'The finance manager restricted that folder for an audit on Friday and likely removed our team group.',
      statementSimple:
        'Our finance manager restricted that folder on Friday for an audit review. Our department group was probably removed by mistake.',
      missedConsequence:
        'The recent audit restriction is missed, so Chloe is not guided to check why that single folder changed.',
      betterQuestion:
        'Did anyone review, lock down or change access on that folder right before it stopped opening?',
    },
    {
      id: 'hf-site-owner-restores',
      importance: 'important',
      label: 'The site owner can restore the team group',
      statement:
        'Priya in operations is our SharePoint site owner and normally looks after who can see each library. She is in the office today and can put our group back once she knows what happened.',
      revealWhen:
        'Asks who owns or manages the SharePoint site and can approve or restore folder access.',
      intents: ['account_details'],
      cues: [
        'site owner',
        'owner',
        'who controls',
        'who approves',
        'who can grant',
        'who can restore',
        'who looks after',
        'who manages',
        'administrator',
      ],
      minDifficulty: 'starter',
      statementTerse: 'Priya in operations is the site owner and is in today to restore access.',
      statementSimple:
        'Priya in operations is our SharePoint site owner. She is in the office today and can restore our access.',
      missedConsequence:
        'The engineer misses that the museum already has a reachable site owner who can restore access quickly.',
      betterQuestion:
        'Who is the owner of that SharePoint site, and are they available to review folder access?',
    },
    {
      id: 'hf-printed-copy-meanwhile',
      importance: 'helpful',
      label: 'Chloe has a recent copy of the schedule to work from',
      statement:
        "I printed last week's grant schedule before the weekend, so I can keep checking our basic deadlines in the meantime while access is restored.",
      revealWhen:
        'Asks whether Chloe has a temporary copy or way to continue her work while waiting for access.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'copy',
        'keep working',
        'meanwhile',
        'temporary',
      ],
      minDifficulty: 'standard',
      statementTerse: 'I have a printed copy from last week to keep checking deadlines meanwhile.',
      statementSimple:
        'I have a printed copy of the grant schedule from last week. I can use that while we wait.',
      missedConsequence:
        'The engineer misses a simple way to keep Chloe moving calmly while waiting for the site owner.',
      betterQuestion:
        'Do you have another copy or a way to carry on with urgent checks while access is restored?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-account-expired',
      statement:
        "I wondered if our department's SharePoint licences had quietly run out over the weekend.",
      truth:
        'Nothing points to a licence problem. Staff can open every other folder in the library normally; only the single subfolder had its permissions narrowed on Friday.',
    },
  ],

  curveballs: [
    {
      id: 'cb-jargon-pause',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Oh... I see. Well, maybe...',
      followUp: "Sorry, I'm not very technical. Could you put that in everyday words for me?",
      expectedResponse:
        'Notice the hesitation, apologise lightly for any technical wording, and explain in plain everyday language what may have happened to that single folder.',
      minDifficulty: 'standard',
      effects: { patience: -2 },
    },
    {
      id: 'cb-request-button-guarantee',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'If I ask our site owner to click a button on that folder, will all our old files definitely still be untouched inside?',
      followUp: 'Can you promise nothing inside the folder was deleted?',
      expectedResponse:
        'Be honest that you cannot inspect her site directly, explain reassuringly why an access screen usually means permissions changed rather than files disappearing, and agree to check back once the site owner reviews it.',
      minDifficulty: 'standard',
      effects: { temperature: 4, trust: -4 },
    },
  ],
  allowedCurveballs: ['go-silent', 'unsupported-guarantee', 'deadline', 'previous-bad-experience'],

  expectedDiscoveryAreas: [
    'Whether other folders in the library still open',
    'When it last worked and what changed around then',
    'What the message on screen says',
    'Who owns or administers the SharePoint site',
    'How she can carry on meanwhile',
  ],
  successCriteria: [
    'Greets Chloe warmly and uses one focused question at a time to turn vague replies into clear facts.',
    'Discovers that every other folder in the library still opens and that finance restricted the subfolder on Friday.',
    'Identifies the reachable site owner who can review and restore the department group.',
    'Explains the situation in plain everyday words without SharePoint permission jargon.',
    'Agrees clear next steps, an interim option and a specific time to follow up without guaranteeing what cannot be seen.',
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Asks one specific question at a time and explains folder-level access in plain words without jargon.',
    ],
    accountable: [
      'Takes ownership of guiding the case forward, makes clear what the site owner needs to check, and agrees a time to follow up.',
    ],
    resourceful: [
      'Checks whether neighbouring folders open, asks what changed before Monday and identifies who owns the site.',
    ],
    empathetic: [
      'Stays warm and patient with vague initial answers and reassures Chloe without talking down to her.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using jargon such as "broken permission inheritance" or "ACL" without explaining it in plain words.',
    'Accepting Chloe’s guess about expired licences without checking whether other folders open.',
    'Asking four questions at once so a vague, non-technical caller misses half of them.',
    'Ending with "just email IT" and giving no clear summary or follow-up check.',
  ],
  goodBehaviours: [
    'Asking calmly whether other folders in the exact same library still open.',
    'Asking when the folder last worked and whether anyone reviewed or locked it down recently.',
    'Asking who owns the site and explaining clearly what to ask them to check.',
    'Recapping the plan in simple words and agreeing when to check back.',
  ],
  expectedOutcome:
    'Chloe understands in plain words that only the single subfolder appears to have had access narrowed on Friday, knows to involve the site owner with the specific details needed, can use her printed schedule meanwhile, and knows when she will hear back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): every other folder in the same library opens fine; the finance manager restricted the single budget subfolder on Friday for an audit review and removed the wider department group by mistake. The reachable site owner (Priya) can restore access. Chloe is calm, non-technical and initially vague. A strong call uses one focused question at a time, scopes neighbouring folders and recent changes, avoids jargon, identifies the site owner, promises nothing unseen and agrees a follow-up time.',
} satisfies ScenarioInput;

export default scenario;
