import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Microsoft 365 Apps and Microsoft 365 Copilot are real products, so the scenario describes only
// what the customer sees and was told, never how licence propagation or update channels work
// internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): IT only assigned
// the new Copilot add-on licences to the marketing team about two hours ago. One colleague just
// tested Word on the web and confirmed the Copilot button does appear there normally. Meanwhile,
// the team's laptops receive app updates on a slower company schedule and nobody has refreshed
// their licence inside the desktop apps or restarted Word and PowerPoint since the assignment.
// Harriet booked a team writing workshop for tomorrow morning and is anxious it will fail.
//
// Harriet is anxious, intermediate and starts with broad vague answers until asked focused
// questions. A strong call reassures her calmly, asks when the licences were assigned, checks web
// versus desktop behaviour and laptop update timing, explains realistic refresh expectations in
// plain words without guaranteeing an instant appearance, highlights Word on the web as an interim
// option and agrees a specific follow-up time.

const scenario = {
  id: 'm365-apps-copilot-not-showing',
  version: 1,
  title: 'Microsoft 365 Copilot not showing in Word or PowerPoint',
  shortTitle: 'Microsoft 365 Copilot not showing',
  listSummary:
    'A marketing lead says newly licensed staff cannot see Microsoft 365 Copilot in Word or PowerPoint.',
  summary:
    "Harriet Osei leads marketing operations at Margie's Travel. In this Sev C foundation call, newly licensed staff cannot see Microsoft 365 Copilot inside Word or PowerPoint ahead of a team workshop. She is anxious and starts with broad answers. Practise focused scoping, plain reassurance and setting realistic expectations.",
  tags: ['Copilot', 'licensing', 'vague customer', 'Sev C', 'starter'],
  estimatedMinutes: 10,

  product: { id: 'm365-apps', area: 'Microsoft 365 Copilot' },
  caseReference: 'SIM-510022',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'billing-licence',
  impact: 'medium',
  startingTemperature: 'anxious',
  proficiency: 'intermediate',
  style: 'vague',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Harriet Osei',
    speaker: 'female',
    role: 'Marketing Operations Lead',
    organisation: "Margie's Travel",
    background:
      "Harriet leads marketing operations and campaign copywriting at Margie's Travel. She is comfortable using Word, PowerPoint and Teams every day, though IT manages licences and laptop updates. She championed buying Microsoft 365 Copilot for her team and feels anxious that the rollout looks broken right before she introduces it.",
    voice:
      'Polite, anxious and initially vague. Gives general summaries like "nobody can see it anywhere" until asked one specific question at a time, then supplies crisp detail. Settles down quickly when someone reassures her plainly, takes ownership and gives realistic next steps.',
  },
  environment: {
    details: [
      "Harriet's marketing team uses Word and PowerPoint desktop apps on company laptops at Margie's Travel.",
      'Staff sign into their desktop apps with their company work accounts.',
      'An internal IT team assigns licences and manages software update schedules for company laptops.',
      'Word and PowerPoint themselves open and save documents normally.',
    ],
  },
  affectedUsers: {
    low: { count: 2, summary: 'Harriet and one senior copywriter checking their desktop apps.' },
    medium: {
      count: 9,
      summary: 'Nine newly licensed marketing staff who do not see Copilot in desktop apps yet.',
    },
    high: {
      count: 30,
      summary:
        'Thirty marketing and travel-content staff across three offices waiting for Copilot to appear.',
    },
  },
  customerObjective:
    'Find out why Microsoft 365 Copilot is not showing in Word and PowerPoint yet and know what steps will make it appear safely.',
  customerExpectation:
    'Someone calm who explains in plain words what could hold it back, takes charge as an owner, suggests what the team can use in the meantime, and says when she will hear back.',
  desiredOutcome:
    'Harriet understands in plain words why desktop apps may not show Copilot right away, knows what simple checks to try with her team and IT, has an interim option in the meantime, and knows when she will hear back.',
  previousTroubleshooting: [
    'Harriet opened a blank Word document and a PowerPoint deck on her laptop and scanned the top ribbon.',
    'Harriet asked two colleagues sitting nearby to glance at their Word toolbar, and neither saw the icon.',
  ],
  recentChanges: [
    'Harriet submitted the marketing rollout list to IT earlier this week for the new Copilot seats.',
  ],

  publicBrief: {
    issue:
      'Newly licensed marketing staff cannot see Microsoft 365 Copilot inside Word or PowerPoint.',
    impact: {
      low: 'Two marketers do not see Copilot yet, with plenty of time to prepare.',
      medium: 'Nine newly licensed marketing staff do not see Copilot ahead of a team session.',
      high: 'Thirty marketing staff cannot see Copilot ahead of a wider company rollout.',
    },
    objective:
      'Ask focused questions to narrow vague answers, reassure plainly and agree clear next steps.',
    knownContext:
      "Harriet Osei leads marketing operations at Margie's Travel. She is anxious about the rollout and starts with broad answers.",
    environment:
      'Company laptops running Word and PowerPoint desktop apps managed by an internal IT team.',
  },
  brief: {
    situation:
      'A marketing operations lead is calling because newly licensed staff cannot see Microsoft 365 Copilot inside Word or PowerPoint. She is anxious about a team rollout and tends to answer broadly until asked specific questions.',
    goal: 'Use one focused question at a time to learn when licences were assigned, whether web apps differ from desktop apps and how laptops update, explain plainly without guaranteeing exact timing, and agree interim options and a follow-up time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer answers broadly until you ask something specific.',
      'You cannot inspect her tenant or laptops in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'My marketing team was given Microsoft 365 Copilot licences, and none of us can see Copilot inside Word or PowerPoint.',
  impactVariants: {
    low: {
      summary:
        "It's just me and one copywriter checking early, though I'm worried something went wrong with the order.",
      detail:
        "Just me and one copywriter checked our laptops so far. We've got time before rolling it wider, yet I want to be sure the licences actually worked.",
      deadline: 'No panic today, just sometime in the next day or two.',
    },
    medium: {
      summary:
        "Nine of us on the marketing team still don't see Copilot in Word or PowerPoint, and I'm worried it looks broken.",
      detail:
        'Nine newly licensed marketing staff checked Word and PowerPoint on their laptops and see nothing. I championed buying these seats, so everyone is looking at me.',
      deadline: 'We have a team session booked tomorrow morning to start trying it out.',
    },
    high: {
      summary:
        'Thirty marketing and travel-content staff see nothing in Word or PowerPoint ahead of our launch.',
      detail:
        'Thirty newly licensed staff across three offices opened Word and PowerPoint expecting Copilot and found nothing. Leadership is asking me whether the purchase failed.',
      deadline: 'Our regional content kick-off starts first thing tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        "I rang earlier about Microsoft 365 Copilot not showing in Word or PowerPoint for my team, and I haven't heard back yet.",
      brief:
        'Harriet called earlier because newly licensed staff could not see Copilot in Word or PowerPoint, and she has had no update.',
    },
    escalated: {
      opening:
        "This is my second call about Microsoft 365 Copilot missing from Word and PowerPoint, and my team still doesn't have a clear answer.",
      brief:
        'Harriet contacted support earlier about Copilot not appearing in desktop apps and is anxious for clear ownership.',
    },
    closure: {
      opening:
        "I'm calling to let you know Copilot is showing up nicely in Word and PowerPoint now before we close the case.",
      brief:
        'Harriet expects to confirm her team can see Copilot in their desktop apps and know what to check for future licences.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Harriet reported that newly licensed marketing staff could not see Microsoft 365 Copilot in Word or PowerPoint. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-icon-missing-desktop',
      text: 'When my team opens Word or PowerPoint on their laptops, the Copilot button simply is not there on the toolbar.',
      intents: ['problem_description'],
      elaboration:
        'Word and PowerPoint open documents normally; it just looks like nothing changed at all.',
      simple:
        'When my team opens Word or PowerPoint on their laptops, the Copilot button is missing.',
    },
    {
      id: 'kf-checked-toolbar',
      text: 'I checked my own Word and PowerPoint ribbons and asked two colleagues nearby to look at theirs, and none of us saw it.',
      intents: ['already_tried'],
      simple:
        'I checked Word and PowerPoint on my laptop and asked two colleagues. None of us saw it.',
    },
    {
      id: 'kf-it-manages-licences',
      text: 'Our internal IT administrator assigns our licences and controls laptop updates; I run marketing operations.',
      intents: ['account_details'],
      cues: ['who manages', 'it team', 'administrator', 'admin', 'licences', 'updates'],
      simple:
        'Our IT administrator assigns licences and controls updates. I lead marketing operations.',
    },
    {
      id: 'kf-want-ready',
      text: 'I want to know whether the licences actually took hold, what we should check next, and what my team can use meanwhile.',
      intents: ['expected_outcome'],
      simple: 'I want to know if the licences worked, what to try next, and what to use meanwhile.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-who-checked',
      intents: ['affected_scope'],
      text: 'Several people on my team have looked and said they could not spot it.',
      confirmedText:
        'Four of our nine newly licensed marketers checked their desktop apps so far, and none of those four see it yet.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exact-channel-name',
      intents: ['environment'],
      cues: [
        'current channel',
        'monthly enterprise',
        'semi-annual',
        'exact channel',
        'update ring',
      ],
      text: "I wouldn't know the exact technical name of the Microsoft update ring IT puts our laptops on. IT would know that.",
      whoKnows: 'our internal IT administrator',
    },
    {
      id: 'uf-billing-invoice',
      intents: ['account_details'],
      cues: ['billing', 'invoice', 'purchase order', 'seat count', 'tenant subscription'],
      text: "I don't see our Microsoft billing portal or subscription screen. Finance and IT handled the purchase.",
      whoKnows: 'our IT administrator or finance team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-brochure-photos',
      text: 'We are also choosing Mediterranean beach photos for the summer brochure this week, so everyone’s desk is covered in proofs.',
    },
    {
      id: 'if-office-bake',
      text: 'One of our travel writers brought homemade lemon cake into the office today, which helped morale a bit.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-assigned-two-hours-ago',
      importance: 'critical',
      label: 'IT only assigned the Copilot add-on licences two hours ago',
      statement:
        'Actually, IT emailed me right before lunch — they only assigned the new Copilot add-on licences to our marketing accounts about two hours ago.',
      partialStatement: 'IT only finished clicking the licence boxes sometime today.',
      revealWhen: 'Asks exactly when IT assigned the new Copilot licences to the marketing team.',
      intents: ['timing_onset', 'recent_changes'],
      partialIntents: ['account_details'],
      cues: [
        'when were',
        'when did it assign',
        'how long ago',
        'assigned',
        'when did you get',
        'what time',
        'today',
        'recently',
        'just assigned',
      ],
      hint: 'IT only sent me the confirmation email quite recently today.',
      minDifficulty: 'starter',
      statementTerse: 'IT only assigned the Copilot add-on licences about two hours ago.',
      statementSimple: 'IT only assigned the new Copilot licences to our team about two hours ago.',
      missedConsequence:
        'Without knowing the licences are only two hours old, the engineer misses normal propagation timing and may jump to assuming a broken assignment.',
      betterQuestion:
        'When exactly did your IT team finish assigning those Copilot licences to your accounts?',
    },
    {
      id: 'hf-works-in-word-web',
      importance: 'critical',
      label: 'Copilot already shows up in Word on the web for a colleague',
      knowledge: 'after-checking',
      checking: 'Hold on, one of my copywriters just opened Word in her browser to check.',
      statement:
        'Oh — my copywriter just messaged me! She opened Word in her web browser and the Copilot button does show up there normally, so it is only missing inside the desktop apps on our laptops.',
      revealWhen:
        'Asks whether Copilot shows up in Word or PowerPoint in a web browser, or whether anyone has tested the web version.',
      intents: ['reproducibility', 'workaround'],
      cues: [
        'web',
        'browser',
        'word online',
        'web version',
        'online',
        'in the meantime',
        'workaround',
        'work around',
        'desktop only',
      ],
      hint: 'We have only looked inside the installed apps on our laptops so far, not in a browser.',
      minDifficulty: 'starter',
      statementTerse:
        'Copilot does show up in Word on the web for a colleague; only the desktop apps are missing it.',
      statementSimple:
        'My colleague opened Word in a web browser and Copilot shows up there. It is only missing in the desktop apps.',
      missedConsequence:
        'Harriet stays worried the licences failed altogether and misses Word on the web as an immediate fallback for tomorrow’s session.',
      betterQuestion:
        'Has anyone tried opening Word in a web browser to see whether Copilot appears there?',
    },
    {
      id: 'hf-slower-updates-no-refresh',
      importance: 'important',
      label: 'Laptops use slower updates and have not refreshed licences',
      statement:
        'IT mentioned once that marketing laptops stay on a slower company update schedule for Microsoft apps, and none of us have refreshed our licence inside Word or even closed and reopened our desktop apps since lunch.',
      revealWhen:
        'Asks how laptop app updates are managed, or whether staff have refreshed their licence or restarted Word and PowerPoint since the licences were assigned.',
      intents: ['environment', 'already_tried'],
      cues: [
        'update',
        'updates',
        'update channel',
        'refresh',
        'refresh licence',
        'refresh license',
        'restart word',
        'closed and reopened',
        'reopened',
        'sign out',
        'up to date',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Our laptops are on a slower update schedule and nobody has refreshed their licence or reopened the apps.',
      statementSimple:
        'Our laptops get app updates on a slower company schedule, and nobody has refreshed their licence or reopened Word since lunch.',
      missedConsequence:
        'Two key desktop checks — refreshing the app licence/restarting apps and checking with IT on the update schedule — are missed.',
      betterQuestion:
        'Have staff closed and reopened Word or refreshed their licence since assignment, and do you know how quickly your laptops receive app updates?',
    },
    {
      id: 'hf-workshop-tomorrow-morning',
      importance: 'helpful',
      label: 'Marketing writing workshop is booked for tomorrow morning',
      statement:
        'I booked a team writing workshop for tomorrow morning to introduce Copilot to everyone, and I really do not want to cancel it if desktop Word still stays blank.',
      revealWhen:
        'Asks why she is feeling time pressure or what upcoming event depends on Copilot.',
      intents: ['urgency_deadline', 'business_impact'],
      cues: ['workshop', 'deadline', 'tomorrow', 'when do you need', 'session', 'event', 'rush'],
      minDifficulty: 'standard',
      statementTerse:
        'I booked a team writing workshop tomorrow morning and fear having to cancel it.',
      statementSimple:
        'I booked a writing workshop for the team tomorrow morning, and I worry we will have to cancel it.',
      missedConsequence:
        'The engineer misses how valuable Word on the web is as a confident backup plan for tomorrow morning’s workshop.',
      betterQuestion:
        'When is your team session planned, so we can make sure you have a backup plan ready?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-wrong-licence-bought',
      statement:
        'I was afraid IT bought the wrong licence type or forgot to turn Copilot on for our company.',
      truth:
        'Copilot appearing in Word on the web shows the licence assignment is taking effect; desktop apps commonly need a licence refresh, restart, propagation time and a current update schedule.',
    },
  ],

  curveballs: [
    {
      id: 'cb-promise-before-workshop',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'If everyone clicks refresh licence tonight, can you promise the Copilot button will definitely be in desktop Word and PowerPoint before our workshop at nine tomorrow?',
      followUp:
        'I just want to tell my team it will definitely be ready in desktop Word by morning.',
      expectedResponse:
        'Be honest that you cannot guarantee when desktop apps will update if IT manages a slower update schedule, reassure her that Word on the web already works as a reliable backup for tomorrow’s workshop, and agree when to check back.',
      minDifficulty: 'starter',
      effects: { temperature: 5, patience: -4 },
    },
    {
      id: 'cb-previous-licensing-delay',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Last year when we added a new design tool, we got bounced back and forth between support and our own IT for three days while everyone pointed fingers.',
      followUp: 'Are you just going to tell me to go talk to IT and close this ticket?',
      expectedResponse:
        'Acknowledge that frustration without blaming IT, state clearly that you own the case, outline exactly what to check with her team and IT in plain words, and commit to a specific follow-up time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, trust: -5 },
    },
  ],
  allowedCurveballs: ['unsupported-guarantee', 'previous-bad-experience', 'deadline', 'go-silent'],

  expectedDiscoveryAreas: [
    'When IT assigned the Copilot licences',
    'Whether Copilot appears in Word on the web',
    'Whether staff refreshed licences or restarted apps',
    'How company laptop app updates are scheduled',
    'Backup options for tomorrow’s team workshop',
  ],
  successCriteria: [
    'Asks focused plain questions one at a time to turn Harriet’s broad opening into concrete facts.',
    'Discovers that IT assigned the licences only two hours ago and that Copilot already shows in Word on the web.',
    'Uncovers that desktop apps have not been refreshed or reopened and that laptops use a slower update schedule.',
    'Reassures Harriet calmly, offers Word on the web as an immediate backup for tomorrow’s workshop and explains what to check with IT.',
    'Takes ownership, refuses to promise an unverified desktop appearance time and agrees a specific follow-up time.',
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Uses clear, jargon-free language to explain licence refresh and update timing, and recaps simple steps Harriet can share with her team and IT.',
    ],
    accountable: [
      'Takes named ownership rather than bouncing her to IT, refuses unsupported timing promises and sets a firm callback time.',
    ],
    resourceful: [
      'Checks licence assignment timing, tests web versus desktop behaviour, asks about licence refresh and laptop updates, and leverages Word on the web as a backup.',
    ],
    empathetic: [
      'Calms her anxiety about championing the rollout and protects her confidence ahead of tomorrow morning’s workshop.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Sending Harriet straight back to IT without checking web access, assignment timing or licence refresh first.',
    'Using licensing jargon like "provisioning propagation" or "Semi-Annual Enterprise Channel" without plain words.',
    'Guaranteeing that desktop Word and PowerPoint will definitely show Copilot by nine tomorrow morning.',
    'Ignoring Word on the web as an immediate interim option for her workshop.',
  ],
  goodBehaviours: [
    'Asking calmly when IT assigned the licences and whether anyone tested Word in a web browser.',
    'Reassuring her once web access works that the licence purchase has not failed.',
    'Suggesting refreshing the licence and reopening desktop apps, and checking update timing with IT.',
    'Recommending Word on the web as a reliable backup for tomorrow’s workshop and agreeing a follow-up time.',
  ],
  expectedOutcome:
    'Harriet feels reassured that the licences are active (confirmed in Word on the web), knows the simple refresh steps to try and what to ask IT about the laptop update schedule, has Word on the web ready as a safe backup for tomorrow’s workshop, and knows who owns her case and when she will hear back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): IT only assigned the Copilot add-on licences two hours ago, Copilot already shows in Word on the web for a colleague, and the marketing laptops are on a slower company update schedule and have not refreshed licences or restarted desktop apps yet. Harriet is anxious and initially vague ahead of tomorrow’s writing workshop. A strong call uses focused plain questions, confirms web works, explains refresh and update timing simply, refuses to bounce her to IT or guarantee desktop timing, suggests Word on the web as an interim backup and agrees a follow-up time.',
} satisfies ScenarioInput;

export default scenario;
