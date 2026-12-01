import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Exchange Online is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): two
// newly refurbished meeting rooms set up in Exchange Online last week keep accepting overlapping
// calendar invitations instead of declining clashes. Older lecture rooms across the college still
// decline double bookings automatically without issue. When the two rooms were created last week,
// a temporary delegate booking option was left turned on for college open day so overlapping
// requests show up accepted instead of declined.
//
// Owen is anxious, novice and vague at first. A strong call reassures him kindly, guides his vague
// answers into specific facts (which rooms fail, whether older rooms still decline clashes, when
// the two rooms were set up, what changed around open day), avoids heavy jargon and agrees clear
// next steps with college IT.

const scenario = {
  id: 'exchange-room-booking-conflicts',
  version: 1,
  title: 'Refurbished meeting rooms accepting overlapping bookings',
  shortTitle: 'Meeting rooms accepting overlapping bookings',
  listSummary:
    'A facilities assistant says two refurbished meeting rooms keep accepting overlapping bookings.',
  summary:
    'Sev C support call. Owen Griffiths supports campus facilities at Bellows College. Two newly refurbished meeting rooms in Exchange Online keep accepting overlapping bookings instead of declining clashes, and lecturers are turning up at the same time. He is anxious and vague. Practise active listening, focused scoping and plain-language next steps.',
  tags: ['exchange online', 'meeting rooms', 'sev-c', 'foundation', 'vague customer'],
  estimatedMinutes: 9,

  product: { id: 'exchange-online', area: 'Resource mailboxes' },
  caseReference: 'SIM-510009',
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
  startingTemperature: 'anxious',
  proficiency: 'novice',
  style: 'vague',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Owen Griffiths',
    speaker: 'male',
    role: 'Facilities Assistant',
    organisation: 'Bellows College',
    background:
      'Owen helps look after room schedules, keys and audio-visual equipment across Bellows College. He fields complaints when staff double-book rooms, though he has no IT admin access and is unfamiliar with technical Exchange terms. He is anxious about lecturers getting cross and gives vague answers until asked one simple question at a time.',
    voice:
      'Polite, slightly flustered and vague at first. Starts with broad lines like "the rooms are muddling up bookings" and apologises for not knowing the technical words. Opens up clearly when someone stays friendly and asks plain, concrete questions.',
  },
  environment: {
    details: [
      'Staff at Bellows College book meeting and seminar rooms through Outlook room calendars backed by Exchange Online.',
      'Owen checks room schedules at the facilities desk and prints door timetables each morning.',
      'Two meeting rooms in the east block were recently refurbished and added to the booking list.',
      'The college IT desk holds administrator permissions for room mailboxes and booking rules.',
    ],
  },
  affectedUsers: {
    low: {
      count: 6,
      summary: 'Half a dozen staff and lecturers booking the two refurbished east-block rooms.',
    },
    medium: {
      count: 20,
      summary: 'Twenty tutors and department coordinators booking rooms for tutorial week.',
    },
    high: {
      count: 55,
      summary: 'Fifty-five faculty staff trying to schedule exam review meetings across campus.',
    },
  },
  customerObjective:
    'Stop the two refurbished rooms from accepting double bookings, understand in plain words why it is happening and avoid awkward clashes outside the doors.',
  customerExpectation:
    'A calm engineer who takes charge, explains in plain words what might be going on, suggests how to prevent clashes in the meantime and says when he will hear back.',
  desiredOutcome:
    'Owen feels calmer, understands in plain words what needs checking with college IT, has a simple way to prevent clashes in the meantime and knows when he will hear back.',
  previousTroubleshooting: [
    'Owen cancelled two clashing meetings manually on the printed door sheet, yet fresh clashes appeared the next morning.',
    'Owen checked his own Outlook room list and confirmed both refurbished rooms show up under the normal room finder.',
  ],
  recentChanges: [
    'Owen did not alter any campus timetable software or Outlook settings on his desk computer.',
  ],

  publicBrief: {
    issue:
      'Owen says two refurbished meeting rooms keep accepting overlapping bookings instead of declining clashes.',
    impact: {
      low: 'Occasional double bookings in two rooms cause mild awkwardness for staff.',
      medium: 'Several tutorial sessions clash in the east block and have to be moved.',
      high: 'Dozens of faculty exam review meetings risk double bookings across campus.',
    },
    objective:
      'Guide Owen from vague comments to clear scope, find what differs on those rooms and agree next steps.',
    knownContext:
      'Owen Griffiths is a Facilities Assistant at Bellows College. He is anxious, vague and not technical.',
    environment:
      'Exchange Online room calendars booked from Outlook across campus. You cannot view the college admin portal here.',
  },
  brief: {
    situation:
      'A facilities assistant at a college is calling because two newly refurbished meeting rooms keep accepting overlapping bookings instead of automatically declining clashes. He is anxious about staff turning up at the same door and starts with vague answers.',
    goal: 'Reassure him gently, ask focused questions one at a time (whether older rooms work properly, when these two rooms were set up, what happens on the calendar), explain clearly in plain words and agree next steps.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see the college room settings in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Two of our refurbished meeting rooms keep accepting overlapping bookings instead of declining clashes.',
  impactVariants: {
    low: {
      summary:
        'It is only a handful of bookings in those two rooms right now, just really awkward when two groups turn up at once.',
      detail:
        'Six staff members had to shuffle into spare rooms this week. Nobody missed a major class, yet lecturers keep ringing my desk annoyed.',
      deadline:
        'We have department catch-ups on Thursday, so sorting it before then would be lovely.',
    },
    medium: {
      summary:
        'Twenty tutors are booking those rooms for tutorial week and clashes keep popping up.',
      detail:
        'We have twenty tutors booking half-hour slots in the east block. Having to move students out of rooms twice a day is causing real friction.',
      deadline: 'Tutorial bookings ramp up tomorrow morning.',
    },
    high: {
      summary:
        'Fifty-five faculty staff are booking exam review panels and clashes are disrupting schedules.',
      detail:
        'External examiners are visiting and fifty-five staff are booking meeting rooms. Double bookings in those refurbished rooms look chaotic.',
      deadline: 'External examiner panels start first thing tomorrow.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I rang a couple of days ago about our two refurbished meeting rooms double-booking, and I have not heard back yet.',
      brief:
        'Owen logged a case earlier about two rooms accepting overlapping bookings and is anxious for an update.',
    },
    escalated: {
      opening:
        'This is my second call about our meeting rooms accepting clashing bookings, and lecturers are still turning up at the same time.',
      brief:
        'Owen called before about double bookings in two rooms and wants someone to take clear ownership.',
    },
    closure: {
      opening:
        'I am calling back about the refurbished meeting rooms because my test clash got declined automatically straight away.',
      brief:
        'Owen expects to confirm both rooms decline overlapping bookings properly now and check what stops it returning.',
    },
  },
  priorHistory: [
    {
      when: 'Two days ago',
      summary:
        'Owen reported that two refurbished meeting rooms were accepting overlapping bookings. A case was logged with no update yet.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-both-overlap',
      text: 'Two different lecturers can book the same room for ten o’clock and neither one gets turned away.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'They both arrive outside Oak Room or Maple Room holding their laptops thinking the room is theirs.',
      simple: 'Two people can book the same room at the same time and neither is declined.',
    },
    {
      id: 'kf-clashes-declined',
      text: 'We tested a clash in both Oak Room and Maple Room this morning and the second booking was declined automatically.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Both rooms now decline overlapping test bookings automatically.',
    },
    {
      id: 'kf-outlook-rooms',
      text: 'Staff book the rooms from their normal Outlook calendar by adding the room to an invite.',
      intents: ['environment'],
      simple: 'Staff book rooms by inviting them in Outlook.',
    },
    {
      id: 'kf-manual-cancel',
      text: 'I rang people to cancel two clashes by hand yesterday, and checked that the rooms appear in the room list, yet more overlaps arrived today.',
      intents: ['already_tried'],
      simple: 'I cancelled two clashes by hand, yet new overlaps arrived today.',
    },
    {
      id: 'kf-called-earlier',
      text: 'I called two days ago and explained the clashes, and I have not heard anything since.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called two days ago and heard nothing back.',
    },
    {
      id: 'kf-want-auto-decline',
      text: 'I just want those two rooms to say no automatically when they are already busy, and understand in plain words what went wrong.',
      intents: ['expected_outcome'],
      simple: 'I want both rooms to decline clashes automatically and a plain reason why.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-since-reopening',
      intents: ['timing_onset'],
      text: 'It has been happening pretty much since the refurbished rooms reopened recently.',
      confirmedText:
        'Yes, the very first clash happened on Monday morning, just after those two rooms went live.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-resource-rules',
      intents: ['environment', 'account_details'],
      cues: [
        'booking policy',
        'auto accept',
        'conflict percentage',
        'exchange admin',
        'mailbox rule',
        'settings panel',
      ],
      text: 'I cannot see any of the room mailbox booking rules myself. College IT holds all the admin screens.',
      whoKnows: 'our college IT desk',
    },
    {
      id: 'uf-exact-delegate-list',
      intents: ['account_details'],
      cues: [
        'which account',
        'who is listed',
        'exact delegate',
        'email address',
        'distribution list',
      ],
      text: 'I do not know which exact account name was listed on that booking setting. IT would have to look.',
      whoKnows: 'our college IT desk',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-new-chairs',
      text: 'Everyone loves the new ergonomic chairs and big wall screens in those refurbished rooms, which is why they are so popular.',
    },
    {
      id: 'if-catering-trolley',
      text: 'The catering trolley barely fits through the east block corridor anymore.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-older-rooms-decline',
      importance: 'critical',
      label: 'Older lecture rooms still decline clashes properly',
      statement:
        'All our older lecture rooms and seminar rooms across the college still decline double bookings straight away. It is strictly these two refurbished rooms that accept overlaps.',
      partialStatement: 'Most of the other rooms on campus seem to behave themselves.',
      revealWhen:
        'Asks whether other rooms across the college are having double bookings or whether older lecture rooms still decline clashes properly.',
      intents: ['affected_scope', 'reproducibility'],
      partialIntents: ['problem_description'],
      cues: [
        'other rooms',
        'older rooms',
        'lecture rooms',
        'every room',
        'all rooms',
        'only these two',
        'just those two',
        'still decline',
        'other calendars',
        'rest of the college',
      ],
      hint: 'Our older rooms across campus do not seem to have this muddle.',
      minDifficulty: 'starter',
      statementTerse:
        'Older lecture rooms still decline clashes properly. Only the two refurbished rooms clash.',
      statementSimple:
        'All our older lecture rooms still decline double bookings normally. Only the two refurbished rooms allow clashes.',
      missedConsequence:
        'Without comparing against older rooms, the engineer cannot confirm the issue is specific to how the two new room mailboxes were configured.',
      betterQuestion:
        'Do your older meeting and lecture rooms still decline overlapping bookings properly?',
    },
    {
      id: 'hf-created-last-week-delegate',
      importance: 'critical',
      label: 'Temporary open-day delegate setting left on from last week',
      statement:
        'Oh, wait — those two refurbished rooms were only created in the booking system last week right before college open day. The events coordinator asked IT to leave a temporary delegate setting turned on so she could squeeze overlapping open-day tours in, and nobody switched it back afterwards.',
      partialStatement:
        'Those two rooms were newly created right before college open day last week.',
      revealWhen:
        'Asks how or when those two rooms were set up, or whether any special booking exception or delegate setting was used recently.',
      intents: ['recent_changes', 'timing_onset'],
      partialIntents: ['environment'],
      cues: [
        'change',
        'changed',
        'set up',
        'created',
        'last week',
        'open day',
        'delegate',
        'temporary',
        'special setting',
        'anything different',
        'exception',
        'approval',
      ],
      hint: 'They did do something temporary on those rooms last week for college open day.',
      minDifficulty: 'starter',
      statementTerse:
        'The two rooms were created last week with a temporary delegate setting for open day that stayed on.',
      statementSimple:
        'Those two rooms were created last week with a temporary delegate setting for open day, and it was never switched back.',
      missedConsequence:
        'The exact reason only these two new rooms allow clashes is missed, leaving IT searching randomly across Exchange.',
      betterQuestion:
        'When were those two rooms set up, and were any temporary or special booking settings turned on for them recently?',
    },
    {
      id: 'hf-calendar-shows-accepted',
      importance: 'important',
      label: 'Overlapping requests both show as accepted',
      knowledge: 'after-checking',
      checking:
        'Let me click into Oak Room’s calendar for tomorrow morning so I can read it properly.',
      statement:
        'Looking at tomorrow’s calendar for Oak Room, both overlapping meetings are sitting side by side marked as accepted rather than tentative or waiting for approval.',
      revealWhen:
        'Asks what the clashing invitations look like on the room calendar or whether senders get an accepted or tentative response.',
      intents: ['error_message', 'reproducibility'],
      cues: [
        'accepted',
        'tentative',
        'declined',
        'what do senders get',
        'reply',
        'response',
        'on the calendar',
        'what does it show',
        'pending',
        'approval',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Both overlapping bookings sit side by side showing as accepted, not tentative.',
      statementSimple:
        'Both overlapping meetings show on the room calendar as accepted instead of tentative.',
      missedConsequence:
        'The engineer misses exact symptom evidence showing conflicts are being accepted rather than held pending.',
      betterQuestion:
        'When two people book the same slot, do both bookings show as accepted on the room calendar or as tentative?',
    },
    {
      id: 'hf-door-sheet-interim',
      importance: 'helpful',
      label: 'Facilities desk can flag clashes on morning door sheets',
      statement:
        'Until IT updates the room rules, I can glance over tomorrow’s bookings each morning and email anyone who clashed before they walk over to the east block.',
      revealWhen:
        'Asks whether there is a simple way to avoid surprises for lecturers in the meantime while IT adjusts the room settings.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'in the meantime',
        'meantime',
        'door sheet',
        'avoid clashes',
        'temporary',
        'check each morning',
        'prevent',
        'until it',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'I can spot clashes on the morning sheet and email lecturers before they walk over.',
      statementSimple:
        'I can check tomorrow’s bookings each morning and warn anyone who clashed in the meantime.',
      missedConsequence:
        'Lecturers keep walking into awkward clashes unnecessarily while waiting for college IT to adjust the two rooms.',
      betterQuestion:
        'Is there a quick way you can spot and head off clashes in the meantime while IT adjusts those room rules?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-outlook-broken-campus',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I worried the whole college room-booking system had stopped checking for clashes altogether.',
      truth:
        'Older lecture rooms still decline double bookings automatically. Only the two newly created rooms with the leftover open-day delegate setting are allowing overlaps.',
    },
  ],

  curveballs: [
    {
      id: 'cb-dean-complaint',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Oh, I just remembered the Dean has an accreditation panel booked in Oak Room on Thursday morning. If someone else books over her, I will never hear the end of it.',
      followUp: 'Can you make sure nobody double-books Oak Room before Thursday?',
      expectedResponse:
        'Acknowledge the Dean’s panel warmly without promising an unverified fix time, explain what college IT needs to change on those two rooms, confirm Owen’s morning check in the meantime and agree a clear update time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -4 },
    },
    {
      id: 'cb-goes-quiet-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement: 'Um... sorry, I am not quite sure what I am supposed to tell our IT desk.',
      followUp: 'Could you put that in one simple sentence I can pass straight on to IT?',
      expectedResponse:
        'Slow down kindly and give Owen one plain, jargon-free note explaining what IT should check on the two new rooms compared with the older ones.',
      minDifficulty: 'standard',
      effects: { patience: -2 },
    },
  ],
  allowedCurveballs: ['deadline', 'go-silent', 'previous-bad-experience', 'unsupported-guarantee'],

  expectedDiscoveryAreas: [
    'Whether other campus rooms have double bookings',
    'When the two rooms were set up',
    'What changed around open day',
    'How clashing bookings appear on the calendar',
    'How to avoid surprises meanwhile',
    'Who holds room admin access',
  ],
  successCriteria: [
    'Reassures Owen warmly and guides him from vague statements to clear facts with one plain question at a time.',
    'Confirms older lecture rooms still decline clashes, isolating the issue to the two refurbished rooms.',
    'Discovers the rooms were created last week with a temporary open-day delegate setting left turned on.',
    'Uses plain everyday language without Exchange jargon and checks how Owen can head off clashes in the meantime.',
    'Agrees clear next steps involving college IT to match the two rooms to the older room rules, plus a specific callback time.',
  ],
  coachingFocus: ['opening-rapport', 'scoping-discovery', 'clarity'],
  careExpectations: {
    communicate: [
      'Turns vague replies into crisp facts using one simple question at a time, and explains room booking settings in everyday words.',
    ],
    accountable: [
      'Takes clear ownership of documenting findings for college IT, avoids promising when IT will complete the change and agrees a specific follow-up time.',
    ],
    resourceful: [
      'Compares the two refurbished rooms against older lecture rooms, uncovers the leftover open-day setting and agrees a morning check in the meantime.',
    ],
    empathetic: [
      'Reassures an anxious facilities assistant kindly so he feels supported rather than embarrassed about not knowing technical terms.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using unexplained Exchange jargon like resource mailbox booking delegates or calendar processing parameters.',
    'Assuming the whole college calendar service is broken before asking about older rooms.',
    'Telling Owen to change admin room policies himself when he has no IT access.',
    'Ending without giving him a plain summary for college IT and an update time.',
  ],
  goodBehaviours: [
    'Greeting Owen reassuringly and asking one focused question at a time.',
    'Asking whether older lecture rooms across campus still decline overlapping bookings properly.',
    'Asking when the two refurbished rooms were set up and whether any temporary setting was used.',
    'Checking what clashing invitations look like on the room calendar.',
    'Agreeing a simple interim check for upcoming meetings and a clear follow-up time.',
  ],
  expectedOutcome:
    'Owen feels reassured, understands in plain words that a leftover temporary open-day delegate setting on the two new rooms likely explains why they accept clashes while older rooms do not, knows how to watch for clashes in the meantime and knows when he will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): older lecture rooms at Bellows College still decline double bookings properly, while only the two refurbished meeting rooms created last week allow clashes because a temporary delegate booking setting was left turned on for open day. Both overlapping requests show as accepted. Owen is anxious, novice and vague. A strong call reassures him kindly, uses one simple question at a time to compare against older rooms and uncover the open-day setting, avoids technical jargon, confirms an interim check and sets a clear follow-up time.',
} satisfies ScenarioInput;

export default scenario;
