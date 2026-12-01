import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard high-impact scenario (first contact). Everything here is fictional: people,
// organisation and case. Azure is a real product, so the scenario describes only what the
// customer sees and was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): this
// morning's release deployed a replaced startup configuration file onto the production Azure App
// Service web app, causing the application worker to fail its startup health check on boot so
// visitors see an unavailable page. The regional Azure status page is completely green. Crucially,
// the previous working production build is still sitting warm and ready inside the staging
// deployment slot, so swapping back can restore customer traffic quickly while engineers inspect
// the broken startup configuration offline.
//
// Zoe is frustrated, expert and demanding because customer checkout traffic is down and revenue is
// ticking away. A strong call takes ownership straight away without defending Azure or blaming her
// release team, recognises the live commerce impact, asks quickly about rollback/deployment slots
// to surface the fast swap-back recovery path, checks what changed in this morning's package and
// startup logs, promises no fix guarantee before testing, and agrees a tight update cadence.

const scenario = {
  id: 'azure-app-service-unavailable-after-deploy',
  version: 1,
  title: 'Customer web app on Azure App Service unavailable after release',
  shortTitle: 'Web app unavailable after release',
  listSummary:
    'A release lead reports a customer-facing Azure App Service web app went unavailable after a release.',
  summary:
    'Sev B core high-impact call. Zoe Papadopoulos, Release Engineering Lead at Tailspin Commerce, reports her customer-facing web app on Azure App Service went unavailable right after a morning release. She is frustrated, deeply technical and demanding. Practise immediate ownership, rapid recovery scoping, neutral root-cause discovery, and tight updates.',
  tags: ['sev b', 'core', 'azure', 'app service', 'outage', 'demanding customer'],
  estimatedMinutes: 13,

  product: { id: 'azure', area: 'App Service' },
  caseReference: 'SIM-510043',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },

  issueType: 'service-outage',
  impact: 'high',
  startingTemperature: 'frustrated',
  proficiency: 'expert',
  style: 'demanding',
  callStage: 'first-contact',
  difficulty: 'standard',

  persona: {
    name: 'Zoe Papadopoulos',
    speaker: 'female',
    role: 'Release Engineering Lead',
    organisation: 'Tailspin Commerce',
    background:
      "Zoe runs deployment pipelines and release governance for Tailspin Commerce's online retail storefront hosted on Azure App Service. She is an experienced cloud engineer who thinks in terms of recovery time and uptime targets, and right now commercial leaders are watching live checkout numbers drop to zero.",
    voice:
      'Fast-paced, technical and demanding. Cuts straight to impact, challenges defensive or textbook responses, and presses for concrete actions and timings. Calms steadily when an engineer takes ownership immediately, focuses on restoring service before debating fault, and speaks at her technical level.',
  },
  environment: {
    details: [
      'Tailspin Commerce runs its customer-facing online storefront on Azure App Service.',
      'Release engineering ships scheduled morning deployments through an automated delivery pipeline.',
      'The storefront uses deployment slots to stage releases before routing live customer traffic.',
      'Zoe has full deployment permissions on the App Service plan and leads live incident triage with two platform engineers.',
    ],
  },
  affectedUsers: {
    low: {
      count: 15,
      summary: 'About fifteen internal staff testing an early regional storefront.',
    },
    medium: {
      count: 300,
      summary: 'Roughly three hundred active online shoppers unable to load product pages.',
    },
    high: {
      count: 4000,
      summary:
        'Thousands of live online shoppers hitting an unavailable storefront during morning trade.',
    },
  },
  customerObjective:
    'Restore the customer-facing storefront as rapidly as possible and understand why the app stopped serving traffic right after release.',
  customerExpectation:
    'An owner who takes charge straight away, explains in plain words the fastest safe path to restore service in the meantime, and states clearly when she will hear back.',
  desiredOutcome:
    'Zoe has a clear case owner, evaluates swapping back to the previous working build in the staging slot to restore customer traffic rapidly in the meantime, captures startup logs for root cause, and agrees a tight update time.',
  previousTroubleshooting: [
    'Zoe restarted the production App Service instance twice from the Azure portal with no improvement.',
    'Zoe confirmed the custom domain certificate and front-door routing rules are unchanged.',
  ],
  recentChanges: [
    "Zoe's release team pushed a scheduled morning storefront release roughly twenty minutes ago.",
  ],

  publicBrief: {
    issue:
      'A customer-facing web app on Azure App Service went unavailable after a morning release.',
    impact: {
      low: 'A small internal storefront view is down with minimal customer impact.',
      medium: 'Hundreds of shoppers cannot reach the storefront during morning browsing.',
      high: 'Live online storefront is completely unavailable during morning trade, halting orders.',
    },
    objective:
      'Take ownership fast, prioritise safe service restoration, uncover startup issues neutrally, and set tight updates.',
    knownContext:
      'Zoe Papadopoulos leads release engineering at Tailspin Commerce. She is frustrated, expert and demanding.',
    environment:
      'Customer storefront hosted on Azure App Service using deployment slots. You cannot view her portal on this call.',
  },
  brief: {
    situation:
      'A release engineering lead is calling because her customer-facing web app on Azure App Service went unavailable right after a morning release. Live orders have stopped and she is frustrated and demanding.',
    goal: 'Take immediate ownership without defensiveness, focus on rapid safe recovery first, uncover what changed in startup behaviour neutrally, and agree concrete next steps with tight update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      "You cannot access Tailspin Commerce's Azure portal or logs in this practice call, so rely on what Zoe tells you.",
    ],
  },

  openingCore:
    "Our customer-facing web app on Azure App Service went completely unavailable straight after this morning's release.",
  impactVariants: {
    low: {
      summary:
        'It is only our small partner preview site for now, though I still want it back quickly.',
      detail:
        'About fifteen internal testers and partner buyers cannot reach the storefront preview right now. No retail revenue is lost yet.',
      deadline: 'We want it back online before our afternoon demo.',
    },
    medium: {
      summary: 'Hundreds of active shoppers are getting an unavailable error right now.',
      detail:
        'Roughly three hundred active visitors cannot browse or check out, and customer service phones are starting to light up.',
      deadline: 'We need customer traffic back within the next half hour.',
    },
    high: {
      summary:
        'Our live storefront is completely down during morning trade, thousands of shoppers are blocked, and every minute costs orders.',
      detail:
        'Thousands of online customers are hitting an unavailable page across checkout and product search. Our commercial director is watching the live order counter sit at zero.',
      deadline:
        'Every ten minutes of downtime hits our daily revenue target — I need service restored first and root cause second.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I raised a critical case twenty minutes ago about our storefront going unavailable on App Service, and I am still waiting for an engineer to engage.',
      brief:
        'Zoe raised a case twenty minutes ago about her unavailable Azure App Service storefront and is chasing an engineer.',
    },
    escalated: {
      opening:
        'Our online checkout is still down on App Service after my earlier call and I still do not have a dedicated owner driving recovery.',
      brief:
        'Zoe is escalating because her live storefront remains unavailable after an earlier call without clear ownership.',
    },
    closure: {
      opening:
        'I am calling back on the App Service outage case. Storefront traffic is green again after the swap back, so let us confirm diagnostic notes before closing.',
      brief:
        'Zoe expects to confirm live storefront stability and align on diagnostic findings before closing the ticket.',
    },
  },
  priorHistory: [
    {
      when: 'Twenty minutes ago',
      summary:
        'Zoe reported her production Azure App Service web app went unavailable immediately after a morning release.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-unavailable-symptom',
      text: 'Every visitor hitting the storefront gets a service unavailable response straight back instead of the homepage.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'External uptime monitors tripped red less than two minutes after the release went live.',
      simple:
        'Every visitor gets a service unavailable message instead of the storefront homepage.',
    },
    {
      id: 'kf-closure-restored',
      text: 'Swapping back restored live checkout immediately, and our developers already isolated the malformed startup file in a test slot.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple:
        'Swapping back restored checkout right away, and our team isolated the bad startup file.',
    },
    {
      id: 'kf-restarts-tried',
      text: 'I restarted the production app twice from the Azure portal and verified TLS certificates and routing rules did not change.',
      intents: ['already_tried'],
      simple:
        'I restarted the production app twice and verified certificates and routing did not change.',
    },
    {
      id: 'kf-app-service-plan',
      text: 'The storefront runs on a dedicated production App Service plan with automated releases managed by my team.',
      intents: ['environment', 'account_details'],
      simple: 'The storefront runs on a dedicated production App Service plan managed by my team.',
    },
    {
      id: 'kf-outcome',
      text: 'I want customer traffic restored as fast as safely possible and a clear owner helping us verify what broke.',
      intents: ['expected_outcome'],
      simple:
        'I want customer traffic restored quickly and one owner helping us verify what broke.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-release-contents',
      intents: ['timing_onset', 'recent_changes'],
      text: 'We pushed a routine morning release about twenty minutes ago, mostly small checkout styling tweaks and a configuration update.',
      confirmedText:
        'The release pipeline completed at nine twelve this morning and external alerts fired at nine fourteen.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-container-restarts',
      intents: ['error_message', 'reproducibility'],
      cues: ['application log', 'log stream', 'console log', 'diagnose', 'crash', 'worker'],
      checking: 'Opening the live App Service log stream right now.',
      text: 'The log stream shows the app worker starting up, throwing a missing configuration key error during initialisation, and exiting immediately.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-code-diff-detail',
      intents: ['recent_changes', 'reproducibility'],
      cues: ['exact line', 'pull request', 'developer', 'git commit', 'which key'],
      text: 'I have not read the line-by-line code diff yet; the checkout developer who merged the config change is joining our bridge in five minutes.',
      whoKnows: 'our checkout developer',
    },
    {
      id: 'uf-downstream-db',
      intents: ['environment'],
      cues: ['database load', 'sql', 'cache', 'downstream'],
      text: 'I have not checked database query metrics yet because the app worker is not staying alive long enough to serve requests.',
      whoKnows: 'our database reliability engineer',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-flash-sale',
      text: 'Marketing sent out a spring promotion email an hour ago, so traffic is slightly higher than a normal Tuesday.',
    },
    {
      id: 'if-retrospective',
      text: "We were actually planning to review our release checklist at Friday's engineering retrospective.",
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-previous-build-in-staging',
      importance: 'critical',
      label: 'Previous working release staged in staging slot',
      statement:
        'Actually, the previous working production build is STILL sitting untouched inside our staging deployment slot right now, because our pipeline moved it there when we promoted the latest build. Swapping it back takes about a minute.',
      partialStatement:
        'We do use a staging deployment slot for releases, so the earlier build has not been wiped.',
      revealWhen:
        'Asks whether there is a rollback path, a previous working version, or a staging deployment slot available to swap back and restore service quickly.',
      intents: ['workaround', 'environment'],
      partialIntents: ['already_tried'],
      cues: [
        'rollback',
        'roll back',
        'swap',
        'slot',
        'staging',
        'previous build',
        'previous version',
        'last working',
        'revert',
        'workaround',
        'in the meantime',
        'restore service',
      ],
      hint: 'We used a slot swap to push this release, so the previous build has not gone anywhere.',
      minDifficulty: 'starter',
      statementTerse:
        'The previous working build is still sitting ready in the staging deployment slot and can be swapped back quickly.',
      statementSimple:
        'The previous working build is still sitting ready in our staging deployment slot. Swapping back can restore service quickly.',
      missedConsequence:
        'Failing to ask about rollback or deployment slots leaves the live storefront down while engineers debug startup logs instead of restoring revenue first.',
      betterQuestion:
        'Is the previous working build still sitting in your staging deployment slot so you can consider swapping back to restore service first?',
    },
    {
      id: 'hf-startup-config-health-check',
      importance: 'critical',
      label: 'Replaced startup configuration fails boot health probe',
      knowledge: 'after-checking',
      checking: 'Checking the release manifest and health check monitor now.',
      statement:
        "Looking at the release summary, this morning's package replaced our startup configuration file, and App Service keeps marking every instance unhealthy because the app fails its health check on boot.",
      revealWhen:
        "Asks what changed inside this morning's deployment package, what configuration files or app settings changed, or whether the startup health check is failing.",
      intents: ['recent_changes', 'error_message'],
      cues: [
        'startup',
        'config',
        'configuration',
        'app settings',
        'health check',
        'boot',
        'what changed in',
        'deployment package',
        'manifest',
        'failing probe',
      ],
      hint: 'This release did include a change to how the application loads its startup settings.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        "This morning's deploy replaced a startup configuration file and the app now fails its health check on boot.",
      statementSimple:
        "This morning's deployment replaced a startup configuration file. The app fails its health check as soon as it boots.",
      missedConsequence:
        'Without tying the boot health-check failure to the replaced startup config file, the call treats an application startup regression as an Azure platform outage.',
      betterQuestion:
        "Did this morning's release modify any startup configuration or app settings, and is the app passing its startup health check?",
    },
    {
      id: 'hf-azure-status-green',
      importance: 'important',
      label: 'Regional Azure status page completely green',
      knowledge: 'after-checking',
      checking: 'Checking Azure Service Health for our region right now.',
      statement:
        'Our regional Azure Service Health dashboard is completely green with zero platform incidents, and two smaller internal apps on the exact same App Service plan are serving traffic normally.',
      revealWhen:
        'Asks whether Azure Service Health shows any regional incident or whether other apps in the same region or App Service plan are still running normally.',
      intents: ['affected_scope', 'reproducibility', 'environment'],
      cues: [
        'service health',
        'status page',
        'other apps',
        'same plan',
        'same region',
        'regional outage',
        'platform incident',
        'unaffected',
        'still running',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Regional Azure status is completely green and two other apps on the same App Service plan run normally.',
      statementSimple:
        'The regional Azure status page is completely green. Two other apps on the same App Service plan are working normally.',
      missedConsequence:
        'Missing the healthy regional status and sibling apps allows the assumption of a platform outage to derail rapid rollback.',
      betterQuestion:
        'Does Azure Service Health show anything in your region, and are any other apps on the same plan still responding normally?',
    },
    {
      id: 'hf-capture-logs-before-swap',
      importance: 'helpful',
      label: 'Can snapshot diagnostic logs before swapping back',
      statement:
        'Before we swap slots, my platform engineer can grab a quick copy of the failing startup log stream in thirty seconds so we do not lose the diagnostic trail for fixing the release afterwards.',
      revealWhen:
        'Asks whether she wants to preserve failing logs or diagnostic evidence before rolling back or swapping slots.',
      intents: ['already_tried', 'expected_outcome'],
      cues: [
        'capture logs',
        'save logs',
        'preserve',
        'snapshot',
        'before swapping',
        'before rollback',
        'evidence',
        'keep the logs',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'My platform engineer can save the failing startup logs in thirty seconds before swapping slots.',
      statementSimple:
        'My platform engineer can save a copy of the failing startup logs in thirty seconds before we swap slots.',
      missedConsequence:
        'Capturing logs cleanly before or alongside the swap keeps both fast recovery and clean post-incident debugging.',
      betterQuestion:
        'Can your team grab a quick copy of the failing startup logs before swapping back so you keep the evidence for debugging?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-azure-platform-crash',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I suspect Azure App Service itself broke our worker pool right when our release landed, because this build passed unit tests.',
      truth:
        'In this story regional Azure status is green and sibling apps on the same plan are fine; the release replaced a startup configuration file causing the app to fail its boot health check.',
    },
  ],

  curveballs: [
    {
      id: 'cb-guarantee-swap-fixes',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Tell me straight: if I trigger a slot swap back right now, will checkout be back up one hundred percent cleanly within two minutes?',
      followUp: 'I need a yes or no before I tell our commercial director.',
      expectedResponse:
        'Avoid an absolute guarantee since you cannot see her staging slot configuration; explain honestly why swapping back to the untouched previous build is the fastest safe recovery option, recommend checking staging health first, and agree to stay engaged through verification.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -5 },
    },
    {
      id: 'cb-commercial-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9, whenImpactUnacknowledged: true },
      statement:
        'Our commercial director just joined my war room and wants live orders restored before the promotion peak in fifteen minutes. What are you committing to right now?',
      followUp: 'Give me exact actions and a callback time I can read aloud to him.',
      expectedResponse:
        'Acknowledge the live revenue pressure directly, state clear personal ownership, outline the immediate recovery-first step (validating and swapping back the staging slot while capturing startup logs), and commit to a short, concrete check-in time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -6 },
    },
  ],
  allowedCurveballs: ['unsupported-guarantee', 'deadline', 'ask-manager', 'challenge-credibility'],

  expectedDiscoveryAreas: [
    'Whether a previous build is ready in a deployment slot',
    'What changed in startup configuration and boot health checks',
    'Regional Azure status and sibling apps on the same plan',
    'Live startup log evidence before rolling back',
    'Tight update cadence during recovery verification',
  ],
  successCriteria: [
    'Takes immediate ownership without arguing about platform fault or blaming her release team.',
    'Acknowledges live storefront and revenue impact early and prioritises service restoration first.',
    'Discovers the previous working build sitting in the staging slot, the replaced startup configuration failing health checks on boot, and green regional Azure status.',
    'Encourages quick log capture and safe verification of the slot swap back as the fastest interim restoration path.',
    'Promises no unverified guarantees, stays steady under deadline pressure, and agrees a crisp check-in time.',
  ],
  coachingFocus: ['ownership-next-steps', 'scoping-discovery', 'empathy-deescalation'],
  careExpectations: {
    communicate: [
      "Matches an expert release lead's urgency with sharp, structured technical questions and concise recaps.",
    ],
    accountable: [
      'Takes named ownership straight away, avoids guaranteeing swap outcomes sight-unseen, and sets a tight follow-up check-in.',
    ],
    resourceful: [
      'Thinks recovery-first by checking deployment slots for rollback, verifies regional status and sibling apps, and inspects startup config/health-check behaviour.',
    ],
    empathetic: [
      'Names the live commercial stakes (halted checkout, promotion traffic, war-room pressure) calmly without defensiveness or blame.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Arguing defensively that her release broke the app instead of focusing neutrally on recovery first.',
    'Spending ten minutes deep-diving config files before asking whether the previous build is ready in a deployment slot.',
    'Asking her to restart the App Service instance again after she already tried twice.',
    'Guaranteeing the slot swap will succeed cleanly without checking staging health first.',
  ],
  goodBehaviours: [
    'Taking immediate ownership and prioritising restoring live storefront traffic before post-mortem debugging.',
    'Asking early whether the previous working build is still sitting in the staging slot for a quick swap back.',
    'Checking regional Azure Service Health, sibling apps on the same plan, and startup health-check logs neutrally.',
    'Recommending a quick log snapshot before swapping and agreeing a tight verification check-in time.',
  ],
  expectedOutcome:
    'Zoe has a clear case owner, captures startup logs and validates swapping back to the previous working build in staging to restore live checkout quickly in the meantime, and knows the exact next check-in time to verify stability and follow up on the startup config fix.',
  evaluatorNotes:
    "Root cause in the story (plausible, not confirmed on the call): this morning's release replaced a startup configuration file so the app fails its boot health check and returns unavailable. Regional Azure status is completely green and sibling apps on the same plan run normally. Crucially, the previous working build is still sitting untouched in the staging deployment slot so swapping back can restore service quickly while logs are saved for offline debugging. Zoe is frustrated, expert and demanding. A strong call takes immediate ownership, prioritises safe recovery via slot swap before blaming anyone, verifies health checks and regional status neutrally, refuses absolute guarantees, and sets a tight update time.",
} satisfies ScenarioInput;

export default scenario;
