import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter how-to scenario (first contact). Everything here is fictional: people, organisation and
// case. Azure is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// Bethany is coordinating a brand-new research pilot in Azure and wants to set up monthly spending
// alerts so the grant stays on track. Through gentle scoping, three key details emerge: she wants
// two separate warning points — one halfway through the monthly allowance and another near the
// ceiling — sent to both herself and her finance partner; she currently only holds read-only
// access on the Azure subscription so she cannot create a budget herself yet; and she is unsure
// whether an Azure budget alert stops running cloud resources automatically or only sends warning
// emails.
//
// Bethany is calm, novice and talkative — she shares enthusiastic background about her pilot
// project before getting to the specifics. A strong call lets her feel heard, steers gently with
// one plain question at a time, discovers her thresholds, recipients, read-only access and key
// misconception, explains plainly that budget alerts notify rather than automatically shut down
// resources, outlines who needs to grant permission or create the budget in the meantime, and
// agrees clear next steps and a follow-up time.

const scenario = {
  id: 'azure-cost-budget-alert-setup',
  version: 1,
  title: 'Setting up monthly spending alerts in Azure Cost Management',
  shortTitle: 'Monthly spending alerts in Azure',
  listSummary:
    'A project coordinator asks how to set up monthly spending alerts in Azure Cost Management.',
  summary:
    'Advisory foundation call. Bethany Hollis at Fabrikam Research wants to learn how to set up monthly spending alerts in Azure Cost Management so a new research pilot stays within budget. She is calm, talkative and non-technical. Practise warm rapport, gentle steering, plain-language explanations, and checking access needs.',
  tags: ['advisory', 'foundation', 'how-to', 'azure', 'cost management', 'talkative customer'],
  estimatedMinutes: 10,

  product: { id: 'azure', area: 'Cost Management' },
  caseReference: 'SIM-510041',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },

  issueType: 'how-to',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'talkative',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Bethany Hollis',
    speaker: 'female',
    role: 'Pilot Project Coordinator',
    organisation: 'Fabrikam Research',
    background:
      'Bethany coordinates grant milestones, equipment orders and budget tracking for a small climate-modelling pilot at a research institute. She is cheerful, organised with spreadsheets and new to cloud tools. She loves giving context about the research team and relies on clear everyday explanations.',
    voice:
      'Warm, friendly and talkative. Tells enthusiastic background stories about the pilot before reaching her question, then laughs and brings herself back on track. Relaxes when guided with one plain question at a time and gets puzzled by unexplained cloud terms.',
  },
  environment: {
    details: [
      'Fabrikam Research opened a dedicated Azure subscription for a six-month research pilot.',
      'Researchers spin up compute jobs during the week while Bethany tracks monthly grant spend.',
      'A central IT administrator manages Azure subscriptions and access roles for the institute.',
      'Bethany signs into the Azure portal occasionally to glance at the monthly spending summary.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Bethany setting up tracking for one small research pilot.' },
    medium: {
      count: 6,
      summary: 'Six researchers and finance staff sharing one pilot grant budget.',
    },
    high: {
      count: 25,
      summary: 'Twenty-five lab staff across three funded pilot streams sharing the subscription.',
    },
  },
  customerObjective:
    'Understand in plain words how monthly spending alerts work in Azure Cost Management and what she needs to get them put in place.',
  customerExpectation:
    'Someone friendly who explains in plain words how budget alerts work, takes charge of answering her questions, tells her what to arrange in the meantime, and says when she will hear back.',
  desiredOutcome:
    'Bethany understands in plain words how spending alerts behave, knows what access or help she needs from her IT administrator in the meantime, and knows when she will hear back.',
  previousTroubleshooting: [
    'Bethany opened the Cost Management section in the Azure portal earlier today and saw the budgets area.',
    'Bethany noticed the button to create a new budget was greyed out when she looked at it.',
  ],
  recentChanges: [
    "Bethany's team launched the new research pilot subscription earlier this month.",
  ],

  publicBrief: {
    issue: 'A coordinator asks how to set up monthly spending alerts in Azure Cost Management.',
    impact: {
      low: 'Planning ahead for a small pilot; no overspend has occurred.',
      medium: 'A research team wants spending alerts ready before heavier compute runs begin.',
      high: 'Multiple funded lab streams are ramping up spend and need budget guardrails soon.',
    },
    objective:
      'Guide a talkative novice with plain questions, clarify needs and access, and explain next steps simply.',
    knownContext:
      'Bethany Hollis coordinates a research pilot at Fabrikam Research. She is calm, cheerful, talkative and new to Azure.',
    environment:
      'Dedicated Azure subscription managed by institute IT. You cannot see her portal on this call.',
  },
  brief: {
    situation:
      'A pilot project coordinator is calling to ask how to set up monthly spending alerts in Azure Cost Management so a new research pilot stays within budget. She is calm, talkative and new to Azure.',
    goal: 'Let her share comfortably, steer gently with one simple question at a time, clarify what she needs and what access she has, explain plainly how alerts work, and agree clear next steps and a follow-up time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her Azure subscription or permissions in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'I would love some help understanding how to set up monthly spending alerts in Azure Cost Management for our new research pilot.',
  impactVariants: {
    low: {
      summary:
        'Nothing has gone over budget yet; I just want to set things up nicely before the pilot gets busier.',
      detail:
        'We are only in our first few weeks of the grant, so spend is tiny right now, and I want peace of mind before the researchers run larger tests.',
      deadline: 'No urgent rush, though getting it sorted this week would be lovely.',
    },
    medium: {
      summary:
        'Our six researchers are starting heavier compute runs next week and finance wants alerts ready first.',
      detail:
        'Six people on the pilot are about to kick off bigger data runs, and our finance team asked me to get monthly warnings active before then.',
      deadline: 'I promised our finance partner we would have alerts ready before Monday.',
    },
    high: {
      summary:
        'Three funded lab streams share this subscription and heavier runs start tomorrow, so leadership wants spending guardrails immediately.',
      detail:
        'Twenty-five researchers across three grant streams are ramping up workloads on the same subscription, and our grant office will not sign off the next phase until alerts are active.',
      deadline: 'The grant office reviews our controls tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'Hello again, I called earlier this week asking how to set up monthly budget warnings for our research pilot, and I was hoping to pick that back up.',
      brief:
        'Bethany asked earlier this week about setting up monthly Azure spending alerts and is following up.',
    },
    escalated: {
      opening:
        'This is my second time reaching out about setting up monthly budget alerts for our pilot. I still have a few unanswered questions before our team ramps up.',
      brief:
        'Bethany has contacted support twice about Azure budget alert setup and still needs plain answers.',
    },
    closure: {
      opening:
        'I am calling back about our Azure spending alerts question. Our IT administrator got the alerts switched on, so I wanted to double-check one detail before you close the case.',
      brief:
        'Bethany expects to confirm her alerts are understood and check what to do if thresholds need adjusting later.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this week',
      summary:
        'Bethany called with a how-to question on setting up monthly spending alerts in Azure Cost Management.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-pilot-budget',
      text: 'Our research pilot has a fixed monthly Azure allowance, and I want warning emails before we get near it.',
      intents: ['problem_description'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'Spreadsheets track lab kit easily, whereas cloud spend shifts as researchers run simulations.',
      simple:
        'We have a fixed monthly grant allowance for our pilot in Azure. I want warning emails before we spend too much.',
    },
    {
      id: 'kf-closure-ready',
      text: 'Our IT administrator created the monthly budget with both warnings, and we already saw the confirmation.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Our IT administrator created the monthly budget with both warnings.',
    },
    {
      id: 'kf-portal-view',
      text: 'I can sign into the Azure portal and view the current monthly spend chart for our pilot subscription.',
      intents: ['environment', 'account_details'],
      simple: 'I can sign into the Azure portal and view the current monthly spend chart.',
    },
    {
      id: 'kf-greyed-button',
      text: 'I opened Cost Management budgets earlier, though the add button was faded out.',
      intents: ['already_tried', 'error_message'],
      simple:
        'I found the budgets screen in Cost Management, but the add button looked greyed out.',
    },
    {
      id: 'kf-outcome',
      text: 'I want a clear plain-English explanation of how the alerts work and exactly what to ask our IT administrator so we get it set up smoothly.',
      intents: ['expected_outcome'],
      simple:
        'I want a plain explanation of how alerts work and what to ask our IT administrator to set it up.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-ramp-up',
      intents: ['timing_onset', 'urgency_deadline'],
      text: 'The researchers start their heavier runs fairly soon, sometime next week I think.',
      confirmedText:
        'Dr Chen confirmed their first large model batch starts next Tuesday morning, so I would love alerts active before then.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-recipient-list',
      intents: ['account_details', 'environment'],
      cues: ['who should receive', 'email list', 'recipients', 'who gets the alert', 'notify'],
      checking: 'Let me glance at my grant checklist note here.',
      text: 'Our finance partner wants to be copied alongside me on every spending alert, and she does not have an Azure portal login of her own.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-billing-agreement',
      intents: ['account_details', 'environment'],
      cues: ['agreement type', 'enterprise agreement', 'csp', 'billing account', 'offer type'],
      text: 'Oh, I would have no idea which kind of Azure billing agreement the institute signed. Central IT and procurement look after that.',
      whoKnows: 'our central IT administrator',
    },
    {
      id: 'uf-resource-details',
      intents: ['environment'],
      cues: ['vm size', 'which resources', 'sku', 'compute cluster', 'automation runbook'],
      text: 'I could not tell you the technical sizes of the machines the researchers run; I just track the overall monthly total.',
      whoKnows: 'our lead researcher',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-grant-tea',
      text: 'We celebrated getting this research grant with homemade lemon cake in the seminar room last Friday.',
    },
    {
      id: 'if-parking',
      text: 'They are resurfacing the north car park this week, so everyone is walking twenty minutes from the train station.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-two-thresholds-and-finance',
      importance: 'important',
      label: 'Wants halfway and near-ceiling alerts for two people',
      statement:
        'Ideally I want two warnings each month: an early heads-up halfway through our monthly allowance, and a firmer alert when we get close to the ceiling, sent to both me and my finance partner.',
      partialStatement: 'I want more than one warning point during the month.',
      revealWhen:
        'Asks what warning thresholds, alert levels, or recipients she has in mind for the monthly budget.',
      intents: ['expected_outcome', 'environment'],
      partialIntents: ['problem_description'],
      cues: [
        'threshold',
        'thresholds',
        'percentage',
        'how many alerts',
        'when do you want',
        'what level',
        'who should get',
        'recipients',
        'alert',
        'halfway',
        'ceiling',
      ],
      hint: 'I actually have two specific warning points in mind for me and my finance colleague.',
      minDifficulty: 'starter',
      statementTerse:
        'I want alerts halfway through our monthly allowance and near the ceiling, sent to me and my finance partner.',
      statementSimple:
        'I want two warnings each month: one halfway through our monthly allowance and another near the ceiling, sent to me and my finance partner.',
      missedConsequence:
        "Without asking about thresholds and recipients, the guidance misses setting multiple warning levels and adding her finance partner's notification address.",
      betterQuestion:
        'At what points in the month do you want warnings sent, and who should receive them?',
    },
    {
      id: 'hf-read-only-access',
      importance: 'critical',
      label: 'Currently holds only read-only subscription access',
      knowledge: 'after-checking',
      checking: 'Let me hover over my access role on the subscription page.',
      statement:
        'Aha — it says I currently only have read-only viewer access on this subscription, which explains why the create button was greyed out when I looked.',
      revealWhen:
        'Asks what access role or permissions she has on the Azure subscription, or why she could not click the create button.',
      intents: ['account_details', 'error_message', 'environment'],
      cues: [
        'role',
        'permission',
        'permissions',
        'access',
        'read-only',
        'reader',
        'contributor',
        'owner',
        'greyed out',
        'faded out',
        'who can create',
      ],
      hint: 'I wondered why that create button was faded out when I looked earlier.',
      minDifficulty: 'starter',
      statementTerse:
        'I only have read-only access on the subscription, so I cannot create budgets myself.',
      statementSimple:
        'My subscription role says read-only access. That explains why the create button was greyed out.',
      missedConsequence:
        'Walking Bethany through creation steps she does not have permission to perform wastes time instead of preparing a clean request for her IT administrator.',
      betterQuestion:
        'What access role do you currently have on the subscription, and do you have permission to create budgets yourself?',
    },
    {
      id: 'hf-thinks-alert-stops-resources',
      importance: 'critical',
      label: 'Unsure if budget alerts halt running resources',
      statement:
        'One key question: when we hit the limit, does a budget alert stop our machines automatically, or only send emails?',
      revealWhen:
        'Asks what she expects the budget alert to do when a limit is reached, or whether she has any worries or questions about overspending.',
      intents: ['expected_outcome', 'business_impact'],
      cues: [
        'stop',
        'shut down',
        'pause',
        'automatic',
        'automatically',
        'hard cap',
        'limit',
        'block spending',
        'what happens when',
        'expect it to do',
        'only email',
        'notify',
      ],
      hint: 'I was hoping a budget might also act like a strict spending cutoff for us.',
      minDifficulty: 'starter',
      statementTerse:
        'Does a budget alert stop resources automatically or just send notifications?',
      statementSimple:
        "I want to know whether a budget alert automatically stops the researchers' machines when we hit the limit, or if it only sends emails.",
      missedConsequence:
        'If Bethany assumes a budget automatically halts spend, the research pilot could accidentally exceed its grant while expecting an automatic shutoff.',
      betterQuestion:
        'When the spending limit is reached, are you expecting the alert just to send notifications, or to stop resources automatically?',
    },
    {
      id: 'hf-it-admin-quick-turnaround',
      importance: 'helpful',
      label: 'Central IT administrator responds quickly to exact specs',
      statement:
        'Our central IT administrator is very helpful when I send him a neat one-paragraph list of exact budget figures, alert percentages and email addresses, so he can either set it up for us or adjust my role.',
      revealWhen:
        'Asks who manages her subscription or how she normally works with IT to make changes in the meantime.',
      intents: ['workaround', 'account_details'],
      cues: [
        'it admin',
        'administrator',
        'who manages',
        'who can set',
        'in the meantime',
        'meantime',
        'request',
        'help set it up',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Our IT administrator sets things up quickly if I send the monthly figure, warning points and recipient emails.',
      statementSimple:
        'Our central IT administrator is very helpful if I send him a short list with the monthly amount, warning points and recipient emails.',
      missedConsequence:
        'Missing how easily IT can act on a neat spec leaves Bethany unsure how to move forward without waiting for elevated permissions.',
      betterQuestion:
        'How does your central IT administrator prefer to receive a request to create the budget or adjust your permissions?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-budget-hard-cap',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I thought setting a monthly budget automatically pauses Azure spend so we cannot go over.',
      truth:
        'A standard Azure Cost Management budget sends notifications when thresholds are crossed rather than automatically stopping running resources; stopping workloads requires separate automation or manual review with IT.',
    },
  ],

  curveballs: [
    {
      id: 'cb-confused-by-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Oh... right... goodness, hang on a second...',
      followUp:
        'Sorry, I got a little tangled up with those Azure terms! Could you explain that bit again in everyday words?',
      expectedResponse:
        'Pause warmly, drop any technical terms like RBAC or action groups, restate the concept in plain everyday language, and check that it feels clear.',
      minDifficulty: 'standard',
      effects: { patience: -2 },
    },
    {
      id: 'cb-guarantee-no-overspend',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'So if we get these two alerts set up properly, can I promise our grant committee we definitely cannot go over budget this month?',
      followUp: 'I would love to put that guarantee in my Friday note to finance.',
      expectedResponse:
        'Clarify kindly and honestly that spending alerts provide early warnings rather than a hard shutoff, so she should pair alerts with a clear team agreement on checking usage when the first warning arrives.',
      minDifficulty: 'standard',
      effects: { temperature: 3, trust: -3 },
    },
  ],
  allowedCurveballs: ['go-silent', 'unsupported-guarantee', 'deadline'],

  expectedDiscoveryAreas: [
    'Warning thresholds and who should receive alerts',
    'Her current access role on the Azure subscription',
    'Whether she expects alerts to stop resources or just notify',
    'How to work with her IT administrator to put it in place',
    'When heavier pilot usage begins',
  ],
  successCriteria: [
    'Greets Bethany warmly, lets her share naturally, and steers gently with one plain question at a time.',
    'Discovers she wants halfway and near-ceiling alerts for herself and her finance partner, holds read-only access, and wonders if alerts automatically stop resources.',
    'Explains clearly in everyday words that spending alerts notify rather than automatically shut down workloads, and avoids unexplained Azure jargon.',
    'Helps her prepare a clear, practical request for her IT administrator in the meantime.',
    'Summarises the plan plainly and agrees when she will hear back if she has follow-up questions.',
  ],
  coachingFocus: ['clarity', 'opening-rapport', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses warm, plain language free of unexplained jargon (avoiding terms like RBAC or action groups without explaining) and checks understanding.',
      'Turns her chatty context into a short, clear summary she can pass straight to IT.',
    ],
    accountable: [
      'Takes ownership of the advisory query, is honest that alerts notify rather than hard-cap spend, and confirms next steps and follow-up.',
    ],
    resourceful: [
      'Checks her access role early, gathers her threshold and recipient needs, and shapes a crisp handoff note for her IT administrator.',
    ],
    empathetic: [
      'Stays patient and encouraging with a talkative novice rather than cutting her off abruptly.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Walking through portal setup clicks step by step before discovering she only has read-only access.',
    'Using unexplained cloud jargon such as RBAC, Contributor scope, or webhook action groups.',
    'Failing to correct the belief that a budget alert automatically shuts down running resources.',
    'Cutting across her friendly stories impatiently instead of steering gently.',
  ],
  goodBehaviours: [
    'Welcoming her warmly and asking one simple question at a time about her goals and current access.',
    'Spotting why the create button was greyed out (read-only access) early in the conversation.',
    'Explaining plainly that budget alerts act like early warning alarms rather than an automatic off switch.',
    'Helping her pull together the exact details (monthly figure, two warning points, two recipients) for her IT administrator.',
  ],
  expectedOutcome:
    'Bethany understands in plain words how monthly spending alerts work, knows they notify rather than stop resources automatically, has a clear note ready for her IT administrator in the meantime, and knows when she will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Bethany wants monthly Azure Cost Management alerts halfway through the allowance and near the ceiling sent to her and her finance partner. She currently only holds read-only access on the subscription (explaining the greyed-out button), and she wonders whether budget alerts stop resources automatically or just send notifications. She is calm, novice and talkative. A strong call steers gently with plain questions, catches her read-only role and hard-cap misconception, explains plainly without jargon, helps shape a neat spec for her IT admin, and agrees a clear follow-up.',
} satisfies ScenarioInput;

export default scenario;
