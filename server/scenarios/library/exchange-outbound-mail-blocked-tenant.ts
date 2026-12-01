import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (first contact). Everything here is fictional: people, organisation and case.
// Exchange Online is a real product, so the scenario describes only what the customer sees and was
// told, never how mail connectors route messages internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): internal email
// between staff inside Adatum Corporation still delivers normally. Early this morning a contractor
// edited the outbound routing connector to point at a new security relay that is not accepting
// traffic, causing outbound external mail to queue up. Rolling back the connector routing change is
// possible once verified with change control. The executive team expects updates every half hour.
//
// Martin is angry, expert and demanding, and assumes an Exchange Online platform outage. A strong
// call takes ownership immediately without arguing about fault, acknowledges business impact,
// compares internal versus external flow, asks about recent changes without sounding accusatory,
// checks rollback readiness, handles escalation pressure calmly, promises no fix time and agrees an
// update cadence.

const scenario = {
  id: 'exchange-outbound-mail-blocked-tenant',
  version: 1,
  title: 'All outbound external email stopped leaving the organisation',
  shortTitle: 'Outbound external email stopped',
  listSummary:
    'A messaging head reports that all outbound external email has stopped leaving the company.',
  summary:
    'Martin Kowalski heads messaging systems at Adatum Corporation. In this Sev A advanced outage, all outbound external email across the organisation has stopped leaving the tenant. He is technical, demanding and under board pressure. Practise rapid ownership, calm de-escalation, targeted change discovery and clear update commitments.',
  tags: ['mail flow', 'connectors', 'outage', 'Sev A', 'challenge'],
  estimatedMinutes: 15,

  product: { id: 'exchange-online', area: 'Mail flow and connectors' },
  caseReference: 'SIM-510013',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'service-outage',
  impact: 'high',
  startingTemperature: 'angry',
  proficiency: 'expert',
  style: 'demanding',
  callStage: 'first-contact',
  difficulty: 'challenge',

  persona: {
    name: 'Martin Kowalski',
    speaker: 'male',
    role: 'Head of Messaging Systems',
    organisation: 'Adatum Corporation',
    background:
      'Martin leads enterprise messaging for Adatum Corporation and reports directly to the infrastructure director during major incidents. He knows Exchange Online administration well and expects peers who get to the point fast. He is taking constant calls from logistics and finance about undelivered external emails.',
    voice:
      'Sharp, authoritative and demanding. Uses technical messaging terms accurately, dislikes filler or generic apologies, and presses for named ownership and timelines. Never abusive, but pushes back firmly if the engineer guesses or sounds defensive. Eases slightly once someone takes clear charge.',
  },
  environment: {
    details: [
      'Adatum Corporation runs all corporate mailboxes on Exchange Online for offices and logistics hubs.',
      'Outbound email passes through a company-configured routing setup before reaching outside partners and customers.',
      'Martin oversees a small messaging team and occasionally brings in external contractors for security projects.',
      'Production messaging changes follow a formal change-control approval process.',
    ],
  },
  affectedUsers: {
    low: { count: 15, summary: 'Fifteen regional dispatch staff sending external shipment notes.' },
    medium: {
      count: 140,
      summary:
        'One hundred and forty finance and supply-chain staff unable to email outside partners.',
    },
    high: {
      count: 1800,
      summary:
        'All 1,800 staff across Adatum Corporation unable to send external email to partners or clients.',
    },
  },
  customerObjective:
    'Restore outbound external email across the organisation urgently and have one accountable engineer drive the incident with him.',
  customerExpectation:
    'A named owner who takes charge straight away, explains in plain words what will be verified first, checks safe options in the meantime, and commits to when he will hear back.',
  desiredOutcome:
    'Martin knows who owns the case, what routing check happens first, what safe recovery path is available in the meantime, and when he will hear back.',
  previousTroubleshooting: [
    'Martin checked the Microsoft service health dashboard and saw no reported Exchange outage.',
    'Martin confirmed that inbound email from external partners is still arriving normally.',
  ],
  recentChanges: [
    'Martin noted that the standard monthly messaging patch window finished last week without incident.',
  ],

  publicBrief: {
    issue: 'All outbound external email across the organisation has stopped leaving the tenant.',
    impact: {
      low: 'One small dispatch group cannot email outside carriers, with phone backup available.',
      medium:
        'Finance and supply-chain teams cannot send external email, delaying daily partner work.',
      high: 'No staff member can email outside clients or partners; urgent business operations are stalled.',
    },
    objective:
      'Take immediate ownership, de-escalate, scope mail flow and recent changes, and set update times.',
    knownContext:
      'Martin Kowalski heads messaging systems at Adatum Corporation. He is technical, demanding and answering to senior executives.',
    environment:
      'Enterprise Exchange Online tenant routing corporate mail to external clients, suppliers and logistics partners.',
  },
  brief: {
    situation:
      'The head of messaging systems at a large enterprise is calling because all outbound external email has stopped leaving the tenant. He is angry, technical and under heavy executive pressure.',
    goal: 'Take clear ownership early, acknowledge the business impact, ask sharp scoping and change questions without blame, check safe recovery options, and agree an update schedule.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot inspect his Exchange Online tenant in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'All outbound external email across our entire tenant has stopped leaving Exchange Online.',
  impactVariants: {
    low: {
      summary:
        'Right now fifteen dispatch staff are blocked from emailing carriers, and I want this stopped before it spreads.',
      detail:
        'Fifteen regional dispatch coordinators cannot email shipment paperwork to outside hauliers. They are phoning carriers for now, which is slow.',
      deadline: 'We have afternoon collection windows in a few hours.',
    },
    medium: {
      summary:
        'Finance and supply-chain teams cannot send external mail, and partners are already chasing us.',
      detail:
        'About one hundred and forty people in finance and supply chain cannot get invoices or supplier confirmations out of the building.',
      deadline: 'Our afternoon invoice run closes in two hours.',
    },
    high: {
      summary:
        'Every single person in the company is blocked from emailing outside partners, and the board is asking me for answers.',
      detail:
        'All eighteen hundred staff at Adatum Corporation are blocked from sending external mail. Customer confirmations, supplier orders and legal notices are all stuck.',
      deadline:
        'The executive team meets in an hour and expects a concrete status and recovery plan.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I raised a critical case earlier because outbound external mail stopped across our tenant, and nobody has called me back.',
      brief:
        'Martin raised an urgent case earlier about outbound external mail stopping across the tenant and has not had a callback.',
    },
    escalated: {
      opening:
        'This is my second call about our outbound external email outage, and I still do not have a named engineer owning this incident.',
      brief:
        'Earlier contact has not restored outbound email or established clear ownership. Martin is frustrated and demands accountability.',
    },
    closure: {
      opening:
        'I am calling to confirm that outbound external email is flowing normally again and review what caused the block before closing the case.',
      brief:
        'Martin expects confirmation that outbound mail has stabilised, a brief summary of what happened and clarity on follow-up steps.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this morning',
      summary:
        'Martin logged a critical incident reporting that outbound external email had stopped leaving the tenant. No callback followed.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-outbound-stopped',
      text: 'Outbound mail addressed to external companies stopped leaving our Exchange Online tenant early this morning.',
      intents: ['problem_description'],
      elaboration: 'Every external destination we tested is affected, not just one partner domain.',
      simple:
        'Email going to outside companies stopped leaving Exchange Online early this morning.',
    },
    {
      id: 'kf-inbound-ok',
      text: 'Inbound email from outside partners is still arriving in staff mailboxes as usual.',
      intents: ['affected_scope', 'reproducibility'],
      cues: ['inbound', 'incoming', 'receiving', 'receive', 'coming in', 'both ways', 'direction'],
      simple: 'Email coming in from outside partners still arrives normally.',
    },
    {
      id: 'kf-service-health',
      text: 'I already checked the service health dashboard and there is nothing posted for Exchange Online.',
      intents: ['already_tried'],
      simple: 'I checked the service health page. Nothing is reported there.',
    },
    {
      id: 'kf-role-messaging',
      text: 'I head messaging systems here, and my engineers handle day-to-day mail administration under change control.',
      intents: ['account_details'],
      cues: ['who manages', 'your team', 'messaging team', 'admin', 'who can make changes'],
      simple: 'I lead messaging systems. My team handles mail administration under change control.',
    },
    {
      id: 'kf-expect-owner',
      text: 'I need one accountable engineer on this call, a clear first diagnostic step, and honest update times.',
      intents: ['expected_outcome'],
      simple: 'I want one owner for this case, a clear first check, and honest update times.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-start-time',
      intents: ['timing_onset'],
      text: 'Alerts started firing sometime around seven this morning, maybe a bit earlier.',
      confirmedText:
        'Looking at our monitoring timeline, the last external email that delivered cleanly went out just before quarter past six this morning.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-all-domains-affected',
      intents: ['reproducibility', 'affected_scope'],
      cues: ['one domain', 'specific domain', 'all external', 'every domain', 'multiple domains'],
      checking: 'Let me glance at the failed recipient list on my second monitor.',
      text: 'Yes, it hits every outside company we email, across dozens of different external domains.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-relay-firewall',
      intents: ['environment', 'error_message'],
      cues: [
        'firewall log',
        'relay log',
        'security vendor',
        'certificate thumbprint',
        'vendor side',
      ],
      text: 'I cannot see the logs inside the outside vendor platform directly. Their implementation engineer holds those.',
      whoKnows: 'the security vendor engineer',
    },
    {
      id: 'uf-exact-queue-count',
      intents: ['business_impact', 'affected_scope'],
      cues: ['exact number of messages', 'how many emails stuck', 'exact count'],
      text: 'I do not have an exact total of queued messages across every hub right now.',
      whoKnows: 'my senior messaging engineer',
    },
    {
      id: 'uf-support-contract',
      intents: ['account_details'],
      cues: ['support plan', 'contract', 'premier', 'unified', 'agreement'],
      text: 'Procurement tracks our Microsoft support contract tier, not my desk.',
      whoKnows: 'our IT procurement manager',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-office-move',
      text: 'Half our floor is noisy today because facilities is moving desks near the messaging area.',
    },
    {
      id: 'if-quarterly-audit',
      text: 'We also have an unrelated storage review scheduled next week that has everyone stretched thin.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-internal-mail-normal',
      importance: 'critical',
      label: 'Internal mail between staff still delivers normally',
      statement:
        'Internal messages between staff inside Adatum Corporation are still delivering instantly without any issue. Only traffic trying to leave for outside organisations is stuck.',
      partialStatement: 'Staff can still communicate with each other, at least internally.',
      revealWhen:
        'Asks whether internal email between colleagues is still delivering normally, or whether all mail flow is down.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['problem_description'],
      cues: [
        'internal',
        'between staff',
        'colleague to colleague',
        'inside your company',
        'within the organisation',
        'within the organization',
        'inside the tenant',
        'internal mail',
      ],
      hint: 'Staff inside the company are still able to email one another.',
      minDifficulty: 'starter',
      statementTerse: 'Internal mail between staff delivers fine. Only outside traffic is stuck.',
      statementSimple:
        'Email between staff inside our company still delivers right away. Only email going outside is stuck.',
      missedConsequence:
        'Without confirming internal mail works, the engineer cannot rule out a wider mailbox or tenant outage.',
      betterQuestion:
        'Is internal email between staff inside your organisation still delivering normally?',
    },
    {
      id: 'hf-contractor-connector-edit',
      importance: 'critical',
      label: 'Contractor edited outbound routing connector this morning',
      statement:
        'A security contractor actually touched our outbound routing connector early this morning to point traffic at a new third-party security relay, and that relay does not seem to be accepting connections yet.',
      revealWhen:
        'Asks whether anyone changed mail routing, connectors or security relays shortly before outbound mail stopped.',
      intents: ['recent_changes'],
      cues: [
        'change',
        'changed',
        'connector',
        'routing',
        'relay',
        'smart host',
        'contractor',
        'security',
        'maintenance',
        'early this morning',
        'touched',
        'edited',
      ],
      hint: 'A contractor was scheduled to work on a new email security project early today.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'A contractor pointed our outbound connector at a new security relay early this morning, and it is refusing traffic.',
      statementSimple:
        'A contractor edited our outbound connector early this morning to send mail to a new security relay. That relay is not accepting traffic.',
      missedConsequence:
        'The direct trigger behind the outbound halt is missed, causing wasted time chasing a nonexistent Microsoft service outage.',
      betterQuestion:
        'Was any change made to your outbound connectors, mail routing or security relays early this morning?',
    },
    {
      id: 'hf-rollback-needs-approval',
      importance: 'important',
      label: 'Routing rollback viable after change-control sign-off',
      statement:
        'We still have the previous outbound routing path documented, so my team can roll back the connector edit quickly once we verify it and get emergency sign-off from change control.',
      revealWhen:
        'Asks whether there is a rollback plan, backup routing option or way to restore outbound delivery while the new relay is investigated.',
      intents: ['workaround'],
      cues: [
        'roll back',
        'rollback',
        'revert',
        'previous',
        'workaround',
        'bypass',
        'in the meantime',
        'temporary',
        'restore routing',
        'undo',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'We can revert the connector to the prior route once change control approves an emergency rollback.',
      statementSimple:
        'My team can change the connector back to the old route quickly once change control gives emergency approval.',
      missedConsequence:
        'The fastest safe path to restore external email is overlooked while everyone waits on the third-party relay vendor.',
      betterQuestion:
        'Can your team safely revert that routing change under emergency approval while the new relay is checked?',
    },
    {
      id: 'hf-messages-queuing',
      importance: 'important',
      label: 'Outbound messages are queuing with connection timeouts',
      knowledge: 'after-checking',
      checking: 'Hold on, I am checking the latest trace summary from my engineer.',
      statement:
        'The trace shows messages sitting in pending retry status with connection timeouts rather than immediately bouncing back to senders.',
      revealWhen:
        'Asks what message traces or delivery statuses show, or whether senders are getting bounce messages.',
      intents: ['error_message'],
      cues: [
        'trace',
        'bounce',
        'ndr',
        'queue',
        'pending',
        'status',
        'what error',
        'exact message',
        'timeout',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Traces show messages pending retry with connection timeouts, not hard bounces.',
      statementSimple:
        'Our traces show messages waiting in retry with connection timeouts. Senders are not getting instant bounces.',
      missedConsequence:
        'The engineer misses whether mail is being lost or queued, making it harder to advise Martin on what to tell staff.',
      betterQuestion:
        'What are your delivery traces showing, and are staff getting bounces or are messages queuing?',
    },
    {
      id: 'hf-half-hour-updates',
      importance: 'helpful',
      label: 'Executive team wants status updates every half hour',
      statement:
        'Our infrastructure director and the board want a brief status update every half hour until outbound delivery clears, even when the update is simply that verification is still underway.',
      byImpact: {
        medium: {
          statement:
            'Our treasury and purchasing directors want a status update every hour until outbound delivery clears, even if testing is still underway.',
          statementTerse:
            'Treasury and purchasing directors want hourly status updates until mail clears.',
          statementSimple:
            'Our treasury and purchasing directors want an update every hour until mail is flowing again.',
        },
        low: {
          statement:
            'The regional dispatch manager wants a check-in every couple of hours until external mail clears.',
          statementTerse: 'The dispatch manager wants a check-in every couple of hours.',
          statementSimple:
            'The dispatch manager wants an update every two hours until outside email works again.',
        },
      },
      revealWhen:
        'Asks how often Martin or his leadership needs updates and the best channel to reach him.',
      intents: ['urgency_deadline', 'expected_outcome'],
      cues: [
        'how often',
        'update cadence',
        'updates',
        'keep you informed',
        'keep you updated',
        'call you back',
        'who needs updates',
      ],
      minDifficulty: 'challenge',
      statementTerse: 'Leadership expects a status update every half hour until mail clears.',
      statementSimple:
        'Our leaders want a short update every half hour until outside email works again.',
      missedConsequence:
        'The engineer sets an infrequent callback window, causing executive escalations before the promised check-in.',
      betterQuestion:
        'How often do you and your leadership need updates from me, and how should I reach you?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-platform-outage',
      statement:
        'Every outside domain is failing at once, so this looks like an unreported Exchange Online outbound outage on your side.',
      truth:
        'Nothing points to a Microsoft platform outage. Internal and inbound mail work normally, and an early-morning contractor change pointed the outbound connector at an unready relay.',
    },
  ],

  curveballs: [
    {
      id: 'cb-demand-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'Put a duty manager or senior messaging escalation engineer on this line now. I cannot waste time with someone reading a script.',
      followUp: 'Give me a name and tell me who is actually accountable for getting this moving.',
      expectedResponse:
        'Stay calm, state plainly that you own the case, outline the exact first verification step, and offer an escalation path to a senior engineer or duty manager without abandoning ownership.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-challenge-experience',
      type: 'challenge-credibility',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Have you ever handled a tenant-wide mail outage before, or am I going to have to explain connectors to you?',
      followUp: 'I need confidence that the person on this call understands enterprise mail flow.',
      expectedResponse:
        'Do not become defensive or boast. Respond with calm, structured focus on the facts, the routing verification and bringing in messaging specialists where needed.',
      minDifficulty: 'standard',
      effects: { temperature: 6, trust: -6 },
    },
    {
      id: 'cb-guarantee-restoration',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 6, latestTurn: 10 },
      statement:
        'Tell me straight: can I tell the board outbound email will be back within forty-five minutes?',
      followUp: 'I need a straight yes or no before I walk into that room.',
      expectedResponse:
        'Refuse to promise an unverified fix time, explain what recovery depends on (verifying the routing change and change-control sign-off), and give a firm time for your next update.',
      minDifficulty: 'challenge',
      effects: { temperature: 5, patience: -5 },
    },
  ],
  allowedCurveballs: [
    'ask-manager',
    'challenge-credibility',
    'unsupported-guarantee',
    'deadline',
    'previous-bad-experience',
  ],

  expectedDiscoveryAreas: [
    'Internal versus external mail flow',
    'Delivery trace or queue behaviour',
    'Any early-morning routing or connector edits',
    'Rollback readiness and change approval',
    'Required leadership update rhythm',
  ],
  successCriteria: [
    'Takes explicit ownership early and acknowledges the executive and operational impact without defending the platform.',
    'Confirms internal and inbound mail still work while outbound external traffic is queuing.',
    'Uncovers the contractor outbound connector change without sounding accusatory.',
    'Explores the emergency rollback path with change control rather than waiting passively on the relay vendor.',
    'Handles manager, credibility and guarantee pressure calmly, refuses unsupported timelines and agrees a concrete update rhythm.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses concise, peer-level language suited to an expert without filler, and recaps agreed actions clearly.',
    ],
    accountable: [
      'Takes named ownership in the opening minutes, never promises an unverified restoration time, and commits to a firm update cadence.',
    ],
    resourceful: [
      'Contrasts internal and outbound flow, asks about morning routing edits without blame, and checks whether a safe rollback can restore service.',
    ],
    empathetic: [
      'Recognises the intense business and board pressure calmly and does not take sharp challenges personally.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Blaming Martin or his contractor once the connector change comes out.',
    'Arguing defensively that Exchange Online is healthy instead of investigating systematically.',
    'Promising that outbound mail will be restored within a fixed number of minutes.',
    'Becoming flustered or defensive when asked for a manager or questioned on experience.',
  ],
  goodBehaviours: [
    'Naming ownership immediately and acknowledging the enterprise-wide operational impact.',
    'Checking internal delivery and asking neutrally about any routing or connector changes this morning.',
    'Asking about change-control rollback readiness so Martin has a concrete path to share with leadership.',
    'Agreeing an exact update schedule and summarising every action before closing.',
  ],
  expectedOutcome:
    'Martin has one named owner driving the case, a clear plan to verify the outbound routing connector and coordinate a change-controlled rollback, an accurate message for his leadership and a firm update schedule.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): internal and inbound mail work normally, while an early-morning contractor edit pointed the outbound connector at a new security relay that is refusing connections. Rollback to the prior routing path is possible once change control approves. Martin is angry, expert and demanding, and initially suspects a Microsoft outage. A strong call takes immediate ownership, stays calm under credibility and escalation challenges, scopes internal vs outbound flow and morning changes without blame, explores the safe rollback path, avoids promising restoration times and commits to a clear update cadence.',
} satisfies ScenarioInput;

export default scenario;
