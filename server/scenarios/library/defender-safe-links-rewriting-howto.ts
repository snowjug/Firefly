import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter how-to scenario (first contact). Everything here is fictional: people, organisation and
// case. Defender for Office 365 is a real product, so the scenario describes only what the customer
// sees and was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): the
// company IT team switched on automatic link protection across Nod Publishers on Monday morning
// without sending a notice to staff. Every incoming message from outside now wraps web addresses
// through a checking address before opening them. Farida's colleagues on the operations desk see
// the exact same long links in their inboxes, and when she hovered over a trusted courier link it
// still took her to the normal courier parcel page. Nothing indicates her mailbox was hacked.
//
// Farida is anxious, novice and speaks English as a second language with careful, plain phrasing.
// A strong call reassures her gently without dismissing her worry, asks calm simple questions one
// at a time, explains what link checking means in plain everyday words without jargon, checks her
// understanding, avoids guaranteeing her inbox is completely safe without verification, and agrees
// what she should check with her IT team and when she will hear back.

const scenario = {
  id: 'defender-safe-links-rewriting-howto',
  version: 1,
  title: 'Web links inside supplier emails look long and unfamiliar',
  shortTitle: 'Unfamiliar web links in emails',
  listSummary:
    'An operations clerk worries that long web links inside supplier emails mean her inbox was hacked.',
  summary:
    'Advisory foundation call. Farida Al-Rashid at Nod Publishers notices long, unfamiliar web links inside incoming supplier emails and fears her inbox was compromised. She is anxious and speaks English carefully as a second language. Practise gentle reassurance, plain language explanations, and paced discovery.',
  tags: ['advisory', 'foundation', 'how-to', 'safe links', 'plain language', 'reassurance'],
  estimatedMinutes: 9,

  product: { id: 'defender-office-365', area: 'Safe Links' },
  caseReference: 'SIM-510034',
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
  startingTemperature: 'anxious',
  proficiency: 'novice',
  style: 'non-native',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Farida Al-Rashid',
    speaker: 'female',
    role: 'Operations Clerk',
    organisation: 'Nod Publishers',
    background:
      'Farida tracks book print orders, couriers and supplier deliveries at a publishing house. She uses email all day and takes security warnings seriously because her manager reminded staff to stay careful with suspicious links. She does not work in IT and prefers simple explanations.',
    voice:
      'Polite, anxious and careful with her words. Speaks in clear, measured sentences without slang or contractions. Asks for confirmation when a term is unfamiliar, and calms down noticeably when someone listens patiently and explains one idea at a time.',
  },
  environment: {
    details: [
      'Farida reads work email in Outlook on her office desktop computer every weekday.',
      'She receives order updates, shipping notices and delivery tracking links from regular printing and courier suppliers.',
      'A small IT team at Nod Publishers manages company email settings and security controls.',
      'Staff were reminded last month to be careful before clicking strange links in email.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Only Farida has raised the question so far.' },
    medium: {
      count: 6,
      summary: 'Six clerks on the operations desk who are hesitant to open delivery links.',
    },
    high: {
      count: 35,
      summary:
        'About thirty-five staff across operations and customer orders pausing supplier work.',
    },
  },
  customerObjective:
    'Understand in plain words why supplier links look strange, check whether her inbox is safe, and know if she can open delivery notices normally.',
  customerExpectation:
    'Someone patient who explains in plain words what is going on, takes charge of the question, tells her what to do in the meantime, and says when she will hear back.',
  desiredOutcome:
    'Farida understands in plain words why incoming links look different, knows what to check in the meantime before clicking, and knows who will follow up and when she will hear back.',
  previousTroubleshooting: [
    'Farida closed Outlook and opened it again to see if the strange links disappeared. They stayed the same.',
    'Farida avoided clicking most supplier links today until she could ask support.',
  ],
  recentChanges: [
    'Farida has not installed any new programs or changed her email password this week.',
  ],

  publicBrief: {
    issue:
      'Farida sees long, unfamiliar web links inside supplier emails and worries her inbox was compromised.',
    impact: {
      low: 'One clerk is hesitant to open routine supplier notices until she understands them.',
      medium: 'Several operations clerks are holding off on opening supplier delivery updates.',
      high: 'Dozens of staff are pausing supplier tracking work over worries about account safety.',
    },
    objective:
      'Reassure her calmly, discover what she sees in plain questions, and explain next steps clearly.',
    knownContext:
      'Farida Al-Rashid is an operations clerk at Nod Publishers. She is anxious, non-technical and prefers clear, unhurried English.',
    environment:
      'She reads supplier emails on a work desktop computer. Company IT manages email protection settings.',
  },
  brief: {
    situation:
      'An operations clerk is calling because web links inside incoming supplier emails suddenly look long and unfamiliar. She is worried her mailbox was hacked and wants to understand what is happening.',
    goal: 'Reassure her without rushing, ask simple questions one at a time, explain clearly in everyday words, and agree what she should do next and when she will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her inbox or company email settings in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'The web links inside my supplier emails look very long and strange today, and I am worried someone broke into my inbox.',
  impactVariants: {
    low: {
      summary:
        'Nothing has broken yet, but I am nervous about clicking anything until I understand what this is.',
      detail:
        'I only have a few parcel tracking notices waiting today. I do not want to click a bad link and cause a security problem for the office.',
      deadline:
        'There is no urgent rush, though I would like to check my deliveries this afternoon.',
    },
    medium: {
      summary:
        'Several of us on the operations desk are holding back on opening supplier delivery links.',
      detail:
        'Six people on my desk handle print shipments and courier updates. Nobody wants to click anything until we are sure it is safe.',
      deadline: 'We have delivery confirmations to log before the warehouse closes today.',
    },
    high: {
      summary:
        'Many staff across operations and customer orders have stopped opening supplier emails because they fear a breach.',
      detail:
        'About thirty-five people handle book orders and shipping updates. People are asking whether we should stop using email altogether.',
      deadline: 'Our afternoon dispatch list depends on those shipping confirmations.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling again about the long strange links in my supplier emails. Nobody contacted me after my first call, and I am still unsure what to do.',
      brief:
        'Farida called earlier about unfamiliar web links in supplier emails and has not received a follow-up.',
    },
    escalated: {
      opening:
        'This is my second time calling about the strange links in my work emails. I still do not have a clear answer and I remain worried.',
      brief:
        'Farida has contacted support more than once about rewritten links in her inbox and still feels uncertain.',
    },
    closure: {
      opening:
        'I am calling back about the long links in my emails. Everything makes much more sense now, and I wanted to check one last thing before you close my case.',
      brief:
        'Farida expects confirmation before closing the case and wants to be sure what to do if she sees a truly suspicious link later.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Farida reported seeing unfamiliar long web links in incoming supplier messages and asked if her inbox was compromised.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-long-links',
      text: 'When I hover over a supplier link, the address looks very long and starts with an unfamiliar word.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'Usually I recognise the supplier name straight away, so the longer address worried me.',
      simple:
        'When I point at a link in a supplier email, the address is very long and does not start with the supplier name.',
    },
    {
      id: 'kf-links-understood',
      text: 'I feel much calmer now that I know why the links look longer, and I have been opening my normal courier updates.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple:
        'I feel much calmer now. I understand why the links look longer, and my normal courier updates open fine.',
    },
    {
      id: 'kf-email-setup',
      text: 'I read these emails in Outlook on my office computer, mostly from our regular printers and couriers.',
      intents: ['environment', 'problem_description'],
      simple:
        'I read these emails in Outlook on my office computer. They come from our regular printers and couriers.',
    },
    {
      id: 'kf-already-tried',
      text: 'I closed Outlook and opened it again, and I waited before clicking the other links.',
      intents: ['already_tried'],
      simple: 'I closed Outlook and opened it again. I waited before clicking the other links.',
    },
    {
      id: 'kf-outcome',
      text: 'I want to understand in simple words why the links look like this and whether my inbox is safe.',
      intents: ['expected_outcome'],
      simple:
        'I want a simple explanation of why the links look like this and whether my inbox is safe.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-first-noticed',
      intents: ['timing_onset'],
      text: 'I think I first noticed it near the start of this week, maybe a day or two ago.',
      confirmedText:
        'Now that I look at my inbox dates, every message from Monday morning onward shows the longer links, while Friday messages look normal.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-internal-emails',
      intents: ['reproducibility', 'environment'],
      cues: ['internal', 'inside the company', 'from colleagues', 'every email', 'all emails'],
      checking: 'Please wait a moment while I check an email from my manager.',
      text: 'Messages sent from inside our company do not show the strange longer address, only emails arriving from outside.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-security-policy',
      intents: ['environment', 'account_details'],
      cues: ['policy', 'defender', 'safe links', 'admin', 'tenant', 'security settings', 'licence'],
      text: 'I do not know what security settings or policies our company uses. Our IT team looks after all of that.',
      whoKnows: 'our IT team',
    },
    {
      id: 'uf-signin-logs',
      intents: ['account_details', 'reproducibility'],
      cues: ['sign-in', 'login history', 'audit', 'activity log', 'other devices', 'compromised'],
      text: 'I do not know how to check sign-in history or account activity. I only use my office computer.',
      whoKnows: 'our IT team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-book-launch',
      text: 'We have a big autumn cookbook printing next month, so my desk is covered in paper proofs.',
    },
    {
      id: 'if-training',
      text: 'Last month we watched a short office video about staying alert for fake emails.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-it-enabled-protection',
      importance: 'critical',
      label: 'IT switched on link protection Monday',
      statement:
        'I asked someone from IT in the corridor earlier, and she mentioned they switched on automatic link checking across the whole company on Monday morning without emailing staff first.',
      partialStatement:
        'Someone in the office mentioned IT changed a security feature earlier this week, though no announcement went out.',
      revealWhen:
        'Asks whether the company IT team made any recent changes, turned on a new security feature, or sent any notice around the time this started.',
      intents: ['recent_changes'],
      partialIntents: ['timing_onset'],
      cues: [
        'change',
        'changed',
        'it team',
        'turned on',
        'switched on',
        'enabled',
        'new feature',
        'security update',
        'announcement',
        'notice',
        'monday',
        'recent',
      ],
      hint: 'I did hear a quick comment in the corridor that IT turned something on this week.',
      minDifficulty: 'starter',
      statementTerse:
        'IT switched on company link checking on Monday morning without telling staff.',
      statementSimple:
        'Someone in IT told me they turned on automatic link checking for the whole company on Monday morning. They did not send a notice to staff.',
      missedConsequence:
        'Without knowing IT recently enabled link protection, Farida stays afraid that an attacker altered her mailbox rather than an expected company security control.',
      betterQuestion:
        'Did your IT team mention turning on any new email security feature around Monday?',
    },
    {
      id: 'hf-colleagues-same-links',
      importance: 'important',
      label: 'Colleagues see identical wrapped addresses',
      statement:
        'Two colleagues sitting beside me checked their inboxes when I asked, and they see the exact same longer format on their outside emails too.',
      byImpact: {
        medium: {
          statement:
            'All six people on my desk checked their inboxes, and everyone sees the exact same longer format on outside emails.',
          statementTerse: 'All six clerks on my desk see the same longer format on outside emails.',
          statementSimple:
            'All six people on my desk checked their inboxes. Everyone sees the exact same longer format on outside emails.',
        },
        high: {
          statement:
            'Staff in both our operations and order desks checked their inboxes, and everyone sees the exact same longer format on outside emails.',
          statementTerse: 'Staff across both teams see the same longer format on outside emails.',
          statementSimple:
            'Staff in both our operations and order desks checked their inboxes. Everyone sees the exact same longer format on outside emails.',
        },
      },
      revealWhen:
        'Asks whether anyone else at the company sees the same links, or whether it is only in her mailbox.',
      intents: ['affected_scope'],
      cues: [
        'anyone else',
        'colleagues',
        'other people',
        'only you',
        'just you',
        'just your inbox',
        'whole team',
        'same thing',
        'who else',
      ],
      hint: 'I am actually not the only person in the office seeing this format.',
      minDifficulty: 'starter',
      statementTerse: 'Two colleagues beside me see the exact same longer format in their inboxes.',
      statementSimple:
        'Two colleagues sitting near me checked their email. They see the exact same longer format in their inboxes too.',
      missedConsequence:
        'If the engineer does not check scope across colleagues, the call stays focused on a single compromised mailbox instead of a company-wide feature.',
      betterQuestion:
        'Do any of your colleagues see the exact same kind of links in their supplier emails?',
    },
    {
      id: 'hf-trusted-courier-normal',
      importance: 'important',
      label: 'Trusted courier destination still opens normally',
      statement:
        'I tested one courier parcel link earlier after checking the real address at the end, and it opened the normal tracking page.',
      revealWhen:
        'Asks what happened if she hovered carefully over a link or tried opening one trusted link, or whether any suspicious page or password prompt appeared.',
      intents: ['reproducibility', 'already_tried', 'error_message'],
      cues: [
        'hover',
        'clicked',
        'tried opening',
        'what happens when',
        'where does it go',
        'destination',
        'courier',
        'password',
        'sign-in',
        'opened',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'I tested one main courier notice. It opened the normal tracking page with no password box.',
      statementSimple:
        'I tested one parcel link from our regular courier. It opened the normal tracking page and did not ask for my password.',
      missedConsequence:
        'The engineer misses reassuring evidence that the link still lands on the genuine destination without asking for credentials.',
      betterQuestion:
        'Did you try hovering carefully or opening one trusted link, and where did it take you?',
    },
    {
      id: 'hf-no-unusual-sent-mail',
      importance: 'helpful',
      label: 'Sent items and alerts look completely normal',
      knowledge: 'after-checking',
      checking: 'Let me open my Sent Items folder for a second to check.',
      statement:
        'There are no strange messages in my Sent Items folder, and I have not received any unexpected sign-in alerts on my phone.',
      revealWhen:
        'Asks whether she has noticed any other signs of account compromise, such as unfamiliar sent emails or unexpected sign-in prompts.',
      intents: ['error_message', 'account_details', 'reproducibility'],
      cues: [
        'sent items',
        'sent folder',
        'strange emails',
        'sign-in alert',
        'sign-in prompt',
        'other signs',
        'suspicious activity',
        'unusual activity',
      ],
      minDifficulty: 'standard',
      statementTerse: 'Sent Items looks normal and I have had no odd sign-in alerts.',
      statementSimple:
        'My Sent Items folder looks completely normal. I have not seen any strange sign-in alerts on my phone.',
      missedConsequence:
        'Missing a quick check for real compromise signs leaves Farida wondering whether something else is quietly wrong with her account.',
      betterQuestion:
        'Have you noticed any unfamiliar messages in your Sent Items folder or any unexpected sign-in prompts?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-inbox-hacked',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I think a hacker got into my inbox and changed my supplier links to steal my password.',
      truth:
        'In this story nothing points to a compromised inbox; IT enabled company-wide link checking on Monday morning, which wraps incoming web addresses for safety.',
    },
  ],

  curveballs: [
    {
      id: 'cb-lost-on-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Oh... I see. Wait, excuse me...',
      followUp:
        'I am sorry, I did not understand those technical words. Could you explain again in simpler English?',
      expectedResponse:
        'Pause kindly, apologise for making it unclear, and restate the explanation in short everyday sentences, checking that it makes sense before moving on.',
      minDifficulty: 'standard',
      effects: { patience: -2, temperature: 3 },
    },
    {
      id: 'cb-guarantee-safe',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'So can you promise me one hundred percent that my account is not hacked and every link in my inbox is safe to click?',
      followUp: 'I just want you to tell me for sure that nothing bad can happen if I click.',
      expectedResponse:
        'Be honest that you cannot inspect her mailbox or promise every email is safe, explain clearly how company link checking helps, and give practical habits plus a quick confirmation with her IT team.',
      minDifficulty: 'standard',
      effects: { temperature: 4, trust: -4 },
    },
  ],
  allowedCurveballs: ['go-silent', 'unsupported-guarantee', 'previous-bad-experience'],

  expectedDiscoveryAreas: [
    'What looks different about the links',
    'When the change first appeared',
    'Whether colleagues see the same format',
    'Whether IT enabled any recent security change',
    'Whether any signs of compromise exist',
  ],
  successCriteria: [
    'Greets Farida warmly, acknowledges her caution as good security sense, and asks one clear question at a time.',
    'Discovers that colleagues see the same wrapped links, IT turned on link protection on Monday, and a trusted courier link still opened normally.',
    'Explains in plain everyday words why link checking makes addresses look longer, avoiding unexplained technical jargon.',
    'Checks understanding gently and avoids promising that every email is safe without verification.',
    'Agrees a simple check with her IT team in the meantime and confirms when she will hear back.',
  ],
  coachingFocus: ['clarity', 'opening-rapport', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses plain, unhurried sentences without unexplained jargon and checks that Farida follows each point.',
      'Recaps what she described in simple words so she knows she was understood.',
    ],
    accountable: [
      'Takes ownership of the inquiry, avoids making guarantees you cannot verify, and agrees when she will hear back.',
    ],
    resourceful: [
      'Scopes by timing, colleagues, and recent IT changes to distinguish a security feature from an account breach.',
      'Suggests practical everyday steps in the meantime, such as verifying with IT and staying cautious with unexpected senders.',
    ],
    empathetic: [
      'Validates her anxiety and praises her careful instinct to check before clicking unfamiliar links.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using unexplained security jargon such as URL rewriting, time-of-click detonation, or phishing telemetry.',
    'Brushing off her fear by saying it is nothing to worry about without explaining why the links look different.',
    'Promising unconditionally that her mailbox is completely safe and that every wrapped link can be trusted.',
    'Asking several complex questions in one breath so she feels rushed or embarrassed.',
  ],
  goodBehaviours: [
    'Thanking her for pausing and checking rather than clicking uncertain links.',
    'Asking whether colleagues see the same thing and whether IT mentioned any new security setting this week.',
    'Explaining link checking like a safety gate that checks a web address before opening the real page.',
    'Checking whether the explanation is clear and offering a simple confirmation step with IT.',
  ],
  expectedOutcome:
    'Farida feels reassured, understands in plain words that company link checking likely explains the longer addresses, knows safe habits in the meantime, and knows what happens next and when she will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): IT switched on automatic link protection across Nod Publishers on Monday morning without informing staff. Colleagues see the same wrapped links on external mail, internal mail looks unchanged, and a trusted courier link opened normally. Farida is anxious, novice and speaks English as a second language. A strong call praises her caution, asks paced plain questions, discovers the scope and Monday IT change, explains link protection in simple words without jargon, avoids absolute safety promises, and agrees next steps.',
} satisfies ScenarioInput;

export default scenario;
