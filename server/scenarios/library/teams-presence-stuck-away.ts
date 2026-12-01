import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Microsoft Teams is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Claire
// stays signed into Teams on a spare tablet she set up at home last weekend and leaves idle on a
// shelf, alongside a recent calendar sync quirk. Colleagues can still message and call her normally,
// and nobody else on the HR team has the problem. Claire thinks her work laptop is broken or that
// Teams has lost her account.
//
// Claire is calm, polite and vague at first. A strong call welcomes her warmly, asks one focused
// question at a time (what she sees, whether colleagues can still reach her, what changed recently
// and which devices she uses), avoids jargon, gives her a simple check to try and agrees when she
// will hear back.

const scenario = {
  id: 'teams-presence-stuck-away',
  version: 1,
  title: 'Teams presence stuck on Away while working',
  shortTitle: 'Teams presence stuck on Away',
  listSummary: 'An HR coordinator says her Teams presence stays stuck on Away while she works.',
  summary:
    'Sev C support call. Claire Pemberton coordinates HR tasks at Northwind Traders. Her Microsoft Teams status stays stuck on Away or Unknown even while she is active at her desk. She is calm, polite and vague at first. Practise active listening, focused scoping and plain-language next steps.',
  tags: ['teams', 'presence', 'sev-c', 'foundation', 'vague customer'],
  estimatedMinutes: 8,

  product: { id: 'teams', area: 'Presence and status' },
  caseReference: 'SIM-510001',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'feature-not-working',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'vague',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Claire Pemberton',
    speaker: 'female',
    role: 'HR Coordinator',
    organisation: 'Northwind Traders',
    background:
      'Claire handles starter paperwork, interview schedules and staff queries for a busy HR department. She uses Teams throughout the day to stay reachable for hiring managers. She is calm and polite, does not think in technical terms and gives brief, vague replies until someone asks a concrete question.',
    voice:
      'Polite, unhurried and vague at first. Says things like "it just looks wrong" or "it keeps showing the yellow dot" until asked what she sees. Answers plainly when asked one simple question at a time, and appreciates everyday words over technical terms.',
  },
  environment: {
    details: [
      'Claire uses Microsoft Teams on her work laptop throughout the working day.',
      'She works alongside a small HR team who rely on status lights to see who is free for quick questions.',
      'Hiring managers check status icons before ringing about interview schedules.',
      'The company IT desk looks after laptops and Microsoft accounts; Claire does not change system settings.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Claire only, as far as she knows.' },
    medium: { count: 4, summary: 'Four coordinators on the HR team seeing odd status lights.' },
    high: {
      count: 14,
      summary: 'Most of the HR and recruitment group during a busy intake week.',
    },
  },
  customerObjective:
    'Get her Teams status showing green when she is working, and understand in plain words why it keeps looking as though she is away.',
  customerExpectation:
    'A friendly engineer who takes charge of the check, explains in plain words what might be causing it, suggests something simple in the meantime and says when she will hear back.',
  desiredOutcome:
    'Claire understands in plain words why her status may be showing Away, has a simple step to try in the meantime and knows when she will hear back.',
  previousTroubleshooting: [
    'Claire closed and reopened Teams on her work laptop twice. Her status went back to Away after a few minutes.',
    'Claire tried setting her status to Available by hand, and it drifted back again shortly afterwards.',
  ],
  recentChanges: ['Claire had no laptop repairs or account password changes recently.'],

  publicBrief: {
    issue: 'Claire says her Teams presence stays stuck on Away even while she is actively working.',
    impact: {
      low: 'Hiring managers think she is away from her desk, though work continues.',
      medium: 'Several HR coordinators look unavailable, slowing down routine interview checks.',
      high: 'Most of the HR team appears offline during a busy hiring week.',
    },
    objective:
      'Ask focused questions to clarify the symptom and recent changes, then agree clear next steps.',
    knownContext:
      'Claire Pemberton is an HR Coordinator at Northwind Traders. She is calm, polite and not technical.',
    environment:
      'Claire uses Microsoft Teams on her work laptop. You cannot view her screen or account in this practice call.',
  },
  brief: {
    situation:
      'An HR coordinator is calling because her Microsoft Teams status stays stuck on Away or Unknown even while she is working at her laptop. She is calm and polite, though her first answers are brief and vague.',
    goal: 'Use gentle, focused questions to find out what actually happens, which devices she uses and what changed recently, then agree simple next steps in plain words.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her laptop or account in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'My Teams status keeps staying on Away or Unknown even while I am sitting here working.',
  impactVariants: {
    low: {
      summary: 'It is not stopping my work, just awkward because people think I am not at my desk.',
      detail:
        'A couple of hiring managers waited to ask me something because my little dot looked yellow or grey. I am right here at my desk.',
      deadline: 'There is no rush today, though it would be nice to sort it this week.',
    },
    medium: {
      summary:
        'A few of us in HR are showing as away, and managers keep chasing us by email instead.',
      detail:
        'Four of us in HR seem to show the wrong status. People assume nobody is covering the inbox, so simple questions turn into long email threads.',
      deadline: 'We have panel interviews tomorrow, so sorting it before then would help.',
    },
    high: {
      summary:
        'Almost our whole recruitment team looks unavailable during our biggest hiring week.',
      detail:
        'About fourteen people across HR and recruitment look away or unknown. Managers cannot tell who is free to cover last-minute interview changes.',
      deadline: 'We have a full slate of candidate panels starting tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I called a couple of days ago about my Teams status icon looking wrong, and I have not had an update yet.',
      brief:
        'Claire logged a case earlier this week about her Teams status icon looking wrong and has heard nothing back.',
    },
    escalated: {
      opening:
        'This is my second call about my status icon in Teams not updating properly, and I am hoping someone can take a proper look.',
      brief:
        'Claire called before about her Teams status not updating. She remains polite but wants someone to take clear ownership.',
    },
    closure: {
      opening:
        'I am calling back about my Teams status case because the green light has been staying on properly now.',
      brief:
        'Claire expects to confirm her status is behaving normally again and check what to do if it happens again.',
    },
  },
  priorHistory: [
    {
      when: 'Two days ago',
      summary:
        'Claire reported her Teams status icon kept showing Away while she was working. A case was logged and no update has been sent.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-away-dot',
      text: 'My little status dot shows yellow for Away, or sometimes grey as Unknown, even when I am typing.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'Even if I click Available myself, it slips back again after a little while.',
      simple: 'My status dot shows Away or Unknown, even while I am typing.',
    },
    {
      id: 'kf-status-fixed',
      text: 'My status has stayed green while I work since yesterday, so it looks much better now.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'My status stays green while I work now. It looks fixed.',
    },
    {
      id: 'kf-work-laptop',
      text: 'I work on my standard company laptop in the office and at home.',
      intents: ['environment'],
      simple: 'I use my standard work laptop for Teams.',
    },
    {
      id: 'kf-restarted',
      text: 'I closed Teams and reopened it twice, and clicked Available myself, but it went straight back.',
      intents: ['already_tried'],
      simple: 'I closed and reopened Teams twice. Setting Available myself did not hold.',
    },
    {
      id: 'kf-prior-call',
      text: 'I called about this a couple of days ago and was told someone would check and come back to me.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called two days ago and waited for an update.',
    },
    {
      id: 'kf-want-green',
      text: 'I just want people to see I am available when I am working, and understand in plain words why it is happening.',
      intents: ['expected_outcome'],
      simple: 'I want my status to show I am working, and a plain explanation.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-how-long',
      intents: ['timing_onset'],
      text: 'It has been doing this for a few days now, maybe since early this week.',
      confirmedText:
        'Actually, Monday morning was the first time a colleague asked if I was off work.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-teams-update',
      intents: ['environment'],
      cues: ['which version', 'app version', 'updated recently', 'build', 'release'],
      text: 'I would not know which edition of Teams is on my laptop. Our IT desk handles updates.',
      whoKnows: 'our IT desk',
    },
    {
      id: 'uf-tenant-policy',
      intents: ['account_details', 'environment'],
      cues: [
        'policy',
        'admin centre',
        'admin center',
        'settings in the portal',
        'licence',
        'license',
      ],
      text: 'I have no idea what account policies are turned on for us. IT manages all of that.',
      whoKnows: 'our IT administrator',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-office-move',
      text: 'We just had new noticeboards put up in the HR corridor, which looks very smart.',
    },
    {
      id: 'if-induction-packs',
      text: 'I am putting together welcome packs for three new apprentices starting next month.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-spare-tablet',
      importance: 'critical',
      label: 'Signed into Teams on an idle spare tablet',
      statement:
        'Oh, I do also stay signed into Teams on a spare tablet at home. It usually just sits idle on a shelf in the kitchen.',
      partialStatement: 'I think I might be signed in on one other device besides my laptop.',
      revealWhen:
        'Asks whether she is signed into Teams on any other devices such as a phone, home computer or tablet.',
      intents: ['environment', 'reproducibility'],
      partialIntents: ['problem_description'],
      cues: [
        'other device',
        'another device',
        'second device',
        'phone',
        'mobile',
        'tablet',
        'ipad',
        'signed in anywhere else',
        'signed in on',
        'logged in on',
        'home computer',
        'multiple devices',
      ],
      hint: 'I do have Teams on something else besides this laptop, now that I think about it.',
      minDifficulty: 'starter',
      statementTerse: 'I am also signed into Teams on a spare tablet sitting idle at home.',
      statementSimple:
        'I am also signed into Teams on a spare tablet at home. It stays sitting idle on a shelf.',
      missedConsequence:
        'The engineer misses that an idle second device is holding her session open and may chase laptop faults instead.',
      betterQuestion: 'Are you signed into Teams on any other device, like a phone or tablet?',
    },
    {
      id: 'hf-started-weekend',
      importance: 'important',
      label: 'Set up the spare tablet last weekend',
      statement:
        'Now I think about the timing, I set up Teams on that spare tablet last weekend so I could glance at messages on Sunday evening. The odd status started straight after.',
      revealWhen:
        'Asks whether anything changed in her setup or devices just before the status problem began.',
      intents: ['recent_changes', 'timing_onset'],
      cues: [
        'change',
        'changed',
        'anything new',
        'anything different',
        'just before',
        'set up',
        'installed',
        'last week',
        'weekend',
        'around the time',
      ],
      hint: 'I did set something up over the weekend, though I did not link the two.',
      minDifficulty: 'starter',
      statementTerse: 'I installed Teams on that tablet last weekend, right before this began.',
      statementSimple:
        'I put Teams on that spare tablet last weekend. The status problem began right after.',
      missedConsequence:
        'The link between adding the tablet and the start of the symptom is missed, leaving the timeline unclear.',
      betterQuestion:
        'Did you set up any new devices or change anything around the time this started?',
    },
    {
      id: 'hf-messages-still-work',
      importance: 'important',
      label: 'Colleagues can still message and call normally',
      statement:
        'Messages and calls still come through straight away. People only hold back because they see the yellow dot and assume I stepped out.',
      revealWhen:
        'Asks whether chats, calls or notifications still work normally, or whether she is cut off from colleagues.',
      intents: ['workaround', 'business_impact', 'reproducibility'],
      cues: [
        'messages',
        'chat',
        'still reach',
        'still call',
        'get through',
        'notifications',
        'still work',
        'can people',
        'workaround',
        'in the meantime',
      ],
      minDifficulty: 'starter',
      statementTerse: 'Chats and calls still arrive straight away; only the dot looks wrong.',
      statementSimple:
        'Messages and calls still reach me straight away. People just think I stepped out.',
      missedConsequence:
        'The engineer may treat the case as a wider connectivity loss instead of a presence display issue.',
      betterQuestion:
        'Can colleagues still message and call you normally while your status looks stuck?',
    },
    {
      id: 'hf-calendar-sync-quirk',
      importance: 'helpful',
      label: 'Recent calendar sync quirk on meetings',
      statement:
        'I also noticed a small calendar quirk this week where a meeting I moved in Outlook took ages to show properly in Teams.',
      revealWhen:
        'Asks whether her calendar or scheduled meetings in Teams are matching her actual availability.',
      intents: ['reproducibility', 'environment'],
      cues: [
        'calendar',
        'meetings',
        'schedule',
        'outlook',
        'sync',
        'busy',
        'in a meeting',
        'appointments',
      ],
      minDifficulty: 'standard',
      statementTerse: 'A moved Outlook meeting also took ages to sync into Teams this week.',
      statementSimple:
        'A meeting I moved in Outlook took a long time to update in my Teams calendar this week.',
      missedConsequence:
        'A useful secondary clue about calendar and presence sync is missed for follow-up checks.',
      betterQuestion:
        'Are your Outlook calendar and Teams meetings staying in step with each other?',
    },
    {
      id: 'hf-colleagues-unaffected',
      importance: 'helpful',
      label: 'Other HR staff status badges look normal',
      statement:
        'Everyone else in the HR office shows green as normal. It seems to be just my account.',
      byImpact: {
        medium: {
          statement:
            'Four of us in HR noticed it, though the rest of the office shows green as normal.',
          statementTerse: 'Four of us in HR have it; the rest of the office looks normal.',
          statementSimple:
            'Four people in HR have this issue. The rest of the office looks normal.',
        },
        high: {
          statement:
            'Most of our HR and recruitment group noticed it, while finance on the same floor looks normal.',
          statementTerse: 'Most of HR and recruitment have it; finance looks normal.',
          statementSimple:
            'Most of HR and recruitment have this issue. Finance on the same floor looks normal.',
        },
      },
      revealWhen:
        'Asks whether any colleagues on her team or in the same office are seeing the same status issue.',
      intents: ['affected_scope'],
      cues: [
        'anyone else',
        'anybody else',
        'colleagues',
        'other people',
        'who else',
        'just you',
        'only you',
        'rest of the team',
      ],
      minDifficulty: 'standard',
      statementTerse: 'Everyone else in HR shows green. It is only me.',
      statementSimple: 'Everyone else in HR shows green normally. It is only my account.',
      missedConsequence:
        'Without confirming scope, the engineer cannot tell whether this is an account-level quirk or a wider outage.',
      betterQuestion: 'Is anyone else on your team seeing their status get stuck as well?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-laptop-broken',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I wondered if my laptop is on its way out and cannot tell Teams that I am still moving the mouse.',
      truth:
        'Nothing points to a failing laptop. Staying signed in on an idle spare tablet alongside a calendar sync quirk is a much simpler explanation to check first.',
    },
  ],

  curveballs: [
    {
      id: 'cb-confusing-jargon',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Sorry, last time I phoned support about a calendar question I got buried in technical phrases and felt silly asking them to slow down.',
      followUp: 'Could you keep it nice and simple for me so I can follow along?',
      expectedResponse:
        'Reassure her warmly without criticising earlier support, commit to plain everyday words, and check she is comfortable with each step.',
      minDifficulty: 'standard',
      effects: { temperature: 4, trust: -5 },
    },
    {
      id: 'cb-goes-quiet',
      type: 'go-silent',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement: 'Oh... right. I am not sure I followed that bit.',
      followUp: 'Could you explain that one step again in simpler terms?',
      expectedResponse: 'Pause, check in gently, and restate one concrete action in plain words.',
      minDifficulty: 'standard',
      effects: { patience: -3 },
    },
  ],
  allowedCurveballs: ['previous-bad-experience', 'go-silent', 'deadline', 'unsupported-guarantee'],

  expectedDiscoveryAreas: [
    'What her status icon shows',
    'Which devices she uses for Teams',
    'What changed recently',
    'Whether colleagues can still reach her',
    'Whether her calendar is in step',
    'Who else is affected',
  ],
  successCriteria: [
    'Greets Claire warmly and guides her from vague remarks to clear facts using one simple question at a time.',
    'Discovers that she stays signed into Teams on a spare tablet set up last weekend.',
    'Checks whether chats and calls still work so she knows colleagues can still reach her in the meantime.',
    'Uses plain everyday language without technical jargon or blaming her for adding the tablet.',
    'Suggests a simple check such as signing out on the spare tablet and checking her calendar sync, and agrees when she will hear back.',
  ],
  coachingFocus: ['opening-rapport', 'scoping-discovery', 'clarity'],
  careExpectations: {
    communicate: [
      'Asks one plain question at a time so a vague novice customer can give clear answers.',
      'Explains in everyday words how an idle second device or calendar sync can affect what others see.',
    ],
    accountable: [
      'Takes ownership of checking the case and agrees a clear follow-up time without promising an instant fix.',
    ],
    resourceful: [
      'Probes beyond the laptop by asking about other devices, recent changes and whether messages still arrive.',
    ],
    empathetic: [
      'Reassures Claire warmly without making her feel foolish for leaving Teams open on a spare tablet.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Accepting "my status looks wrong" without asking about other devices or recent changes.',
    'Using technical jargon like presence endpoints, client telemetry or token refresh without plain words.',
    'Telling her the laptop needs replacing before ruling out other signed-in devices.',
    'Closing the call without agreeing how she will test the change or when you will follow up.',
  ],
  goodBehaviours: [
    'Opening warmly and patiently helping Claire put the symptom into concrete words.',
    'Asking whether she is signed into Teams on any phone or tablet besides her laptop.',
    'Asking what changed around the time the status started sticking.',
    'Confirming colleagues can still message and call her in the meantime.',
    'Agreeing one simple thing to try and a specific time to check back.',
  ],
  expectedOutcome:
    'Claire understands in plain words that staying signed into an idle spare tablet and a calendar sync quirk may explain why she looks away, knows colleagues can still reach her in the meantime, has a simple step to try and knows when she will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Claire set up Teams on a spare tablet at home last weekend and leaves it idle on a shelf, alongside a small calendar sync quirk. Messages and calls still arrive normally and colleagues in HR are unaffected at low impact. Claire is calm, novice and vague. A strong call welcomes her warmly, turns vague replies into concrete facts with one plain question at a time, uncovers the spare tablet and weekend timing, checks messages/calendar, avoids jargon and blame, and agrees simple next steps and a follow-up time.',
} satisfies ScenarioInput;

export default scenario;
