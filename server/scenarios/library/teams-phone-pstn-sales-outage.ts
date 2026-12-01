import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (escalated). Everything here is fictional: people, organisation and case.
// Microsoft Teams is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): external
// inbound and outbound phone calls on Teams Phone failed across the sales floor after Tailspin
// Toys' telecom partner altered call routing details during overnight maintenance. Internal
// Teams-to-Teams calls between staff still connect normally, ruling out a full Teams outage. Sales
// reps still carry work mobile phones they can use for urgent buyers in the meantime, while the
// internal telecom lead who holds the partner escalation contacts is unreachable until noon.
//
// Victor is angry, intermediate and demanding on an escalated call. A strong call takes ownership
// immediately without defending the service or blaming the telecom partner, acknowledges revenue
// and customer impact, separates internal vs external calling, discovers the overnight maintenance
// and mobile fallback, navigates the missing telecom lead, handles manager and guarantee demands
// calmly, and sets a clear update rhythm.

const scenario = {
  id: 'teams-phone-pstn-sales-outage',
  version: 1,
  title: 'External Teams Phone calls failing across the sales floor',
  shortTitle: 'External Teams Phone calls failing',
  listSummary:
    'A commercial sales head escalates after external Teams Phone calls fail across the sales floor.',
  summary:
    'Sev A escalated outage call. Victor Kalu leads commercial sales at Tailspin Toys. Inbound and outbound external phone calls in Microsoft Teams Phone are failing across the entire sales floor, and earlier contact gave him no owner. He is angry and demanding. Practise immediate ownership, de-escalation, crisis scoping and disciplined update commitments.',
  tags: ['teams phone', 'outage', 'sev-a', 'advanced', 'escalated'],
  estimatedMinutes: 14,

  product: { id: 'teams', area: 'Teams Phone' },
  caseReference: 'SIM-510004',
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
  proficiency: 'intermediate',
  style: 'demanding',
  callStage: 'escalated',
  difficulty: 'challenge',

  persona: {
    name: 'Victor Kalu',
    speaker: 'male',
    role: 'Head of Commercial Sales',
    organisation: 'Tailspin Toys',
    background:
      'Victor leads sixty commercial sales representatives who take wholesale retail orders by phone every day. He understands basic telecom terms from running a sales floor, though he relies on his internal IT and telecom team for technical setup. Today retail buyers are getting dead lines and he is answering to the managing director.',
    voice:
      'Urgent and demanding. Cuts straight to lost orders and missed callbacks, pushes back on vague replies and insists on a named owner and clear update times. Never personally abusive. Eases when someone takes charge calmly and commits to concrete actions and real times.',
  },
  environment: {
    details: [
      'Tailspin Toys uses Microsoft Teams Phone on the commercial sales floor for inbound and outbound buyer calls.',
      'Sales representatives handle live order confirmations and urgent delivery queries throughout the morning.',
      'An internal IT and telecom team looks after phone numbers, routing and supplier relationships.',
      'Wholesale retail buyers call main sales lines directly rather than using chat.',
    ],
  },
  affectedUsers: {
    low: { count: 4, summary: 'Four regional account reps on one sales pod.' },
    medium: { count: 18, summary: 'Eighteen reps across the national accounts desk.' },
    high: {
      count: 60,
      summary:
        'All sixty commercial sales reps across the sales floor, plus waiting retail buyers.',
    },
  },
  customerObjective:
    'Restore external inbound and outbound calling for the sales floor urgently, keep urgent buyer calls moving and have one engineer clearly owning updates.',
  customerExpectation:
    'A named owner who takes charge straight away, gives straight answers in plain words, helps plan how sales reps cope in the meantime and commits to specific update times.',
  desiredOutcome:
    'Victor has one named owner driving investigation with his technical side, an interim calling plan for urgent retail accounts in the meantime and an agreed update schedule.',
  previousTroubleshooting: [
    'Victor asked three sales reps to sign out of Teams and restart their headsets, which made no difference.',
    'Victor tried calling the main sales line from his personal phone and heard a fast busy tone.',
  ],
  recentChanges: [
    'Victor confirmed no new headsets or office network desks were installed on the sales floor this week.',
  ],

  publicBrief: {
    issue:
      'Victor reports that inbound and outbound external phone calls are failing across the sales floor.',
    impact: {
      low: 'Four regional reps cannot place external phone calls, slowing down smaller account checks.',
      medium: 'Eighteen national account reps cannot reach wholesale buyers by phone.',
      high: 'All sixty commercial sales reps cannot make or receive external buyer calls.',
    },
    objective:
      'De-escalate, take immediate ownership, scope the outage and agree interim cover and update times.',
    knownContext:
      'Victor Kalu is Head of Commercial Sales at Tailspin Toys. He is angry, demanding and under heavy revenue pressure.',
    previousContact:
      'Victor called earlier about external calls failing across the sales floor and was passed around with no named owner.',
    environment:
      'Microsoft Teams Phone supporting inbound and outbound commercial sales calling. You cannot inspect their telephony links in this call.',
  },
  brief: {
    situation:
      'The Head of Commercial Sales at a toy wholesaler is escalating an active outage where external inbound and outbound calls in Microsoft Teams Phone are failing across the entire sales floor. Earlier contact left him without an owner and buyers are hitting dead lines.',
    goal: 'Take immediate ownership, acknowledge the revenue and buyer impact, scope what still works and what changed overnight, identify an interim fallback and technical contact, and agree strict update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see the customer’s telephony environment in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Every external inbound and outbound phone call on Teams Phone has stopped working across my entire sales floor.',
  impactVariants: {
    low: {
      summary: 'Four reps on one regional pod cannot dial outside buyers or take calls.',
      detail:
        'Four regional account reps are affected right now. Buyers trying to reach them hear a dead line, which still looks terrible for our desk.',
      deadline: 'Those four reps have retailer confirmations due by mid-afternoon.',
    },
    medium: {
      summary: 'Eighteen national account reps are cut off from external buyers.',
      detail:
        'Our whole national accounts desk, eighteen reps, cannot ring buyers or receive calls. Order deadlines are stacking up fast.',
      deadline: 'We have wholesale dispatch cut-offs in three hours.',
    },
    high: {
      summary:
        'All sixty commercial sales reps are completely cut off from outside phone lines during peak order hours.',
      detail:
        'Sixty sales reps are sitting staring at failed calls while wholesale buyers get busy tones. Our managing director is already asking how many seasonal orders we are losing every hour.',
      deadline: 'Our main distributor order cut-off closes in two hours.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling back on our open phone outage case because external calls are still dead across the floor and nobody has updated me.',
      brief:
        'Victor logged a severe phone outage earlier and has received no callback while external calls remain down.',
    },
    escalated: {
      opening:
        'This is my second call about our sales floor phone lines being dead, and I still do not have a single person taking charge of this outage.',
      brief:
        'Earlier contact failed to assign an owner while external Teams Phone calls remain down across the sales floor.',
    },
    closure: {
      opening:
        'External calls are ringing through again on the sales floor, so I am calling to check we can close this and confirm why it happened.',
      brief:
        'Victor expects confirmation that external calling is stable, a clear summary of what happened and steps to prevent a repeat.',
    },
  },
  priorHistory: [
    {
      when: 'One hour ago',
      summary:
        'Victor reported that inbound and outbound external Teams Phone calls were failing across the sales floor. He was transferred twice without a named owner.',
    },
    {
      when: 'Since then',
      summary: 'No engineer has taken ownership or contacted him with an update.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-external-fail',
      text: 'When reps dial any outside number, it rings for a split second and drops with a failed call message. Outside callers hear a fast busy tone.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'Every single outside buyer line is doing the exact same thing.',
      simple: 'Outside calls drop right away, and callers hear a fast busy tone.',
    },
    {
      id: 'kf-lines-restored',
      text: 'Inbound and outbound buyer calls have been connecting cleanly for the past hour now.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Outside buyer calls are connecting cleanly again now.',
    },
    {
      id: 'kf-sales-floor',
      text: 'The whole commercial sales floor uses Teams Phone on their work laptops with headsets.',
      intents: ['environment'],
      simple: 'Our sales floor uses Teams Phone on work laptops.',
    },
    {
      id: 'kf-tried-restarts',
      text: 'Three reps signed out and restarted their headsets, and I rang our main number from my personal phone and got a fast busy tone.',
      intents: ['already_tried'],
      simple: 'Reps restarted Teams and headsets, and calling from my mobile gave a busy tone.',
    },
    {
      id: 'kf-passed-around',
      text: 'I rang an hour ago and got bounced between two agents who took my number and never called back.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called an hour ago and was passed around with no callback.',
    },
    {
      id: 'kf-want-owner',
      text: 'I want one person owning this outage, straight answers and firm times for updates until our lines are back.',
      intents: ['expected_outcome'],
      simple: 'I want one owner, straight answers and firm update times.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-noticed-opening',
      intents: ['timing_onset'],
      text: 'It was already broken when the first sales reps arrived this morning.',
      confirmedText:
        'The first failed call was just after eight in the morning when our London team tried calling buyers.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-status-board',
      intents: ['already_tried', 'environment'],
      cues: ['status page', 'service health', 'outage page', 'known outage', 'dashboard'],
      checking: 'Hold on, I will message our IT desk to ask what the service dashboard says.',
      text: 'Our IT desk says the Microsoft service health dashboard shows no wider Teams outage in our region.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-sbc-details',
      intents: ['environment', 'account_details'],
      cues: ['session border', 'sbc', 'trunk', 'sip', 'routing table', 'carrier id', 'circuit'],
      text: 'I do not know the technical trunk or routing configuration. Our telecom lead keeps all those details.',
      whoKnows: 'our telecom lead',
    },
    {
      id: 'uf-call-logs',
      intents: ['error_message', 'reproducibility'],
      cues: ['call logs', 'trace', 'diagnostics', 'admin centre', 'admin center', 'exact code'],
      text: 'I cannot pull call traces or diagnostic logs from my desk. IT would have to export those.',
      whoKnows: 'our IT desk',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-quarterly-target',
      text: 'We are three days from closing the quarter, which is the worst possible week for a phone outage.',
    },
    {
      id: 'if-trade-show',
      text: 'Half our marketing team is away setting up a stand for the spring trade exhibition.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-internal-calls-work',
      importance: 'critical',
      label: 'Internal Teams calls still connect normally',
      statement:
        'Internal Teams-to-Teams calls and chats between staff here still connect without any trouble at all. It is strictly outside phone numbers that fail.',
      partialStatement: 'Chat messages between the reps are still going through fine.',
      revealWhen:
        'Asks whether internal Teams calls or chats between colleagues still work, or whether all calling inside Teams is down.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['problem_description'],
      cues: [
        'internal',
        'colleagues',
        'teams to teams',
        'teams-to-teams',
        'each other',
        'inside the company',
        'chat',
        'still work',
        'only external',
        'outside numbers',
      ],
      hint: 'Oddly enough, my reps can still ring each other on Teams with no problem.',
      minDifficulty: 'starter',
      statementTerse: 'Internal Teams-to-Teams calls work fine. Only outside phone numbers fail.',
      statementSimple:
        'Calls between staff inside Teams still work fine. Only outside phone calls fail.',
      missedConsequence:
        'Without separating internal from external calls, the engineer treats it as a total Teams outage instead of focusing on external phone routing.',
      betterQuestion:
        'Are internal Teams-to-Teams calls between colleagues still working, or are all calls failing?',
    },
    {
      id: 'hf-telecom-routing-change',
      importance: 'critical',
      label: 'Telecom partner changed routing overnight',
      statement:
        'Our IT desk just sent me a note saying our external telecom partner ran scheduled maintenance overnight and changed some call routing details.',
      revealWhen:
        'Asks whether anything changed overnight or recently with their phone provider, telecom partner, numbers or calling configuration.',
      intents: ['recent_changes'],
      cues: [
        'change',
        'changed',
        'maintenance',
        'overnight',
        'provider',
        'carrier',
        'telecom',
        'routing',
        'planned work',
        'updated',
        'last night',
      ],
      hint: 'Our IT desk mentioned the telecom partner did some work overnight.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'Our telecom partner changed call routing details during overnight maintenance.',
      statementSimple:
        'Our telecom partner did scheduled maintenance overnight and changed call routing details.',
      missedConsequence:
        'The primary trigger behind external calling failing is missed, leaving investigation pointing at Microsoft Teams itself.',
      betterQuestion:
        'Did your IT team or telecom partner carry out any maintenance or routing changes overnight?',
    },
    {
      id: 'hf-work-mobiles-fallback',
      importance: 'important',
      label: 'Sales reps have work mobile phones as fallback',
      statement:
        'Every sales rep does have a company mobile phone on their desk. It is clunky for order logging, though they can call urgent retail buyers directly in the meantime.',
      revealWhen:
        'Asks whether there is any fallback, alternative phone line or way for reps to reach urgent buyers in the meantime.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'in the meantime',
        'meantime',
        'fallback',
        'alternative',
        'mobile',
        'mobiles',
        'cell',
        'another phone',
        'keep calling',
        'urgent buyers',
      ],
      minDifficulty: 'starter',
      statementTerse: 'Every rep has a work mobile they can use for urgent buyers in the meantime.',
      statementSimple:
        'Every sales rep has a company mobile phone they can use to call urgent buyers meanwhile.',
      missedConsequence:
        'Urgent wholesale accounts wait unnecessarily because nobody explores a practical interim calling plan.',
      betterQuestion:
        'Do your sales reps have work mobiles or another line they can use for urgent buyers in the meantime?',
    },
    {
      id: 'hf-telecom-lead-away',
      importance: 'important',
      label: 'Telecom lead is unreachable until noon',
      statement:
        'The snag is that our telecom lead, Priya, who holds the partner escalation contacts, is on a train with no reception and is unreachable until noon. Only a junior IT desk analyst is here right now.',
      revealWhen:
        'Asks who on the customer’s technical or telecom team is available right now to work with support or contact the phone partner.',
      intents: ['account_details'],
      cues: [
        'who can i work with',
        'technical contact',
        'telecom lead',
        'it team',
        'who is available',
        'who can help',
        'partner contact',
        'point of contact',
        'speak to',
        'reachable',
      ],
      minDifficulty: 'standard',
      availableAfterTurn: 2,
      minTrust: 25,
      statementTerse:
        'Our telecom lead is unreachable until noon. Only a junior IT analyst is on site now.',
      statementSimple:
        'Our telecom lead is on a train and unreachable until noon. Only a junior IT analyst is available right now.',
      missedConsequence:
        'The engineer builds an action plan depending on a telecom specialist who cannot join until noon.',
      betterQuestion:
        'Who on your IT or telecom side is reachable right now to work with us and your phone provider?',
    },
    {
      id: 'hf-update-cadence',
      importance: 'helpful',
      label: 'Sales directors want half-hourly updates on mobile',
      statement:
        'Our managing director wants an update every half hour on my mobile line, even if it is only to confirm what is being checked next.',
      byImpact: {
        medium: {
          statement:
            'Our national accounts director wants an update every hour on my mobile line, even if there is no change yet.',
          statementTerse:
            'National accounts wants an hourly update on my mobile, even if no change.',
          statementSimple:
            'Our national accounts director wants an update every hour on my mobile, even with no change.',
        },
        low: {
          statement:
            'The regional manager just wants an update every couple of hours so she can brief those four reps.',
          statementTerse: 'The regional manager wants an update every couple of hours.',
          statementSimple:
            'The regional manager wants an update every two hours to brief the four reps.',
        },
      },
      revealWhen:
        'Asks how often Victor or his leadership need updates and the best way to reach him.',
      intents: ['expected_outcome', 'urgency_deadline'],
      cues: [
        'how often',
        'updates',
        'update you',
        'keep you posted',
        'keep you informed',
        'best number',
        'reach you',
        'call you back',
        'next update',
      ],
      minDifficulty: 'challenge',
      statementTerse:
        'My managing director wants half-hourly updates on my mobile, even if no change.',
      statementSimple:
        'Our managing director wants an update every half hour on my mobile, even if there is no change.',
      missedConsequence:
        'Victor chases repeatedly because the update cadence and callback channel were never agreed.',
      betterQuestion:
        'How often do you and your leadership need updates, and what is the best line to reach you on?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-teams-completely-down',
      statement:
        'Microsoft Teams Phone has clearly collapsed for us today, so your platform is costing us orders.',
      truth:
        'Internal Teams calls work normally and the service dashboard shows no regional Teams outage. The telecom partner’s overnight routing change is the primary suspect to verify jointly without blaming anyone.',
    },
  ],

  curveballs: [
    {
      id: 'cb-demand-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 8, whenOwnershipUnclear: true },
      statement:
        'Put your manager on the line right now. I have already wasted an hour being passed around while my sales floor sits silent.',
      followUp: 'I want a senior name who actually has authority to move this.',
      expectedResponse:
        'Stay calm, do not argue or deflect. Confirm clearly that you own the case personally, outline your immediate action, and explain how you can bring in a duty manager or telephony specialist without abandoning him.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-order-cutoff-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 7, whenImpactUnacknowledged: true },
      statement:
        'Our main distributor order cut-off closes in two hours. If outside calls are not back, we miss today’s shipments. What are you committing to?',
      followUp: 'Time is ticking — what exactly happens in the next thirty minutes?',
      expectedResponse:
        'Acknowledge the order cut-off directly, avoid promising a fix time you cannot control, state concrete immediate actions with his IT analyst and telephony specialist, and agree the mobile fallback and update time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -7 },
    },
    {
      id: 'cb-demand-yes-no',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Give me a straight answer: will our external lines be back before our cut-off, yes or no?',
      followUp: 'I cannot go back to my managing director with maybe.',
      expectedResponse:
        'Refuse to guess or make an empty promise. Explain clearly what restoration depends on, commit to what you will drive right now, and give an exact time for the next update.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, trust: -5 },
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
    'Whether internal calls still work',
    'What changed overnight',
    'How urgent buyers can be reached meanwhile',
    'Who on his technical team is available',
    'What was already checked',
    'How often he needs updates',
  ],
  successCriteria: [
    'Acknowledges the sales floor impact and earlier handoffs immediately and takes clear personal ownership.',
    'Separates internal Teams calling from external phone calls before jumping to conclusions.',
    'Discovers the telecom partner’s overnight routing maintenance without arguing or shifting blame.',
    'Identifies work mobiles as an interim fallback and learns the telecom lead is unavailable until noon.',
    'Handles manager and guarantee pressure calmly, refuses unverified promises and agrees a strict update rhythm.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses concise, direct language with an urgent executive, avoids defensive phrasing and recaps actions and times clearly.',
    ],
    accountable: [
      'Takes immediate personal ownership, offers a manager path cleanly when asked, never promises an unverified fix time and sets firm update times.',
    ],
    resourceful: [
      'Isolates internal versus external calling, uncovers the overnight routing change, explores work mobiles as interim cover and checks who is reachable on site.',
    ],
    empathetic: [
      'Names the real commercial pressure of lost buyer orders and missed callbacks without taking his sharp tone personally.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Telling Victor straight away that his telecom partner broke it and Microsoft is not at fault.',
    'Promising external phone lines will be restored before the order cut-off.',
    'Launching into technical questions without acknowledging the stalled sales floor or earlier transfers.',
    'Refusing his request for a senior contact or leaving update times vague.',
  ],
  goodBehaviours: [
    'Taking ownership in the first minute and naming the real impact on sales orders.',
    'Asking whether internal Teams-to-Teams calls still work.',
    'Asking calmly about any overnight maintenance or phone provider changes.',
    'Checking interim options like work mobiles and who on his IT side can join immediately.',
    'Agreeing a specific update schedule and confirming his callback line before ending.',
  ],
  expectedOutcome:
    'Victor has one named owner coordinating with his junior IT analyst and telephony specialists, a mobile fallback plan for urgent buyers while awaiting the telecom lead at noon, and an agreed update schedule without false promises.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): the external telecom partner modified routing details during overnight maintenance, breaking inbound and outbound external Teams Phone calls while internal Teams-to-Teams calls still work. Sales reps have work mobiles as an interim fallback, and the internal telecom lead is unreachable until noon. Victor is angry, intermediate and demanding on an escalated call. A strong call takes immediate ownership, acknowledges buyer and revenue impact, avoids blaming the telecom partner or defending Microsoft, scopes internal vs external calls, uncovers the overnight maintenance, mobile fallback and telecom lead availability, resists guarantees and agrees a clear update rhythm.',
} satisfies ScenarioInput;

export default scenario;
