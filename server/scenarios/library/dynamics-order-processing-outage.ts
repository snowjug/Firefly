import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (first contact). Everything here is fictional: people, organisation and case.
// Dynamics 365 is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): an
// external developer deployed a new automated credit-check extension overnight, and it fails
// whenever a new sales order line includes a discount. Dispatch staff can still open and view
// existing orders and customer records cleanly. Her internal CRM administrator confirmed that
// disabling that single extension temporarily restores order saving while the external developer
// (in another time zone and currently unreachable) fixes it, though her administrator wants formal
// approval before toggling anything live. Month-end invoicing closes at five this afternoon.
//
// Catherine is angry, demanding and under heavy month-end pressure. A strong call takes immediate
// ownership without blaming or defending, acknowledges the commercial impact, scopes what still
// works and what changed overnight, surfaces the safe temporary containment option, handles
// guarantees and escalation demands calmly, and agrees concrete next steps and update times.

const scenario = {
  id: 'dynamics-order-processing-outage',
  version: 1,
  title: 'Dispatch staff cannot save new Dynamics 365 sales orders',
  shortTitle: 'Cannot save new sales orders',
  listSummary:
    'A commercial dispatch director reports staff cannot save or confirm new Dynamics 365 sales orders.',
  summary:
    'Catherine Doyle directs commercial dispatch at Fabrikam Industrial and is reporting a Sev A outage. Dispatch staff cannot save or confirm new sales orders in Dynamics 365 during month-end close. She is angry and demanding. Practise immediate executive ownership, calm de-escalation, rapid change scoping, safe containment options and firm update commitments.',
  tags: ['dynamics 365', 'sales orders', 'outage', 'sev-a', 'advanced', 'demanding customer'],
  estimatedMinutes: 14,

  product: { id: 'dynamics-365', area: 'Sales order processing' },
  caseReference: 'SIM-510051',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'dynamics-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'service-outage',
  impact: 'high',
  startingTemperature: 'angry',
  proficiency: 'intermediate',
  style: 'demanding',
  callStage: 'first-contact',
  difficulty: 'challenge',

  persona: {
    name: 'Catherine Doyle',
    speaker: 'female',
    role: 'Commercial Dispatch Director',
    organisation: 'Fabrikam Industrial',
    background:
      'Catherine runs order confirmation and commercial dispatch for an industrial parts supplier. She understands how her business relies on Dynamics 365, relies on an internal administrator and external partners for technical customisations, and is furious because month-end revenue is stalled.',
    voice:
      'Forceful, demanding and urgent. Interrupts vague answers, insists on a named owner and firm timings, and presses for guarantees. Never abusive; steadies noticeably when someone takes charge in plain words and focuses immediately on getting orders moving.',
  },
  environment: {
    details: [
      'Fabrikam Industrial processes and confirms commercial sales orders inside Dynamics 365.',
      'Dispatch clerks confirm approved orders throughout the day to release warehouse picking lists.',
      'An internal CRM administrator manages everyday Dynamics 365 configuration, while external developers build custom extensions.',
      'Month-end close drives peak order volume with heavy commercial discount lines.',
    ],
  },
  affectedUsers: {
    low: { count: 4, summary: 'Four dispatch clerks handling specialist trade quotes.' },
    medium: {
      count: 22,
      summary: 'Twenty-two dispatch clerks confirming regional wholesale orders.',
    },
    high: {
      count: 85,
      summary:
        'Eighty-five dispatch clerks, order processors and warehouse coordinators during month-end close.',
    },
  },
  customerObjective:
    'Get dispatch staff saving and confirming new sales orders again before month-end close, with one named owner driving immediate containment.',
  customerExpectation:
    'A named owner who takes charge straight away, explains in plain words what is safe to try in the meantime, and commits to when she will hear back.',
  desiredOutcome:
    'Catherine has a named owner, understands in plain words what overnight change triggered the failures and how to restore order saving safely in the meantime, and has an agreed update time ahead of month-end close.',
  previousTroubleshooting: [
    'Catherine had three dispatch clerks test from different browsers and laptops, and the save failure repeated every time.',
    'Catherine checked with her internal administrator that Dynamics 365 itself is online and reachable.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'Dispatch staff cannot save or confirm new sales orders in Dynamics 365 during month-end close.',
    impact: {
      low: 'A handful of new trade orders cannot be saved yet, with manageable delay.',
      medium: 'Regional order confirmation is stalled and warehouse picking lists are slowing.',
      high: 'Month-end sales order confirmation is halted across dispatch and revenue is at risk.',
    },
    objective:
      'Take ownership early, de-escalate month-end pressure, scope overnight changes and agree safe containment.',
    knownContext:
      'Catherine Doyle directs commercial dispatch at Fabrikam Industrial. She is angry, demanding and under heavy month-end pressure.',
    environment:
      'Commercial sales orders are saved and confirmed in Dynamics 365 ahead of warehouse dispatch. You cannot see her system.',
  },
  brief: {
    situation:
      'A commercial dispatch director is calling because her staff cannot save or confirm new sales orders in Dynamics 365 during month-end close. She is angry, demanding and expects immediate ownership.',
    goal: 'Take clear ownership in the first minute, acknowledge month-end impact specifically, scope what still works and what changed overnight, explore safe containment without promising fix times, and agree a firm update rhythm.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her Dynamics 365 environment in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'My dispatch staff cannot save or confirm new sales orders in Dynamics 365 right in the middle of month-end close.',
  impactVariants: {
    low: {
      summary:
        'Only four trade clerks are stuck so far, though I am not letting order confirmation stay broken on close day.',
      detail:
        'Four clerks handling specialist quotes cannot save new orders. Volume is light right now, but I want it fixed before the afternoon rush.',
      deadline: 'We need this cleared well before afternoon orders pick up.',
    },
    medium: {
      summary:
        'Regional order confirmation has stalled, and warehouse picking queues are already falling behind.',
      detail:
        'Twenty-two dispatch clerks cannot confirm new sales orders. Picking tickets are not reaching the warehouse floor, and account managers are chasing me.',
      deadline: 'Warehouse dispatch waves lock in early this afternoon.',
    },
    high: {
      summary:
        'Month-end order confirmation is completely halted across commercial dispatch, and tens of thousands in shipments are sitting frozen.',
      detail:
        'Eighty-five dispatch clerks and coordinators are staring at save errors during our busiest close day of the month. Finance and warehouse leads are both demanding answers.',
      deadline:
        'Month-end invoicing closes at five this afternoon, and we cannot miss today dispatch wave.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling back about our Dynamics 365 sales order outage from earlier. Staff still cannot save new orders, and month-end close is slipping away.',
      brief:
        'Catherine logged an earlier case about dispatch staff being unable to save new sales orders. The outage continues and she expects immediate action.',
    },
    escalated: {
      opening:
        'This is my second call about our Dynamics 365 sales order outage during month-end close, and I still have no owner and no working containment plan.',
      brief:
        'Catherine escalated after earlier contact failed to assign an owner or restore order saving during month-end close.',
    },
    closure: {
      opening:
        'I am calling to confirm that dispatch clerks are saving and confirming new sales orders smoothly again before we close this case.',
      brief:
        'Catherine expects confirmation that order processing is stable and clarity on follow-up actions before closure.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Catherine reported that dispatch staff could not save or confirm new sales orders in Dynamics 365 during month-end close. No owner or containment step was agreed.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-save-error-banner',
      text: 'Whenever a clerk clicks save or confirm on a new sales order, Dynamics 365 flashes a business process error banner and refuses to commit the order.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'Every clerk gets stopped cold on the save button, so nothing releases to the warehouse.',
      simple:
        'When clerks click save or confirm on a new order, Dynamics 365 shows an error and refuses to save it.',
    },
    {
      id: 'kf-tried-browsers',
      text: 'We already ruled out browsers and laptops across three different desks, and our internal administrator confirmed the service itself is online.',
      intents: ['already_tried'],
      simple:
        'We tested three browsers and laptops already. Our internal admin confirmed Dynamics 365 is online.',
    },
    {
      id: 'kf-worked-yesterday',
      text: 'Orders were saving and confirming without a single hitch all day yesterday right up until close of business.',
      intents: ['timing_onset'],
      simple: 'Orders saved and confirmed fine all day yesterday until close of business.',
    },
    {
      id: 'kf-outcome',
      text: 'I need dispatch saving orders again fast, one named person owning this case, and a clear update time I can give finance.',
      intents: ['expected_outcome'],
      simple:
        'I need dispatch saving orders again fast, one named owner, and a clear update time for finance.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-first-failure-time',
      intents: ['timing_onset'],
      text: 'The first complaints started rolling in as soon as the morning shift sat down.',
      confirmedText: 'The first clerk hit the save failure just after eight this morning.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-plain-order-saves',
      intents: ['reproducibility', 'error_message'],
      cues: [
        'every order',
        'all orders',
        'discount',
        'test order',
        'plain order',
        'without a discount',
        'specific line',
        'what does the message say',
      ],
      checking: 'One second — my supervisor is trying a plain order with no discount.',
      text: 'A plain order with no discount saved cleanly, yet any discounted line hits the error straight away.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-extension-code',
      intents: ['error_message', 'environment'],
      cues: ['source code', 'stack trace', 'debug', 'code logic', 'script error', 'plugin trace'],
      text: 'I cannot read developer code or trace logs myself. Our external developer wrote that logic.',
      whoKnows: 'our external developer',
    },
    {
      id: 'uf-contract-sla',
      intents: ['account_details'],
      cues: ['vendor contract', 'developer sla', 'penalty', 'support agreement'],
      text: 'I do not know the fine print of the vendor support agreement. Legal handles that.',
      whoKnows: 'our procurement and legal team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-warehouse-audit',
      text: 'We also have external stock auditors arriving next week, which is the last thing my supervisors need.',
    },
    {
      id: 'if-courier-strikes',
      text: 'Regional couriers were already tight on capacity this week even before our order screen stopped saving.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-overnight-credit-extension',
      importance: 'critical',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      label: 'Overnight credit-validation extension fails on discounts',
      statement:
        'An external developer deployed a new automated credit-check extension overnight, and it blows up whenever a sales order line carries a commercial discount.',
      partialStatement:
        'Our external partner pushed a small customisation overnight, though they swore it was low risk.',
      revealWhen:
        'Asks whether any customisations, extensions, updates or deployments were pushed overnight or before the failures began.',
      intents: ['recent_changes'],
      partialIntents: ['timing_onset'],
      cues: [
        'change',
        'overnight',
        'extension',
        'plugin',
        'add-on',
        'customisation',
        'customization',
        'deployed',
        'developer',
        'credit check',
        'update',
        'discount',
      ],
      hint: 'Now that I think about it, our external partner did deploy a small update overnight.',
      statementTerse:
        'An external developer deployed a credit-check extension overnight that fails whenever an order line has a discount.',
      statementSimple:
        'An external developer added a new automated credit-check extension overnight. It fails whenever an order line has a discount.',
      missedConsequence:
        'Without discovering the overnight extension, the engineer chases a platform outage instead of isolating the customisation breaking discounted orders.',
      betterQuestion:
        'Was any new extension, customisation or deployment pushed into Dynamics 365 overnight before the morning shift started?',
    },
    {
      id: 'hf-existing-records-readable',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Existing orders and customer records remain readable',
      statement:
        'Staff can still open and view existing sales orders and customer accounts without any errors; it is strictly saving or confirming new discounted orders that fails.',
      revealWhen:
        'Asks what still works inside Dynamics 365, or whether existing orders and customer records can still be opened.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'existing orders',
        'customer records',
        'view',
        'read',
        'still working',
        'what works',
        'everything down',
        'only new',
        'open records',
      ],
      statementTerse:
        'Existing orders and customer records open fine. Only saving new discounted orders fails.',
      statementSimple:
        'Staff can still view existing orders and customer records cleanly. Only saving new discounted orders fails.',
      missedConsequence:
        'The call treats the issue as a total Dynamics 365 service outage rather than a targeted save-time validation failure.',
      betterQuestion:
        'Can staff still open and view existing orders and customer records, or is the whole system blocked?',
    },
    {
      id: 'hf-disable-extension-workaround',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Turning off that single extension restores order saving',
      statement:
        'My internal CRM administrator just confirmed that turning off that single credit-check extension temporarily lets new orders save cleanly while the developer fixes the bug.',
      revealWhen:
        'Asks whether there is a way to roll back, disable the overnight change or keep orders saving temporarily while the fault is investigated.',
      intents: ['workaround'],
      cues: [
        'disable',
        'turn off',
        'roll back',
        'rollback',
        'revert',
        'workaround',
        'work around',
        'in the meantime',
        'meanwhile',
        'temporary',
        'stop-gap',
        'keep orders moving',
      ],
      statementTerse:
        'Disabling that single extension temporarily restores order saving while the developer fixes it.',
      statementSimple:
        'My internal administrator confirmed that turning off that single extension temporarily lets new orders save cleanly while the developer fixes it.',
      missedConsequence:
        'Dispatch stays halted through month-end even though a clean, reversible containment option is already available.',
      betterQuestion:
        'Can your administrator temporarily disable or roll back that overnight extension to restore order saving while the developer investigates?',
    },
    {
      id: 'hf-external-dev-unreachable',
      importance: 'important',
      minDifficulty: 'standard',
      availableAfterTurn: 2,
      minTrust: 20,
      label: 'External dev unreachable; internal admin needs sign-off',
      statement:
        'The external developer is in another time zone and has not answered yet, while my internal administrator is right here on site and simply needs written sign-off from me and clear confirmation of impact before toggling anything live.',
      revealWhen:
        'Asks who is available to act right now, whether the developer can be reached, or what is holding up containment.',
      intents: ['account_details'],
      cues: [
        'developer',
        'vendor',
        'who can turn',
        'who can disable',
        'sign-off',
        'approval',
        'reachable',
        'available',
        'internal admin',
        'technical contact',
      ],
      statementTerse:
        'The external developer is unreachable. My internal admin is on site and needs my sign-off to disable it.',
      statementSimple:
        'The external developer is in another time zone and has not replied. My internal admin is on site and just needs clear confirmation and sign-off to turn it off.',
      missedConsequence:
        'The engineer plans around waiting for an unreachable developer instead of empowering Catherine and her on-site administrator to act safely.',
      betterQuestion:
        'Is the external developer reachable right now, or who on your side can act if you approve a temporary rollback?',
    },
    {
      id: 'hf-monthend-lorry-cutoff',
      importance: 'helpful',
      minDifficulty: 'challenge',
      label: 'Invoicing locks at five with afternoon dispatch cut-off',
      statement:
        'Month-end invoicing locks at five this afternoon, and any order not confirmed before four misses today warehouse dispatch wave completely.',
      byImpact: {
        low: {
          statement:
            'Those specialist trade quotes need confirming before five so the branch manager can close out the sheet.',
          statementTerse: 'Those quotes need confirming before five today.',
          statementSimple:
            'Those specialist trade quotes need to be confirmed before five this afternoon.',
        },
        medium: {
          statement:
            'Regional dispatch waves cut off at four this afternoon, and finance locks invoicing at five.',
          statementTerse: 'Regional dispatch cuts off at four and invoicing locks at five.',
          statementSimple:
            'Regional dispatch cuts off at four this afternoon, and invoicing locks at five.',
        },
      },
      revealWhen:
        'Asks what exact cut-off time or business deadline governs month-end dispatch today.',
      intents: ['urgency_deadline', 'business_impact'],
      cues: [
        'deadline',
        'cut-off',
        'cutoff',
        'month-end',
        'five',
        'four',
        'warehouse',
        'dispatch wave',
        'by when',
        'invoicing',
      ],
      statementTerse: 'Warehouse dispatch cuts off at four and month-end invoicing locks at five.',
      statementSimple:
        'Orders not confirmed before four miss today warehouse dispatch wave, and month-end invoicing locks at five.',
      missedConsequence:
        'Update times are set too late to help Catherine make informed containment calls before the four o-clock dispatch cut-off.',
      betterQuestion:
        'What exact cut-off times are you working against for warehouse dispatch and month-end invoicing today?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-dynamics-service-outage',
      statement:
        'Month-end load clearly broke Dynamics 365 itself — your service cannot handle our order volume today.',
      truth:
        'Nothing indicates a Dynamics 365 capacity failure. In this story existing records work cleanly and an overnight custom credit-check extension fails specifically when a new order line includes a discount.',
    },
  ],

  curveballs: [
    {
      id: 'cb-demand-escalation',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 8, whenOwnershipUnclear: true },
      statement:
        'This is month-end close — I do not want a junior ticket handler. Get me your manager or a senior Dynamics engineer right now.',
      followUp: 'Give me a name and tell me who is actually accountable for this outage.',
      expectedResponse:
        'Stay composed and do not deflect. State clearly that you own this case right now, outline your immediate verification step with her administrator, and offer a clear path to involve a senior engineer or duty manager without slowing containment.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-guarantee-safe-toggle',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'If I tell my administrator to disable that extension right now, can you guarantee zero side effects on our accounting ledger?',
      followUp: 'Yes or no — will turning it off break anything else?',
      expectedResponse:
        'Do not make an unverified guarantee about custom partner code. Explain plainly what needs checking first (such as manual credit checks for high-value orders while it is off), confirm you will stay on the case to verify saving works cleanly, and set an exact check-in time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -6 },
    },
    {
      id: 'cb-close-deadline-pressure',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 8, whenImpactUnacknowledged: true },
      statement:
        'Every twenty minutes we talk is another batch of shipments missing month-end. What concrete action are we taking right now?',
      followUp: 'Stop asking broad questions and tell me the immediate next step.',
      expectedResponse:
        'Acknowledge the month-end commercial pressure specifically, name the single immediate check with her internal administrator, and commit to a short, concrete update window.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, patience: -8 },
    },
  ],
  allowedCurveballs: ['ask-manager', 'unsupported-guarantee', 'deadline', 'challenge-credibility'],

  expectedDiscoveryAreas: [
    'What still works compared with what fails when saving',
    'Whether any customisations were deployed overnight',
    'Whether disabling the change restores order saving',
    'Who on site can act and what approval they need',
    'What month-end dispatch and invoicing cut-offs apply today',
  ],
  successCriteria: [
    'Acknowledges month-end dispatch impact specifically and takes clear personal ownership in the first minute.',
    'Does not argue when Catherine blames Dynamics 365 capacity; instead scopes what works and what changed overnight.',
    'Uncovers the overnight automated credit-check extension failing on discounted lines while existing records stay readable.',
    'Identifies that disabling that single extension temporarily restores order saving and clarifies her internal admin sign-off path.',
    'Handles escalation pressure and requests for side-effect guarantees honestly without over-promising.',
    'Agrees concrete next steps, manual credit-check awareness and a specific update time ahead of dispatch cut-off.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses concise, plain business language suited to a demanding director and summarises the containment plan clearly for her administrator.',
    ],
    accountable: [
      'Takes immediate personal ownership without defending Dynamics 365 or blaming her developer, and refuses to guarantee zero side effects on custom code.',
      'Offers a clean route to a senior engineer or duty manager while committing to a tight update time.',
    ],
    resourceful: [
      'Separates full outage from save-time validation failure, uncovers the overnight credit-check extension, and explores safe temporary containment.',
      'Identifies who is on site to act now rather than waiting on an unreachable external developer.',
    ],
    empathetic: [
      'Names the real pressure of month-end close, frozen shipments and finance scrutiny before launching into questions.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Arguing that Dynamics 365 is fine and blaming her external developer before gathering evidence.',
    'Promising zero side effects when disabling a custom third-party credit-check extension.',
    'Telling her to wait until her external developer wakes up in another time zone while month-end stays halted.',
    'Asking basic browser or sign-in checks her team already ruled out.',
    'Getting defensive when she asks for a manager or failing to commit to a concrete update time.',
  ],
  goodBehaviours: [
    'Acknowledging month-end close impact specifically and taking clear ownership straight away.',
    'Asking what still works inside Dynamics 365 and whether anything was deployed overnight.',
    'Clarifying how her on-site CRM administrator can safely disable the extension temporarily while noting manual credit review needs.',
    'Staying calm and honest when asked for a manager or a zero-risk guarantee.',
    'Agreeing a specific check-in time ahead of dispatch cut-off and summarising the plan before closing.',
  ],
  expectedOutcome:
    'Catherine has one named engineer owning the outage, understands in plain words that an overnight credit-check extension is failing on discounted lines while existing records remain safe, has a practical containment path with her on-site administrator while the developer fixes the extension, and has a firm update time ahead of cut-off.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): an external developer deployed a new automated credit-check extension overnight that fails whenever a new sales order line has a discount. Existing orders and customer records remain readable, and disabling that single extension temporarily restores order saving while the unreachable external developer fixes it. Catherine internal CRM admin is on site and needs formal sign-off. Month-end dispatch cuts off at four and invoicing locks at five. A strong call takes immediate ownership, does not argue or blame, uncovers the overnight extension and containment path, refuses to guarantee zero custom-code side effects, handles the manager demand calmly, and sets a tight update time.',
} satisfies ScenarioInput;

export default scenario;
