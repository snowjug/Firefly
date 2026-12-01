import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Microsoft Intune is a real product, so the scenario describes only what the customer sees and was
// told, never how Intune app assignment or check-in internals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): laptops
// at headquarters received the parcel-scanning app yesterday. The regional depot laptops sit in a
// separate regional device group that was not included in the required assignment, and about half
// of those depot laptops have not checked in since Monday because drivers keep them offline or
// switched off in storage. The central device administrator at headquarters manages app assignments
// and device groups; Benito only supports laptops on site at the depot.
//
// Benito is calm, cooperative and vague at first. A strong call asks clear, focused questions one
// at a time to turn vague statements into concrete facts: whether other locations got the app, how
// depot laptops are grouped, when they last checked in, and who owns central assignments, then
// agrees practical next steps and a callback time.

const scenario = {
  id: 'intune-required-app-not-installing',
  version: 1,
  title: 'Required scanning app not installing on depot laptops',
  shortTitle: 'Required app not installing',
  listSummary:
    'A regional IT technician reports a required parcel-scanning app has not appeared on depot laptops.',
  summary:
    'Benito Delgado is a regional IT technician at Consolidated Messenger calling on a Sev C case. A required parcel-scanning app assigned to managed Windows laptops has not appeared for a regional depot. He is calm yet vague at first. Practise narrowing vague details, structured scoping and clear next steps.',
  tags: ['intune', 'app deployment', 'vague customer', 'sev c', 'foundation', 'scoping'],
  estimatedMinutes: 10,

  product: { id: 'intune', area: 'App deployment' },
  caseReference: 'SIM-510029',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'setup-deployment',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'intermediate',
  style: 'vague',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Benito Delgado',
    speaker: 'male',
    role: 'Regional IT Technician',
    organisation: 'Consolidated Messenger',
    background:
      'Benito provides hands-on IT support at a regional parcel depot for Consolidated Messenger. He handles laptop swaps, printers and scanner pairing day to day, while central IT at headquarters manages cloud policies and software assignments. He is friendly and relaxed, though he tends to describe things loosely unless guided.',
    voice:
      'Easy-going, polite and vague at first. Answers broad questions with rough impressions like "none of them seem to have it" or "sometime this week". Becomes crisp and helpful once the engineer asks specific, single-topic questions.',
  },
  environment: {
    details: [
      'Consolidated Messenger manages its Windows laptops centrally using Microsoft Intune.',
      'Benito supports laptops at one regional parcel depot where dispatch clerks and supervisors use scanning software.',
      'Central IT manages software packaging and rollout schedules across depots.',
      'Depot laptops move between dispatch desks, charging lockers and delivery bays.',
    ],
  },
  affectedUsers: {
    low: { count: 4, summary: 'Four depot dispatch clerks using the new parcel-scanning laptops.' },
    medium: {
      count: 16,
      summary: 'Sixteen staff across the regional depot preparing for the new scanning rollout.',
    },
    high: {
      count: 60,
      summary: 'Sixty staff across three regional depots ahead of the peak parcel cutoff.',
    },
  },
  customerObjective:
    'Get the required parcel-scanning app onto the regional depot laptops and understand in plain words what is holding it up.',
  customerExpectation:
    'Someone patient who asks clear questions, explains in plain words what to check, takes charge of the case, and says when he will hear back.',
  desiredOutcome:
    'Benito understands in plain words what needs checking with central IT, knows what he can do at the depot in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Benito restarted two depot laptops and checked the Start menu for the app.',
    'Benito connected one laptop to depot Wi-Fi for twenty minutes, and the app still did not appear.',
  ],
  recentChanges: [
    'Benito was told earlier this week that the new parcel-scanning app had been pushed out for laptops.',
  ],

  publicBrief: {
    issue:
      'A required parcel-scanning app assigned to managed Windows laptops has not appeared for a regional depot.',
    impact: {
      low: 'Four depot staff still use the older scanner tool, so deliveries are not stalled yet.',
      medium: 'Sixteen depot staff cannot begin training on the new parcel-scanning workflow.',
      high: 'Sixty regional depot staff are blocked from switching over ahead of peak parcel volume.',
    },
    objective:
      'Turn vague reports into concrete facts with focused questions, scope the rollout, and agree next steps.',
    knownContext:
      'Benito Delgado is a regional IT technician at Consolidated Messenger. He is calm and cooperative, though vague unless asked specific questions.',
    environment:
      'Managed Windows laptops enrolled in Microsoft Intune across company depots. You cannot view the Intune portal in this call.',
  },
  brief: {
    situation:
      'A regional IT technician is calling for the first time because a required parcel-scanning app assigned to managed Windows laptops has not appeared for his regional depot team. He is calm, polite and somewhat vague at first.',
    goal: 'Use focused, single-topic questions to pinpoint which laptops are affected, whether other sites received the app, and what needs checking next, then agree clear next steps and a callback time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask focused questions to narrow down vague answers; he will not volunteer every detail.',
      'You cannot inspect his laptops or the management console in this call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'A required parcel-scanning app that was supposed to go onto our managed Windows laptops has not turned up at my depot.',
  impactVariants: {
    low: {
      summary:
        'Only four dispatch clerks need it right now, and our older scanner tool still works.',
      detail:
        'Four dispatch clerks are meant to switch over this week, yet they can still scan parcels on the older tool for a few days.',
      deadline: 'We would like the new app ready before next Monday.',
    },
    medium: {
      summary: 'Sixteen people at my depot are waiting to start training on the new scanning app.',
      detail:
        'Sixteen supervisors and clerks at this depot are scheduled for training sessions and cannot start until the app shows up.',
      deadline: 'Training sessions start Thursday morning.',
    },
    high: {
      summary:
        'Sixty staff across three regional depots are waiting ahead of our peak parcel cutoff.',
      detail:
        'Three regional depots are scheduled to cut over before peak parcel volume hits, and none of our regional laptops have the app yet.',
      deadline: 'Operations expects the regional depots ready by tomorrow afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I called earlier about the parcel-scanning app still missing from our regional laptops. I have not heard back yet and the team is asking.',
      brief:
        'Benito called earlier about the missing parcel-scanning app and has received no update yet.',
    },
    escalated: {
      opening:
        'This is my second call about the parcel-scanning app not turning up on depot laptops, and I still do not have a clear answer.',
      brief:
        'Benito is calling again because the app is still missing and earlier contact left no clear next step.',
    },
    closure: {
      opening:
        'I am calling back about the parcel-scanning app case. It is showing up on our depot laptops now, so I wanted to check before closure.',
      brief:
        'The app is now appearing on the depot laptops. Benito wants to confirm what happened before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Benito called to report that a required parcel-scanning app had not appeared on regional depot laptops. A case was logged without follow-up.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-app-missing',
      text: 'The new parcel-scanning app is simply not showing up on the Windows laptops at our regional depot. There is no error pop-up on the screens.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'I looked on several screens and it is just not installed anywhere.',
      simple:
        'The parcel-scanning app is not installed on our depot laptops and there is no error message.',
    },
    {
      id: 'kf-restarted-two',
      text: 'I restarted two of the depot laptops and left one sitting on Wi-Fi for twenty minutes, and nothing showed up.',
      intents: ['already_tried'],
      simple: 'I restarted two laptops and left one on Wi-Fi, and the app did not appear.',
    },
    {
      id: 'kf-managed-windows',
      text: 'They are all company-managed Windows laptops enrolled in Intune, used by our depot team.',
      intents: ['environment'],
      simple: 'They are company Windows laptops managed with Intune.',
    },
    {
      id: 'kf-outcome',
      text: 'I want to understand why the app is not turning up here and what steps get it onto our depot laptops.',
      intents: ['expected_outcome'],
      simple: 'I want to know why the app is missing and how to get it installed.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-pushed',
      intents: ['timing_onset'],
      cues: ['when', 'how long', 'assigned', 'pushed', 'started', 'date'],
      text: 'Central IT said they pushed the app out sometime earlier this week, a day or two back.',
      confirmedText:
        'I checked the email from central IT — they enabled the required assignment on Tuesday morning.',
    },
    {
      id: 'vf-how-many-checked',
      intents: ['affected_scope', 'already_tried'],
      cues: ['how many', 'which laptops', 'checked', 'tested', 'all of them'],
      text: 'I checked a handful of laptops around the dispatch desk and none of them had it.',
      confirmedText:
        'I physically opened four laptops at the dispatch desk; none of the four had the app.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-installer-rules',
      intents: ['environment', 'error_message'],
      cues: ['detection rule', 'installer', 'install command', 'exit code', 'win32', 'msi'],
      text: 'I have no idea how the app package or detection rules were built. Central IT builds all the packages.',
      whoKnows: 'our central Intune administrator at headquarters',
    },
    {
      id: 'uf-compliance-status',
      intents: ['environment', 'account_details'],
      cues: ['compliance', 'conditional access', 'licence', 'license', 'policy report'],
      text: 'I cannot see the full console reports from my depot login. Headquarters holds full admin access.',
      whoKnows: 'the central device administrator',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-loading-bay',
      text: 'They repainted the parcel loading bays last weekend, so half our pallets are stacked near my workbench.',
    },
    {
      id: 'if-scanner-batteries',
      text: 'We also ordered spare hand-scanner cradles last month that are still sitting in customs.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-separate-device-group',
      importance: 'critical',
      label: 'Regional depot laptops sit in an unincluded group',
      knowledge: 'after-checking',
      checking: 'Hang on, let me glance at the read-only group note headquarters sent me.',
      statement:
        'Looking at the rollout note, our regional depot laptops sit in a separate regional device group, and only the headquarters group is listed under the required assignment.',
      partialStatement:
        'Our regional laptops are grouped separately from headquarters in the directory, come to think of it.',
      revealWhen:
        'Asks how the depot laptops are grouped, which device group the app is assigned to, or whether regional laptops are included in the assignment.',
      intents: ['environment', 'account_details', 'reproducibility'],
      partialIntents: ['affected_scope'],
      cues: [
        'group',
        'device group',
        'assigned to',
        'assignment',
        'targeted',
        'included',
        'scope',
        'membership',
        'regional',
        'headquarters',
      ],
      hint: 'My site tracks its computers on a separate list from head office.',
      minDifficulty: 'starter',
      statementTerse:
        'Regional depot laptops are in a separate device group that was left off the app assignment.',
      statementSimple:
        'Our regional depot laptops are in a separate device group, and that group was not added to the app assignment.',
      missedConsequence:
        'Without discovering the missing device group assignment, the engineer wastes time troubleshooting laptop sync or reinstalling packages.',
      betterQuestion:
        'Which device group is the app assigned to, and are your regional depot laptops in that same group?',
    },
    {
      id: 'hf-hq-laptops-received',
      importance: 'important',
      label: 'Headquarters laptops received the app yesterday',
      statement:
        'Laptops back at headquarters all received the new software yesterday with no trouble at all.',
      byImpact: {
        medium: {
          statement:
            'Laptops at headquarters received the new software yesterday with no trouble, while none of our sixteen regional machines got it.',
          statementTerse:
            'Headquarters laptops got the new software yesterday fine; none of our sixteen depot laptops did.',
          statementSimple:
            'Laptops at headquarters got the new software yesterday with no problem, while our sixteen depot laptops did not.',
        },
        high: {
          statement:
            'Laptops at headquarters received the new software yesterday fine, while none of the sixty machines across our three regional depots got it.',
          statementTerse:
            'Headquarters laptops got the new software yesterday fine; none of the sixty regional depot laptops did.',
          statementSimple:
            'Laptops at headquarters got the new software yesterday fine, while the sixty laptops at our three regional depots did not.',
        },
      },
      revealWhen:
        'Asks whether any other site, team, or laptops received the app successfully, or whether the issue is everywhere.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'anyone else',
        'other sites',
        'other depots',
        'headquarters',
        'hq',
        'other laptops',
        'working anywhere',
        'did anyone get',
        'installed anywhere',
        'only your depot',
      ],
      hint: 'I heard another office already has the app running fine.',
      minDifficulty: 'starter',
      statementTerse: 'Headquarters laptops received the new software cleanly yesterday.',
      statementSimple:
        'Laptops at headquarters already got the new software yesterday and it works fine there.',
      missedConsequence:
        'The engineer assumes the app package itself is broken instead of seeing that deployment works cleanly elsewhere.',
      betterQuestion:
        'Have laptops at headquarters or any other depot received the app successfully?',
    },
    {
      id: 'hf-half-devices-unchecked',
      importance: 'important',
      label: 'Half of depot laptops have not synced from Monday',
      statement:
        'Also, about half of our regional depot laptops have not checked in since Monday because they have been sitting powered off in charging lockers or out offline on vans.',
      revealWhen:
        'Asks whether the depot laptops are powered on, connected to the internet, or when they last synced or checked in.',
      intents: ['environment', 'timing_onset'],
      cues: [
        'check in',
        'checked in',
        'last sync',
        'synced',
        'online',
        'offline',
        'powered on',
        'turned on',
        'connected',
        'storage',
        'locker',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Half of the regional depot laptops have not checked in since Monday because they are offline or switched off.',
      statementSimple:
        'Half of our depot laptops have not checked in since Monday because they are turned off in lockers or out offline.',
      missedConsequence:
        'Even after headquarters fixes the group assignment, half the depot fleet will still appear missing the app unless Benito brings them online to sync.',
      betterQuestion:
        'Are the regional depot laptops online, and do you know when they last checked in?',
    },
    {
      id: 'hf-hq-admin-controls-groups',
      importance: 'helpful',
      label: 'Central admin at headquarters manages group assignments',
      statement:
        'Our central device administrator at headquarters is the one who edits app assignments and device groups; I can message him right after this call once I know what to ask for.',
      revealWhen:
        'Asks who manages the app assignments or who has permissions to update the target device groups.',
      intents: ['account_details', 'workaround'],
      cues: [
        'who manages',
        'who assigns',
        'central it',
        'admin',
        'permissions',
        'who can add',
        'headquarters',
        'contact',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Our central device admin at headquarters edits group assignments, and I can contact him straight away.',
      statementSimple:
        'Our central administrator at headquarters manages app assignments, and I can contact him right after this call.',
      missedConsequence:
        'The engineer leaves Benito with steps he does not have permission to execute himself.',
      betterQuestion:
        'Who manages the Intune app assignments and device groups, and can you reach them today?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-broken-package',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I figured the scanning app package itself must be corrupt, since restarting the laptops did nothing.',
      truth:
        'The package installed cleanly at headquarters; the regional depot group was omitted from the assignment and half the depot laptops have been offline since Monday.',
    },
  ],

  curveballs: [
    {
      id: 'cb-still-vague-answer',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Hmm... I am not totally sure where to start with all that.',
      followUp: 'Could you narrow that down to one thing I should check first?',
      expectedResponse:
        'Pause, simplify to one clear step at a time, and confirm Benito has what he needs before adding anything else.',
      minDifficulty: 'standard',
      effects: { patience: -2 },
    },
    {
      id: 'cb-depot-supervisor-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'My depot supervisor just poked his head in and asked if the scanners will definitely be ready for Monday morning.',
      followUp: 'Can I tell him they will definitely have it by Monday?',
      expectedResponse:
        'Avoid promising a rollout controlled by headquarters and device check-ins; explain what depends on adding the regional group and getting laptops online, and agree when you will follow up.',
      minDifficulty: 'standard',
      effects: { temperature: 4, patience: -4 },
    },
  ],
  allowedCurveballs: ['go-silent', 'deadline', 'unsupported-guarantee'],

  expectedDiscoveryAreas: [
    'Whether other sites received the app',
    'How depot laptops are grouped in assignments',
    'When depot laptops last checked in online',
    'Who manages central assignments and groups',
    'What Benito can prepare at the depot meanwhile',
  ],
  successCriteria: [
    'Guides a vague caller into specific facts using calm, single-topic questions.',
    'Confirms headquarters laptops received the app yesterday, ruling out a broken package.',
    'Uncovers both the unincluded regional device group and the offline depot laptops.',
    'Explains in plain words what central IT needs to update and what Benito can do locally (bringing laptops online).',
    'Agrees clear next steps and a specific time for the next follow-up without promising an instant rollout.',
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Uses clear, single-topic questions to sharpen vague answers and recaps the two-part findings in plain words.',
    ],
    accountable: [
      'Takes ownership of follow-up, stays clear about what central IT must change, and agrees when Benito will hear back.',
    ],
    resourceful: [
      'Checks whether other sites succeeded, probes assignment grouping and device check-in state, and gives Benito a practical depot action in the meantime.',
    ],
    empathetic: [
      'Stays patient and collaborative with a vague caller, never sounding irritated when details take a follow-up question.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Accepting vague statements like "none of them have it" without checking other sites or groups.',
    'Assuming the app package is broken before checking whether headquarters got it.',
    'Asking three technical questions in one breath so Benito gives another vague reply.',
    'Forgetting to check whether the regional laptops are actually powered on and checking in.',
    'Ending without telling Benito what to ask headquarters or when he will hear back.',
  ],
  goodBehaviours: [
    'Asking one focused question at a time to narrow down vague details.',
    'Checking whether laptops at headquarters or other locations received the app.',
    'Checking device group membership and whether the regional laptops have checked in recently.',
    'Separating what central IT needs to update from what Benito can prepare locally.',
    'Summarising the plan clearly and setting a firm follow-up time.',
  ],
  expectedOutcome:
    'Benito understands in plain words that the app works at headquarters, that his regional depot group needs adding to the assignment by central IT, and that he can bring offline depot laptops online in the meantime while waiting for the agreed callback.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): headquarters laptops received the parcel-scanning app yesterday, proving the package works. Regional depot laptops are in a separate device group omitted from the assignment, and half of them have not checked in since Monday because they are offline or powered off. Central IT manages assignments. Benito is calm and vague. A strong call uses focused single-topic questions to turn vague reports into clear scope, discovers both the missing group and offline laptops, avoids blaming the package, gives Benito a practical local action (bringing laptops online and contacting central IT), and agrees a callback time.',
} satisfies ScenarioInput;

export default scenario;
