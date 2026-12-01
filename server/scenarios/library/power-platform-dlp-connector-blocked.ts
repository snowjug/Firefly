import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Power Platform, SharePoint and Outlook are real products, so the scenario describes only what the
// customer sees and was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Jude
// updated his shop-floor inspection Power App this morning to link SharePoint inspection lists with
// an external messaging connector that company data policy places in a blocked group. His earlier
// version of the app, which used only SharePoint and Outlook, still saves and runs smoothly on
// shop-floor tablets. Jude added the external messaging link himself and did not realise company
// rules require an administrator review before connecting outside tools. He planned to demo the
// alert feature to night-shift inspectors next week, so there is no disruption on the factory floor.
//
// Jude is calm, friendly, talkative and not technical about data policies. A strong call greets him
// warmly, steers his enthusiastic stories with one plain question at a time, uncovers what connector
// he added and that his earlier version still works, explains company data-policy boundaries in
// everyday words without lecturing, and agrees clear next steps and when he will hear back.

const scenario = {
  id: 'power-platform-dlp-connector-blocked',
  version: 1,
  title: 'Shop-floor inspection Power App blocked by data policy',
  shortTitle: 'Inspection app blocked by policy',
  listSummary:
    'A quality analyst says his new shop-floor inspection Power App is blocked from saving by a policy.',
  summary:
    'Jude Eze is a quality inspection analyst at Tailspin Manufacturing calling about a Sev C issue. His new shop-floor inspection Power App is blocked from saving because of a data-loss connector policy. He is calm, talkative and new to data policies. Practise warm pacing, plain-language discovery, non-jargon policy explanation and clear next steps.',
  tags: [
    'power platform',
    'data policy',
    'plain language',
    'sev-c',
    'foundation',
    'talkative customer',
  ],
  estimatedMinutes: 9,

  product: { id: 'power-platform', area: 'Data policies' },
  caseReference: 'SIM-510052',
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
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'talkative',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Jude Eze',
    speaker: 'male',
    role: 'Quality Inspection Analyst',
    organisation: 'Tailspin Manufacturing',
    background:
      'Jude tracks component checks and defect photos across a busy factory floor. He taught himself how to build helpful little apps for his team, enjoys talking through his ideas, and has never dealt with company data governance rules before.',
    voice:
      'Friendly, upbeat and chatty. Tells the whole backstory of why his inspectors love his app before answering the exact question, then laughs and says "sorry, got carried away". Responds warmly when someone listens kindly, uses everyday words and asks one clear question at a time.',
  },
  environment: {
    details: [
      'Tailspin Manufacturing quality inspectors use a Power App on shop-floor tablets to log daily part checks.',
      'Jude builds and updates the inspection app himself in the browser studio.',
      'Inspection logs are stored inside company Microsoft 365 tools managed by the central IT team.',
      'Central IT sets company-wide Power Platform data policies; factory analysts do not manage them.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Jude only, trying to save a new feature draft for his app.' },
    medium: {
      count: 8,
      summary: 'Eight quality inspectors waiting to trial the updated checklist.',
    },
    high: {
      count: 24,
      summary: 'Twenty-four inspectors across day and night factory shifts waiting on the upgrade.',
    },
  },
  customerObjective:
    'Understand in plain words why his updated inspection app will not save, and find out what he can do next without breaking company rules.',
  customerExpectation:
    'Someone friendly who takes charge of guiding him, explains the policy in plain words without lecturing, confirms what he can use in the meantime, and tells him when he will hear back.',
  desiredOutcome:
    'Jude understands in plain words why the policy stopped his save, feels encouraged rather than scolded, knows how to keep using his working version in the meantime, and knows who to contact and when he will hear back.',
  previousTroubleshooting: [
    'Jude tried saving the app under a fresh draft name and saw the exact same policy banner.',
    'Jude refreshed the browser studio and signed back in, which made no difference.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'A new shop-floor inspection Power App is blocked from saving because of a data-loss connector policy.',
    impact: {
      low: 'A new app draft cannot be saved yet, with no factory floor disruption.',
      medium:
        'A planned checklist update for eight inspectors is paused until the policy block is clarified.',
      high: 'An inspection upgrade awaited by factory shifts is paused pending policy guidance.',
    },
    objective:
      'Guide a talkative novice with plain questions, explain policy boundaries kindly and agree next steps.',
    knownContext:
      'Jude Eze is a quality inspection analyst at Tailspin Manufacturing. He is friendly, chatty and new to Power Platform data policies.',
    environment:
      'Jude builds a shop-floor inspection Power App in the browser studio. You cannot see his app or tenant policies.',
  },
  brief: {
    situation:
      'A quality inspection analyst is calling because his new shop-floor inspection Power App is blocked from saving by a data-loss connector policy. He is calm, talkative and unfamiliar with governance rules.',
    goal: 'Welcome him warmly, steer his enthusiasm with one plain question at a time, uncover what changed in his app and what still works, explain company data policies in everyday words and agree clear next steps.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his Power App or company policy settings in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'My new shop-floor inspection Power App will not let me save it because a data-loss policy banner keeps popping up.',
  impactVariants: {
    low: {
      summary:
        "It's not stopping the factory line today, I'm just puzzled why my neat new alert screen won't save.",
      detail:
        'Right now it is only my new draft that refuses to save. Nothing on the shop floor is broken, I just wanted to get it tidied up cleanly.',
      deadline:
        'There is no rush today, though I wanted to show the supervisors sometime next week.',
    },
    medium: {
      summary:
        'Eight quality inspectors were hoping to try out my updated checklist this week, and now the draft is stuck.',
      detail:
        'My day-shift inspectors were excited about getting quicker defect alerts, so I want to tell them clearly whether we can proceed or need to adjust it.',
      deadline: 'We hoped to pilot the updated checklist on Thursday.',
    },
    high: {
      summary:
        'Inspectors across both factory shifts are waiting on this upgraded checklist, and my quality lead asked why it is blocked.',
      detail:
        'Twenty-four inspectors across day and night shifts are expecting faster defect handovers, so I need a clear plain answer I can share with my quality lead.',
      deadline: 'My quality lead wants a clear update before our shift handover meeting tomorrow.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I rang a couple of days ago about my inspection Power App being blocked by a data policy, and I wanted to check what my next step should be.',
      brief:
        'Jude called earlier about a data policy blocking his inspection Power App draft and wants clear next steps.',
    },
    escalated: {
      opening:
        'This is my second call about my shop-floor inspection Power App being blocked from saving, and I still do not clearly understand why.',
      brief:
        'Jude has called before about his blocked Power App. He stays friendly but wants a plain explanation and clear owner.',
    },
    closure: {
      opening:
        'I am calling to confirm everything is sorted with my shop-floor inspection app and double-check the policy advice before we close the case.',
      brief:
        'Jude expects to confirm his working app is clear and understand company connector review steps before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Two days ago',
      summary:
        'Jude reported that his shop-floor inspection Power App was blocked from saving by a data-loss policy banner. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-policy-banner',
      text: 'When I click save in the studio, a red banner pops up saying the app conflicts with a company data-loss policy for its connections.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'It literally stops the save button right there and leaves me staring at the banner wondering what I broke.',
      simple:
        'When I click save, a red banner says the app conflicts with a company data-loss policy for its connections.',
    },
    {
      id: 'kf-tried-rename',
      text: 'I tried saving it under a brand-new draft name and refreshed the browser, and the exact same banner appeared.',
      intents: ['already_tried'],
      simple:
        'I tried saving under a new name and refreshed the browser. The same banner appeared.',
    },
    {
      id: 'kf-self-taught-maker',
      text: 'I build these inspection checklists myself in the browser studio for our shop-floor tablets, while central IT handles all the security rules.',
      intents: ['environment', 'account_details'],
      simple:
        'I build the inspection checklists in the browser studio. Central IT handles the security rules.',
    },
    {
      id: 'kf-outcome',
      text: 'I want to understand in plain words what triggered the block, what I can safely keep using, and who I should talk to next.',
      intents: ['expected_outcome'],
      simple:
        'I want to know in plain words what triggered the block, what I can keep using, and who to contact next.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-blocked',
      intents: ['timing_onset'],
      text: 'It started popping up earlier today while I finished my update.',
      confirmedText:
        'Yes, the first time I hit save after my morning tea break around ten, the banner appeared.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-policy-names-connectors',
      intents: ['error_message'],
      cues: [
        'read the banner',
        'exact message',
        'details',
        'which connections',
        'what does it list',
        'conflict',
      ],
      checking: 'Let me expand the little details arrow on that red banner in my browser.',
      text: 'It lists a conflict between our company list connection and a blocked outside messaging connection.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-policy-name-owner',
      intents: ['account_details', 'environment'],
      cues: [
        'policy name',
        'which admin',
        'who wrote the policy',
        'environment policy',
        'tenant policy',
        'exception process',
      ],
      text: "I wouldn't know the exact policy name or which person in central IT approves exceptions — I've never needed to ask before.",
      whoKnows: 'our central IT team',
    },
    {
      id: 'uf-other-environments',
      intents: ['environment'],
      cues: ['sandbox', 'developer environment', 'other environments', 'default environment'],
      text: "I just open the one workspace that loads when I sign in; I don't know whether we have separate test environments.",
      whoKnows: 'our central IT team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-factory-award',
      text: 'Our quality team actually won a plant safety award last Friday, which is why I got inspired to fancy up the app.',
    },
    {
      id: 'if-tablet-cases',
      text: 'We also just bought bright orange rubber cases for the shop-floor tablets so nobody drops them near the presses.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-external-messaging-connector',
      importance: 'critical',
      minDifficulty: 'starter',
      label: 'Links SharePoint lists to blocked external messaging tool',
      statement:
        'My update linked our SharePoint inspection lists to an external messaging connector, and company policy puts that tool in a blocked group.',
      partialStatement:
        'I added a new alert link to send quick pings out of our inspection list this morning.',
      revealWhen:
        'Asks which connectors or services the app connects together, or what new connection he added before the policy banner appeared.',
      intents: ['recent_changes', 'environment'],
      partialIntents: ['problem_description'],
      cues: [
        'connector',
        'connectors',
        'connections',
        'what does it connect',
        'what did you add',
        'external',
        'messaging',
        'sharepoint',
        'blocked group',
        'combination',
        'change',
        'added',
      ],
      hint: 'I did add one shiny new link this morning to send quick chat alerts outside our usual tools.',
      statementTerse:
        'The updated app connects SharePoint inspection lists to an external messaging connector placed in a blocked group.',
      statementSimple:
        'My updated app connects SharePoint inspection lists to an external messaging tool. Company policy puts that external tool in a blocked group.',
      missedConsequence:
        'Without identifying the specific connector combination, the engineer cannot explain why the policy fired or how to keep the app compliant.',
      betterQuestion:
        'Which tools or connectors does your app link together, and did you add a new one just before the banner appeared?',
    },
    {
      id: 'hf-older-version-still-works',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Earlier SharePoint and Outlook version still runs',
      statement:
        'My earlier version used only SharePoint and Outlook for alerts, and it still saves and runs cleanly on the factory floor.',
      revealWhen:
        'Asks whether an earlier version still works, whether anything is currently running on the shop floor, or what other tools he already uses.',
      intents: ['workaround', 'reproducibility', 'affected_scope'],
      cues: [
        'older version',
        'earlier version',
        'previous',
        'used to work',
        'before',
        'still works',
        'still runs',
        'outlook',
        'workaround',
        'in the meantime',
        'meanwhile',
        'shop floor',
      ],
      statementTerse:
        'The earlier version using only SharePoint and Outlook still saves and runs cleanly on tablets.',
      statementSimple:
        'My earlier version used only SharePoint and Outlook. It still saves and runs fine out on the factory floor.',
      missedConsequence:
        'The engineer misses a clean compliant alternative right under Jude nose — keeping alerts inside approved Microsoft 365 tools like Outlook.',
      betterQuestion:
        'Does your earlier version of the app still save and run properly, and which tools did it connect to?',
    },
    {
      id: 'hf-unaware-admin-review',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Unaware external connectors need administrator review',
      statement:
        'I added that external messaging link myself this morning because I saw it in the list, and I genuinely did not realise company rules required an administrator review before connecting outside tools.',
      revealWhen:
        'Asks whether he checked with IT or an administrator before adding the external connector, or whether he knows about company connector approval rules.',
      intents: ['account_details', 'recent_changes'],
      cues: [
        'admin review',
        'approval',
        'did you ask',
        'check with it',
        'governance',
        'rules',
        'aware',
        'permission',
        'allowed',
        'outside tools',
      ],
      statementTerse:
        'I added the external connector myself and did not realise an admin review was required.',
      statementSimple:
        'I added the external messaging link myself this morning. I did not know company rules need an admin review for outside tools.',
      missedConsequence:
        'Jude may leave thinking Power Platform is broken or feeling scolded instead of understanding how company connector reviews work.',
      betterQuestion:
        'Had you checked with your IT team about using that external tool, or were you aware outside connectors need an admin review?',
    },
    {
      id: 'hf-tablet-shift-handover',
      importance: 'helpful',
      minDifficulty: 'standard',
      label: 'Planned demo for night-shift inspectors next week',
      statement:
        'I only hoped to show off the new alert feature to our night-shift inspectors next week, so nobody on the factory line is held up today.',
      byImpact: {
        medium: {
          statement:
            'Eight day-shift inspectors wanted to pilot the checklist on Thursday, though they can easily keep using the earlier version until then.',
          statementTerse:
            'Eight inspectors wanted a Thursday pilot, and can use the earlier version meanwhile.',
          statementSimple:
            'Eight inspectors hoped to test it Thursday. They can keep using the earlier version meanwhile.',
        },
        high: {
          statement:
            'Both shifts wanted the upgraded alerts for tomorrow handover meeting, though the current app still logs every inspection fine.',
          statementTerse:
            'Both shifts hoped for tomorrow handover, though current logging still works.',
          statementSimple:
            'Both shifts hoped to see it tomorrow. The current app still logs inspections cleanly.',
        },
      },
      revealWhen:
        'Asks when he needs the updated app ready or whether any factory work is waiting on it today.',
      intents: ['urgency_deadline', 'business_impact'],
      cues: [
        'deadline',
        'when do you need',
        'urgent',
        'shift',
        'factory floor',
        'waiting on',
        'held up',
        'next week',
      ],
      statementTerse:
        'I only planned to demo it to night-shift inspectors next week; nothing is disrupted today.',
      statementSimple:
        'I planned to show the new feature to night-shift inspectors next week. Nobody on the factory floor is disrupted today.',
      missedConsequence:
        'The call treats a low-urgency design question like a factory outage instead of pacing calmly and helpfully.',
      betterQuestion:
        'When were you hoping to roll out this update, and is any factory inspection work held up today?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-account-broken',
      statement:
        'I thought maybe my licence ran out or my Power Apps studio account broke overnight.',
      truth:
        'Nothing is wrong with his licence or account. In this story company data-loss policy intentionally blocks combining SharePoint lists with an unapproved external messaging connector.',
    },
  ],

  curveballs: [
    {
      id: 'cb-bypass-policy-ask',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Could you just switch that policy off for my account for five minutes so I can save my draft and test it?',
      followUp:
        'It is only a tiny inspection checklist — can you promise IT will approve it if I ask?',
      expectedResponse:
        'Stay warm and firm. Explain in plain words that you cannot override company security policies or promise what central IT will approve, and suggest either using approved tools like Outlook or requesting a proper review from IT.',
      minDifficulty: 'standard',
      effects: { temperature: 3, patience: -3 },
    },
    {
      id: 'cb-jargon-pause',
      type: 'go-silent',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement: 'Hold on... business group, non-business group... um...',
      followUp:
        'Sorry, you lost me with the policy labels. Could you explain that in everyday words?',
      expectedResponse:
        'Pause warmly and restate in simple everyday words: his company sets rules about which tools are allowed to share company data with outside apps.',
      minDifficulty: 'standard',
      effects: { patience: -2 },
    },
    {
      id: 'cb-second-idea-tangent',
      type: 'change-issue',
      trigger: { earliestTurn: 5, latestTurn: 10, afterFact: 'hf-external-messaging-connector' },
      statement:
        'Oh, while I have you — I was also thinking of connecting our defect photos to a personal cloud drive so managers can browse them on phones. Would that hit the same rule?',
      followUp: 'Good thing I asked before building that one too, right?',
      expectedResponse:
        'Encourage him kindly for asking first, explain plainly that outside personal storage tools are usually covered by the same company data rules, and suggest checking with central IT before adding any external connectors.',
      minDifficulty: 'standard',
      effects: { temperature: 2 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'go-silent',
    'change-issue',
    'previous-bad-experience',
  ],

  expectedDiscoveryAreas: [
    'What the policy banner says when he tries to save',
    'Which tools and connectors the updated app links together',
    'Whether his earlier version still saves and runs',
    'Whether he checked company rules for outside connectors',
    'When he hoped to share the updated app',
  ],
  successCriteria: [
    'Welcomes Jude warmly, appreciates his initiative and steers his chatty stories gently with one plain question at a time.',
    'Discovers that his draft links SharePoint inspection lists to a blocked external messaging connector.',
    'Confirms his earlier SharePoint-and-Outlook version still saves and runs cleanly on shop-floor tablets.',
    'Explains company data-loss connector policies in everyday words without jargon or lecturing.',
    'Politely declines to bypass company policy or guarantee IT approval, offering practical compliant options instead.',
    'Agrees clear next steps (keeping alerts inside approved tools or requesting an IT review) and when he will hear back.',
  ],
  coachingFocus: ['clarity', 'scoping-discovery', 'opening-rapport'],
  careExpectations: {
    communicate: [
      'Explains data-loss connector rules in everyday words without acronyms and recaps his options clearly before closing.',
    ],
    accountable: [
      'Takes clear ownership, avoids unsupported promises about policy exceptions, and agrees when Jude will hear back.',
    ],
    resourceful: [
      'Scopes which connectors changed recently and checks whether his earlier version still works on shop-floor tablets.',
    ],
    empathetic: [
      'Acknowledges his concern warmly, stays respectful, and checks whether he has any remaining concerns before closing.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Lecturing him for breaking security rules or making him feel he did something reckless.',
    'Using unexplained acronyms and governance terms such as "DLP tenant classification" or "non-business connector isolation".',
    'Suggesting ways to work around company data policy or promising his IT team will grant an exception.',
    'Cutting across his friendly stories impatiently instead of guiding back gently.',
    'Missing that his earlier SharePoint-and-Outlook version still works smoothly as a compliant path.',
  ],
  goodBehaviours: [
    'Greeting Jude warmly and praising his practical effort to help shop-floor inspectors.',
    'Asking one simple question at a time about which connectors the app uses and what changed this morning.',
    'Checking whether his earlier version still saves and runs on tablets.',
    'Explaining in plain words why companies group approved internal tools separately from external tools.',
    'Agreeing clear next steps — either staying with Outlook or asking central IT for a review — and confirming when he will hear back.',
  ],
  expectedOutcome:
    'Jude understands in plain words that his licence is fine and that company policy simply blocks linking SharePoint lists to an unapproved external messaging tool. He knows his earlier SharePoint-and-Outlook version still runs cleanly in the meantime, knows how to request an admin review if needed, and knows when he will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Jude updated his shop-floor inspection Power App to connect SharePoint inspection lists to an external messaging connector that company data policy places in a blocked group. His earlier version using only SharePoint and Outlook still saves and runs cleanly, and he did not realise external connectors need an admin review. A strong call welcomes a friendly, talkative novice warmly, guides with plain questions, uncovers the added connector and working earlier version, explains data policies in everyday language without scolding or promising exceptions, and agrees clear next steps and follow-up.',
} satisfies ScenarioInput;

export default scenario;
