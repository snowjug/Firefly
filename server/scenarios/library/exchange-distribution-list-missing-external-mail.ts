import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (first contact), with a non-native English speaker. Everything here is
// fictional: people, organisation and case. Exchange Online is a real product, so the scenario
// describes only what the customer sees and was told, never how distribution groups route mail.
//
// Case context in the story (hidden from the trainee, not confirmed on the call): staff test
// messages sent from inside the company reach everyone in the returns group normally, while
// messages from outside shoppers never arrive. The IT team recreated the returns group last week
// during a rename and did not tick the setting that allows outside senders. Two regular shoppers
// phoned in to say they received a rejection notice saying delivery to that address is restricted.
// Staff can ask urgent shoppers to write to a backup team inbox while the group is fixed.
//
// Ananya is anxious, polite and speaks English as a second language. A strong call uses plain,
// unhurried sentences, scopes internal versus external delivery and recent group changes, checks
// what shoppers saw, takes ownership and agrees an interim step and a clear time to hear back.

const scenario = {
  id: 'exchange-distribution-list-missing-external-mail',
  version: 1,
  title: 'Customer emails to returns distribution group never arrive',
  shortTitle: 'Returns group missing customer emails',
  listSummary:
    'A retail support lead says customer emails to the returns group never reach her team.',
  summary:
    'Ananya Krishnan leads customer support at Contoso Retail. In this Sev B core case, customer enquiries sent to the returns distribution group are not reaching her team. English is her second language, and she is worried about missed orders. Practise clear plain-language scoping, empathy and ownership.',
  tags: ['distribution group', 'mail flow', 'non-native speaker', 'Sev B', 'standard'],
  estimatedMinutes: 11,

  product: { id: 'exchange-online', area: 'Distribution groups' },
  caseReference: 'SIM-510012',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'policy-security',
  impact: 'medium',
  startingTemperature: 'anxious',
  proficiency: 'intermediate',
  style: 'non-native',
  callStage: 'first-contact',
  difficulty: 'standard',

  persona: {
    name: 'Ananya Krishnan',
    speaker: 'female',
    role: 'Customer Support Lead',
    organisation: 'Contoso Retail',
    background:
      'Ananya leads the online returns desk at Contoso Retail. She handles customer orders and refunds all day and knows Outlook well, but she does not administer Exchange Online. English is her second language, and she speaks carefully. She takes missed customer replies personally and worries about unhappy shoppers.',
    voice:
      'Polite, clear and anxious. Uses simple everyday words without contractions or idioms, and asks the engineer to explain unfamiliar terms. Softens when the engineer speaks calmly, takes charge and gives her a clear time to hear back.',
  },
  environment: {
    details: [
      'Contoso Retail uses Exchange Online for staff email and shared customer contact addresses.',
      'Shoppers send parcel return questions to a shared returns distribution group that forwards messages to the support team.',
      'Ananya and her team read incoming mail in Outlook on company laptops.',
      'A central IT administrator manages company email groups. Ananya does not have administrator access.',
    ],
  },
  affectedUsers: {
    low: { count: 2, summary: 'Two support agents monitoring the returns desk today.' },
    medium: {
      count: 8,
      summary: 'Eight customer support agents on the returns desk waiting on shopper messages.',
    },
    high: {
      count: 25,
      summary:
        'Twenty-five support and warehouse staff during a seasonal sale, with shopper replies missing.',
    },
  },
  customerObjective:
    'Find out why shopper messages to the returns group are not arriving and get customer mail reaching her team again.',
  customerExpectation:
    'Someone who explains in plain words what might be happening, takes charge as an owner, tells her what to do in the meantime, and says when she will hear back.',
  desiredOutcome:
    'Ananya understands in plain words what will be checked, knows who takes charge of her case, has a practical option in the meantime, and knows when she will hear back.',
  previousTroubleshooting: [
    'Ananya checked the junk folders on two team laptops and found no shopper messages there.',
    'Ananya asked her colleagues to restart Outlook and check whether their own mailboxes were full.',
  ],
  recentChanges: [
    'Ananya noticed the support team inbox grew unusually quiet at the start of this week.',
  ],

  publicBrief: {
    issue:
      'Customer enquiries sent to the returns distribution group are missing and never reach staff.',
    impact: {
      low: 'A small desk is missing a few shopper messages, with time to reply.',
      medium:
        'The returns team is missing customer enquiries, and refund requests are falling behind.',
      high: 'A busy sale returns desk is missing customer mail, and complaints are rising fast.',
    },
    objective:
      'Use clear plain language, scope what is affected, take ownership and agree next steps.',
    knownContext:
      'Ananya Krishnan leads customer support at Contoso Retail. English is her second language, and she is worried about missed customer replies.',
    environment:
      'Contoso Retail uses Exchange Online with a returns distribution group forwarding mail to support staff in Outlook.',
  },
  brief: {
    situation:
      'A customer support lead is calling because customer enquiries sent to the company returns distribution group are not reaching her team. English is her second language, and she is anxious about missed orders.',
    goal: 'Speak simply, ask focused questions to uncover the delivery pattern and any recent changes, take ownership, and agree what happens next and when she will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her mail setup in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Customer enquiries sent to our returns distribution group are not arriving for anyone on my team.',
  impactVariants: {
    low: {
      summary: 'Only two of us are on the desk today, so it is manageable, but I am still worried.',
      detail:
        'Two of us are covering returns today. We have missed only a few enquiries so far, yet I do not want customers to think we ignored them.',
      deadline: 'I would like to sort this out within a day or two if possible.',
    },
    medium: {
      summary: 'Eight of us on the returns desk are missing shopper messages and refund requests.',
      detail:
        'All eight agents on the returns team have had zero customer messages through that group since Monday. Shoppers are now phoning in to ask why nobody replied.',
      deadline: 'I need a clear plan today so our team can catch up on refund requests.',
    },
    high: {
      summary: 'We are in a big seasonal sale and twenty-five staff are missing shopper enquiries.',
      detail:
        'Twenty-five support and warehouse staff rely on that returns group during our seasonal sale. Complaints are building because shoppers cannot reach us by email.',
      deadline: 'Our retail director expects an update before the afternoon handover.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I called yesterday about shopper messages not reaching our returns group, and I have not had any update yet.',
      brief:
        'Ananya called yesterday because customer emails to the returns group were not arriving. A case was logged and she has had no update.',
    },
    escalated: {
      opening:
        'This is my second call about our returns group missing customer emails, and my team still has no clear owner or answer.',
      brief:
        'Ananya has contacted support before about missing customer emails to the returns group. The issue continues and she wants clear ownership.',
    },
    closure: {
      opening:
        'I am calling to confirm that shopper messages are arriving in our returns group again before we close this case.',
      brief:
        'Ananya expects to confirm that external customer emails now reach the returns group and to understand what was adjusted.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday afternoon',
      summary:
        'Ananya reported that customer emails to the returns distribution group were not reaching her team. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-no-customer-mail',
      text: 'Messages from shoppers to the returns group address do not show up in Outlook for anyone on my team.',
      intents: ['problem_description'],
      elaboration:
        'We normally receive dozens of return enquiries every morning, and suddenly the inbox has none from shoppers.',
      simple: 'Messages from shoppers to the returns group do not arrive for anyone on my team.',
    },
    {
      id: 'kf-own-mailboxes-fine',
      text: 'Our personal work mailboxes still receive ordinary messages without any trouble.',
      intents: ['affected_scope', 'environment'],
      cues: [
        'personal mailbox',
        'own email',
        'direct email',
        'other email',
        'individual',
        'still working',
      ],
      simple: 'Our own work mailboxes still receive normal email without trouble.',
    },
    {
      id: 'kf-checked-junk',
      text: 'I already checked our junk folders and restarted Outlook on two laptops, and nothing appeared.',
      intents: ['already_tried'],
      simple: 'I checked our junk folders and restarted Outlook. Nothing appeared.',
    },
    {
      id: 'kf-no-admin',
      text: 'Our central IT team manages all email groups. I only lead the customer support desk.',
      intents: ['account_details'],
      cues: ['who manages', 'who looks after', 'administrator', 'admin', 'it team', 'permissions'],
      simple: 'Our IT team manages email groups. I lead customer support.',
    },
    {
      id: 'kf-want-clear-plan',
      text: 'I want customer enquiries to reach my team again, and I want someone to explain the next step in simple words.',
      intents: ['expected_outcome'],
      simple: 'I want shopper messages to arrive again, and I want a clear plan in simple words.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-noticed',
      intents: ['timing_onset'],
      text: 'We first realised it early this week, maybe Monday or Tuesday morning.',
      confirmedText:
        'Looking at our phone log, the first shopper complained about a missing email on Monday morning.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-membership-list',
      intents: ['affected_scope', 'account_details'],
      cues: ['member', 'members', 'who is in', 'list of people', 'in the group'],
      checking: 'Please wait one moment while I check the group list in my address book.',
      text: 'All eight names from my support team are still listed inside the returns group.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-mail-trace',
      intents: ['error_message', 'reproducibility'],
      cues: ['message trace', 'mail trace', 'server logs', 'delivery log', 'transport'],
      text: 'I cannot see any delivery logs or server traces. Only our IT administrator can check those.',
      whoKnows: 'our IT administrator',
    },
    {
      id: 'uf-group-settings',
      intents: ['environment', 'account_details'],
      cues: ['admin centre', 'admin center', 'group setting', 'policy setting', 'connector'],
      text: 'I do not have access to the Exchange admin pages, so I cannot read the group settings myself.',
      whoKnows: 'our IT administrator',
    },
    {
      id: 'uf-exact-shopper-count',
      intents: ['affected_scope', 'business_impact'],
      cues: ['how many customers', 'how many shoppers', 'exact number of emails'],
      text: 'I do not know the exact number of shoppers affected because their messages never reached us.',
      whoKnows: 'our IT administrator after checking delivery records',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-packaging-change',
      text: 'Our warehouse switched to cardboard return bags last month, so shoppers have been asking more questions.',
    },
    {
      id: 'if-new-headsets',
      text: 'The support desk also got new office chairs yesterday, which took half the morning to set up.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-internal-tests-arrive',
      importance: 'critical',
      label: 'Internal staff test emails still deliver normally',
      statement:
        'When I sent a test email from my own company mailbox to the returns group this morning, every colleague on the desk received it straight away. Only emails from outside the company disappear.',
      partialStatement: 'Actually, one test message did come through when a colleague tried it.',
      revealWhen:
        'Asks whether messages sent from inside the company reach the group, or whether the problem affects all senders or only external senders.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['already_tried'],
      cues: [
        'internal',
        'inside the company',
        'from inside',
        'external',
        'outside',
        'test email',
        'test message',
        'colleague send',
        'staff send',
        'every sender',
        'all senders',
      ],
      hint: 'Messages from colleagues inside our company do not seem to have the same trouble.',
      minDifficulty: 'starter',
      statementTerse: 'Internal staff test emails deliver fine. Only outside senders fail.',
      statementSimple:
        'When I sent a test email from inside the company, my team received it at once. Only emails from outside the company do not arrive.',
      missedConsequence:
        'Without knowing internal delivery works, the engineer treats the whole group as broken instead of narrowing the check to outside senders.',
      betterQuestion:
        'If someone inside your company sends a test email to that group, does your team receive it?',
    },
    {
      id: 'hf-recreated-during-rename',
      importance: 'critical',
      label: 'Group recreated during rename omitting outside senders',
      statement:
        'Our IT administrator recreated the returns group last week while renaming several department groups. He mentioned later that he might not have ticked the box allowing senders from outside the company.',
      revealWhen:
        'Asks whether anything changed on the distribution group recently, such as a rename, recreation or settings update.',
      intents: ['recent_changes'],
      cues: [
        'change',
        'changed',
        'renamed',
        'rename',
        'recreated',
        'new group',
        'updated',
        'modified',
        'last week',
        'before monday',
        'setting',
      ],
      hint: 'Our IT team did some tidy-up work on our email groups last week.',
      minDifficulty: 'starter',
      statementTerse:
        'IT recreated the group during a rename last week and may have left external senders unticked.',
      statementSimple:
        'Our IT team made the returns group again last week during a rename. They may not have turned on email from outside the company.',
      missedConsequence:
        'The recent recreation and unticked outside-sender option are missed, leaving the root trigger undiscovered.',
      betterQuestion:
        'Were any changes made to that distribution group recently, such as renaming or recreating it?',
    },
    {
      id: 'hf-customer-bounce-restricted',
      importance: 'important',
      label: 'Shoppers receive a bounce stating delivery is restricted',
      knowledge: 'after-checking',
      checking: 'One moment please, I wrote down the wording from a shopper phone call.',
      statement:
        'Two regular shoppers phoned our desk and read out a bounce message they received. It said their message could not be delivered because delivery to that address is restricted.',
      revealWhen:
        'Asks whether customers receive a bounce or non-delivery error message, and what that notice says.',
      intents: ['error_message'],
      cues: [
        'bounce',
        'bounced',
        'error message',
        'non-delivery',
        'ndr',
        'rejection',
        'reply',
        'what did the customer see',
        'shoppers get',
        'message back',
      ],
      minDifficulty: 'starter',
      statementTerse: 'Two shoppers got a bounce saying delivery to that address is restricted.',
      statementSimple:
        'Two shoppers phoned us and read a bounce email. It said delivery to that address is restricted.',
      missedConsequence:
        'Without the bounce wording, the engineer cannot confirm the sender restriction pattern before guiding the administrator.',
      betterQuestion:
        'Have any customers mentioned getting a bounce email back, and what did it say?',
    },
    {
      id: 'hf-backup-inbox-workaround',
      importance: 'helpful',
      label: 'Backup support mailbox can take priority enquiries meanwhile',
      statement:
        'We still have an older general support mailbox that accepts outside emails fine, so we can ask urgent callers to write there while IT fixes the returns group.',
      revealWhen:
        'Asks whether the team has another email address or temporary way to receive urgent shopper enquiries in the meantime.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'temporary',
        'another address',
        'other mailbox',
        'backup',
        'meanwhile',
      ],
      minDifficulty: 'standard',
      statementTerse: 'Our general support mailbox still takes outside mail as a temporary backup.',
      statementSimple:
        'We have a general support mailbox that still accepts outside emails. Urgent shoppers can write there for now.',
      missedConsequence:
        'The team stays stalled waiting for the fix instead of routing urgent refund questions safely in the meantime.',
      betterQuestion:
        'Is there another mailbox that still receives outside emails so urgent shoppers can reach you meanwhile?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-spam-filter',
      statement:
        'I wondered if Microsoft blocked all emails from our shoppers as spam because we have more return requests this month.',
      truth:
        'Nothing indicates a spam block. Internal delivery works while outside senders receive a restriction bounce after the group was recreated during a rename.',
    },
  ],

  curveballs: [
    {
      id: 'cb-lost-in-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Sorry... I am not sure I followed that last part.',
      followUp: 'Could you please explain that again in simpler words?',
      expectedResponse:
        'Pause, thank her for saying so, and restate the explanation in short plain sentences without technical jargon.',
      minDifficulty: 'starter',
      effects: { patience: -2 },
    },
    {
      id: 'cb-refund-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Our refund promise says we reply within one working day, and we are already close to missing that for several shoppers. Can you guarantee it will work before five o clock?',
      followUp: 'So will our shoppers be able to email us again before five?',
      expectedResponse:
        'Acknowledge the refund promise empathetically, avoid guaranteeing a fix time, explain what depends on her IT administrator, offer an interim step and commit to a clear update time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -4 },
    },
  ],
  allowedCurveballs: ['go-silent', 'deadline', 'unsupported-guarantee', 'previous-bad-experience'],

  expectedDiscoveryAreas: [
    'What happens to internal versus outside senders',
    'Any bounce wording customers saw',
    'Recent group edits or renames',
    'Who administers email groups',
    'A temporary way to receive urgent enquiries',
  ],
  successCriteria: [
    'Speaks clearly in short plain sentences without jargon or idioms, and checks that Ananya understands.',
    'Discovers that internal test emails deliver normally while outside senders receive a restriction bounce.',
    'Uncovers that the group was recreated during a rename last week and outside senders may not be enabled.',
    'Takes ownership of the case and explains what her IT administrator will need to check.',
    'Agrees an interim option for urgent shoppers and a specific time for the next update without guaranteeing a fix time.',
  ],
  coachingFocus: ['clarity', 'scoping-discovery', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Uses plain, unhurried English without jargon and checks that Ananya follows each point.',
      'Summarises what was found and what happens next before ending the call.',
    ],
    accountable: [
      'Takes clear ownership, notes who needs to be involved from IT, and commits to a specific update time without making unsupported promises.',
    ],
    resourceful: [
      'Compares internal and outside delivery, asks about bounce messages and recent group changes, and explores a temporary mailbox option.',
    ],
    empathetic: [
      'Acknowledges her concern for waiting shoppers and reassures her calmly without rushing.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using mail-routing jargon or acronyms without explaining them in everyday words.',
    'Assuming a spam filter or Outlook fault before checking internal delivery and recent group changes.',
    'Promising that customer emails will be flowing again by a fixed hour without seeing the admin settings.',
    'Ending the call by telling her to ask IT with no follow-up commitment from support.',
  ],
  goodBehaviours: [
    'Keeping sentences short and clear, and inviting her to stop you if any word is unclear.',
    'Asking whether internal emails still reach the group and whether customers received a bounce message.',
    'Asking whether the group was edited, renamed or recreated recently.',
    'Suggesting a practical temporary inbox for urgent shoppers and agreeing a specific time to follow up.',
  ],
  expectedOutcome:
    'Ananya understands in plain words that the issue points to outside-sender delivery after last week’s group rename, knows what to share with her IT administrator, has a temporary option for urgent shoppers, and knows who owns her case and when she will hear back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): internal test messages to the returns distribution group deliver fine, while external shopper messages bounce with a restricted-delivery notice because the group was recreated during a rename last week without enabling outside senders. Ananya is anxious and a non-native English speaker. A strong call uses short plain sentences, checks understanding, scopes internal vs external delivery, bounce wording and recent changes, avoids blaming IT or promising a fix time, suggests a temporary inbox option and agrees a clear owner and update time.',
} satisfies ScenarioInput;

export default scenario;
