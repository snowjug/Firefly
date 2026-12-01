import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (escalated). Everything here is fictional: people, organisation and case.
// Outlook is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): clinic
// appointment calendar updates entered in Outlook on the web DO appear straight away for reception
// staff on desktops, ruling out a full calendar service outage. Clinicians' mobile calendars froze
// right after the clinic's IT provider pushed an overnight mobile security sync change. Clinicians
// already carry a printed morning appointment sheet offering partial interim cover for the next two
// hours, while the external IT provider's senior technician is tied up in another briefing for an
// hour.
//
// Rachel is angry, intermediate and demanding on an escalated call with patients waiting in clinic.
// A strong call takes ownership straight away without defending or deflecting, names the patient
// care pressure, isolates desktop/web versus mobile sync, discovers the overnight security sync
// change and printed cover sheet, checks who can act on the IT provider side, handles manager and
// guarantee pressure calmly, and sets a clear update cadence.

const scenario = {
  id: 'outlook-calendar-sync-outage-clinic',
  version: 1,
  title: 'Clinic appointment calendars stopped syncing across devices',
  shortTitle: 'Clinic calendars stopped syncing',
  listSummary:
    'A clinic director escalates after appointment calendars stop syncing between reception and clinicians.',
  summary:
    'Sev A escalated outage call. Rachel Okonkwo directs clinic operations at Lamna Healthcare. Appointment calendar updates in Outlook have stopped syncing between reception desktops and clinicians’ mobile devices, and earlier contact gave her no owner. She is angry and demanding. Practise immediate ownership, de-escalation, crisis scoping and firm update commitments.',
  tags: ['outlook', 'calendar', 'outage', 'sev-a', 'advanced'],
  estimatedMinutes: 14,

  product: { id: 'outlook', area: 'Calendars and scheduling' },
  caseReference: 'SIM-510008',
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
    name: 'Rachel Okonkwo',
    speaker: 'female',
    role: 'Clinic Operations Director',
    organisation: 'Lamna Healthcare',
    background:
      'Rachel oversees daily patient flow, reception desks and specialist consultation rooms across Lamna Healthcare’s outpatient clinics. She understands everyday scheduling and device terms, leaves technical policy changes to an external IT provider, and answers directly to clinical directors when patient slots run late.',
    voice:
      'Firm, urgent and demanding. Speaks directly about waiting patients and room clashes, cuts through vague reassurance and demands to know who owns the case and when she will get an update. Never personally abusive. Responds well to calm ownership, sharp questions and honest times.',
  },
  environment: {
    details: [
      'Receptionists enter cancellations, walk-ins and room moves into shared Outlook clinic calendars from desktop PCs.',
      'Clinicians move between consultation rooms checking updated patient lists on clinic mobile devices.',
      'Lamna Healthcare runs three busy outpatient clinics sharing central reception booking desks.',
      'An external IT provider manages mobile security settings and Microsoft 365 policies for the clinics.',
    ],
  },
  affectedUsers: {
    low: { count: 5, summary: 'Five clinicians and receptionists in one outpatient wing.' },
    medium: {
      count: 22,
      summary: 'Twenty-two clinicians and reception staff across the main clinic site.',
    },
    high: {
      count: 65,
      summary: 'Sixty-five clinicians and reception staff across all three outpatient clinics.',
    },
  },
  customerObjective:
    'Restore appointment calendar syncing to clinicians’ mobile devices urgently, protect patient appointments safely in the meantime and have one named owner updating her.',
  customerExpectation:
    'A named owner who takes charge straight away, explains in plain words what is being checked, agrees how reception protects patient slots in the meantime and states specific update times.',
  desiredOutcome:
    'Rachel has one named owner driving investigation with her IT provider, a safe holding plan for appointments in the meantime and an agreed update rhythm.',
  previousTroubleshooting: [
    'Rachel asked two clinicians to close the mobile app and restart their phones. Their schedules stayed frozen.',
    'Rachel had reception enter a test slot from the front desk, and it still never reached the clinicians’ phones.',
  ],
  recentChanges: [
    'Rachel confirmed reception did not alter any clinic room names or booking workflows this week.',
  ],

  publicBrief: {
    issue:
      'Rachel reports clinic appointment calendars stopped syncing updates between reception desktops and clinicians mobile devices.',
    impact: {
      low: 'One wing risks missed room swaps, though reception can phone through changes.',
      medium: 'Main clinic clinicians are missing cancellations and walk-in updates on mobile.',
      high: 'All three outpatient clinics face missed patient slots and room clashes.',
    },
    objective:
      'Take ownership early, isolate where sync broke, protect patient slots and agree update times.',
    knownContext:
      'Rachel Okonkwo is Clinic Operations Director at Lamna Healthcare. She is angry, demanding and under live clinical pressure.',
    previousContact:
      'Rachel logged an urgent case earlier this morning about frozen mobile calendars and was promised a callback that never came.',
    environment:
      'Shared Outlook appointment calendars across reception desktops and clinicians mobile devices. You cannot view their tenant here.',
  },
  brief: {
    situation:
      'A Clinic Operations Director is escalating an active outage where Outlook appointment calendars stopped syncing updates between reception desktops and clinicians’ mobile devices. Patients are already arriving and earlier contact left her without an owner.',
    goal: 'Take immediate ownership, acknowledge the patient-care pressure, isolate desktop/web versus mobile sync, uncover the overnight change and interim cover sheet, coordinate around IT availability and commit to firm update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see the clinic’s calendars or mobile policies in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Our clinic appointment calendars stopped syncing updates between reception desktops and clinicians’ mobile devices.',
  impactVariants: {
    low: {
      summary:
        'One outpatient wing is affected right now and reception is having to chase five clinicians by hand.',
      detail:
        'Five clinicians in our east wing are not seeing late cancellations or room swaps on their mobiles. Reception can ring rooms one by one, yet it slows down patient check-in.',
      deadline: 'The wing’s busiest consultation block begins in three hours.',
    },
    medium: {
      summary:
        'Twenty-two clinicians at our main clinic are missing live cancellations and urgent walk-ins.',
      detail:
        'Reception updates appointment slots every few minutes, yet twenty-two clinicians’ mobiles still show yesterday’s schedule. Rooms are already getting mixed up.',
      deadline: 'Our afternoon outpatient sessions start in two hours.',
    },
    high: {
      summary:
        'Sixty-five staff across all three outpatient clinics are running blind on patient changes while waiting rooms fill up.',
      detail:
        'Sixty-five clinicians and receptionists across three clinics depend on live appointment updates. Patients are arriving for rescheduled slots that clinicians cannot see on their mobiles.',
      deadline:
        'Our afternoon specialist clinics begin in two hours and cannot run safely without updated lists.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling back on our urgent calendar outage case because clinicians’ mobiles still are not updating and nobody called me back.',
      brief:
        'Rachel logged an urgent clinic calendar outage earlier and received no update while mobiles remain frozen.',
    },
    escalated: {
      opening:
        'This is my second call about our clinic appointment calendars failing to sync, and I still have nobody taking ownership while patients wait.',
      brief:
        'Earlier contact failed to assign an owner while clinic appointment sync remains broken on clinicians’ mobiles.',
    },
    closure: {
      opening:
        'Clinicians’ mobiles are pulling through appointment changes properly again, so I am calling to confirm we can close this and prevent a repeat.',
      brief:
        'Rachel expects confirmation that sync is stable across devices, a plain explanation of what happened and steps to stop it recurring.',
    },
  },
  priorHistory: [
    {
      when: 'Ninety minutes ago',
      summary:
        'Rachel reported that clinic appointment calendar updates were not reaching clinicians’ mobile devices. A case was logged and she was promised an urgent callback.',
    },
    {
      when: 'Since then',
      summary: 'No engineer has taken ownership or contacted her.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-mobiles-frozen',
      text: 'Reception adds walk-ins and cancels slots on their desktops, yet clinicians’ mobile calendars stay stuck on last night’s list with no new updates.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'There is no warning banner on the phones either, so clinicians do not even realise their list is stale.',
      simple:
        'Reception enters changes on desktops, but clinicians’ phones stay stuck on last night’s list.',
    },
    {
      id: 'kf-sync-restored',
      text: 'Test room moves and cancellations entered by reception now show on clinicians’ phones within seconds.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Reception updates now reach clinicians’ phones within seconds.',
    },
    {
      id: 'kf-clinic-devices',
      text: 'Reception works on desktop PCs at the front desks, while clinicians carry clinic-managed smartphones between rooms.',
      intents: ['environment'],
      simple: 'Reception uses desktop PCs, and clinicians carry clinic smartphones.',
    },
    {
      id: 'kf-tried-restarts',
      text: 'Two clinicians restarted their phones and reception entered a fresh test appointment, and nothing came through.',
      intents: ['already_tried'],
      simple: 'Clinicians restarted phones and reception ran a test slot, with no update.',
    },
    {
      id: 'kf-no-callback',
      text: 'I raised this ninety minutes ago and was told an engineer would ring straight back. Nobody ever did.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called ninety minutes ago and never received the promised callback.',
    },
    {
      id: 'kf-want-ownership',
      text: 'I need one named owner taking charge of this now, an honest update schedule and a safe plan for clinic sessions.',
      intents: ['expected_outcome'],
      simple: 'I need one named owner, honest update times and a safe clinic plan.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-noticed-morning',
      intents: ['timing_onset'],
      text: 'It looked fine when we closed yesterday evening, and nothing updated once clinics opened today.',
      confirmedText:
        'The first clinic receptionist spotted it around half past eight this morning when a cancelled slot stayed on a doctor’s phone.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-email-on-phones',
      intents: ['reproducibility', 'environment'],
      cues: [
        'emails on phones',
        'email syncing',
        'mail working',
        'other apps',
        'mobile mail',
        'messages on phones',
      ],
      checking: 'One moment, I am checking with our lead nurse beside me about her phone.',
      text: 'She says new emails have also stopped refreshing properly on her phone since early this morning.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-policy-details',
      intents: ['environment', 'account_details'],
      cues: ['intune', 'conditional access', 'mdm', 'activesync', 'policy name', 'exact setting'],
      text: 'I do not know the exact mobile security rule names. Our external IT provider manages all of that.',
      whoKnows: 'our external IT provider',
    },
    {
      id: 'uf-sign-in-logs',
      intents: ['error_message', 'reproducibility'],
      cues: ['sign-in logs', 'audit logs', 'admin portal', 'device logs', 'exact error'],
      text: 'Nobody at the clinic desk has admin portal access to inspect device logs. Our IT provider holds those accounts.',
      whoKnows: 'our external IT provider',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-parking-works',
      text: 'Roadworks outside the main entrance already delayed half our early patients by ten minutes.',
    },
    {
      id: 'if-flu-clinic',
      text: 'We are also prepping an extra weekend vaccination bay for next month.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-web-calendar-shows-updates',
      importance: 'critical',
      label: 'Outlook on the web updates fine for reception',
      statement:
        'Changes reception makes in Outlook on the web do show up straight away for other receptionists on their desktops. It is strictly the clinicians’ mobile devices that stopped pulling new updates.',
      partialStatement: 'Reception desks can still see each other’s bookings fine.',
      revealWhen:
        'Asks whether updates appear in Outlook on the web or between desktop receptionists, or whether every device is frozen.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['problem_description'],
      cues: [
        'outlook on the web',
        'web',
        'browser',
        'desktops',
        'other receptionists',
        'reception see',
        'all devices',
        'only mobile',
        'just mobile',
        'still sync',
        'working anywhere',
      ],
      hint: 'Oddly, the front desks can still see each other’s changes when they look on the web.',
      minDifficulty: 'starter',
      statementTerse: 'Outlook on the web updates fine for reception desktops. Only mobiles froze.',
      statementSimple:
        'Changes made in Outlook on the web appear right away for reception desktops. Only mobile calendars froze.',
      missedConsequence:
        'Without isolating web and desktop versus mobile, the engineer treats it as a broken shared calendar instead of a mobile sync block.',
      betterQuestion:
        'Do appointment changes show up in Outlook on the web or on other reception desktops, or is it only clinicians’ mobile devices that stopped updating?',
    },
    {
      id: 'hf-security-sync-change',
      importance: 'critical',
      label: 'Security sync change pushed overnight by IT provider',
      statement:
        'Our external IT provider sent an email at midnight saying they rolled out a mobile security sync change overnight. Mobile calendars have been frozen ever since.',
      revealWhen:
        'Asks whether anything changed overnight on the clinic’s mobile policies, security settings or IT systems.',
      intents: ['recent_changes'],
      cues: [
        'change',
        'changed',
        'overnight',
        'last night',
        'security',
        'policy',
        'update',
        'updated',
        'maintenance',
        'it provider',
        'sync change',
        'rolled out',
      ],
      hint: 'Our external IT provider did send a midnight notice about a mobile security change.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse: 'Our IT provider rolled out a mobile security sync change overnight.',
      statementSimple:
        'Our external IT provider rolled out a mobile security sync change overnight, right before phones froze.',
      missedConsequence:
        'The overnight security sync change is missed, leaving investigation aimed at Outlook calendars instead of mobile access policy.',
      betterQuestion:
        'Did your IT team or provider roll out any mobile security or sync changes overnight?',
    },
    {
      id: 'hf-printed-morning-sheet',
      importance: 'important',
      label: 'Printed morning sheet gives two hours of runway',
      statement:
        'Clinicians do already have a printed morning appointment sheet in every room, which gives us partial cover for the next two hours while reception phones through urgent changes.',
      revealWhen:
        'Asks whether clinicians have any backup list, printed schedule or interim way to see appointments safely while mobile sync is checked.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'in the meantime',
        'meantime',
        'printed',
        'paper',
        'backup',
        'interim',
        'cover',
        'how are clinicians',
        'keep running',
        'alternative',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Clinicians have a printed morning appointment sheet covering the next two hours.',
      statementSimple:
        'Clinicians have a printed morning appointment sheet that gives partial cover for the next two hours.',
      missedConsequence:
        'The engineer misses both the existing safety buffer and the exact two-hour cliff before afternoon lists need attention.',
      betterQuestion:
        'Do clinicians have a printed schedule or another way to see appointments safely in the meantime?',
    },
    {
      id: 'hf-it-provider-gatekeeper',
      importance: 'important',
      label: 'External IT senior technician unavailable for an hour',
      statement:
        'Our external IT provider’s senior technician who handles mobile policies is in another hospital briefing for the next hour. Their helpdesk analyst can take logs now, though she cannot revert security rules without him.',
      revealWhen:
        'Asks who on the clinic’s technical side or IT provider is available right now to inspect or revert mobile settings.',
      intents: ['account_details'],
      cues: [
        'who can i work with',
        'technical contact',
        'it provider',
        'who is available',
        'who can revert',
        'who can change',
        'point of contact',
        'speak to',
        'reachable',
        'it team',
      ],
      minDifficulty: 'standard',
      availableAfterTurn: 2,
      minTrust: 25,
      statementTerse:
        'Our IT provider’s senior technician is tied up for an hour; only their helpdesk analyst is reachable now.',
      statementSimple:
        'Our IT provider’s senior technician is unavailable for an hour. Only their helpdesk analyst is available right now.',
      missedConsequence:
        'The engineer agrees actions requiring admin policy changes without accounting for the one-hour gap before the senior technician joins.',
      betterQuestion:
        'Who from your IT provider is available right now to work with us and adjust mobile settings if needed?',
    },
    {
      id: 'hf-clinic-update-rhythm',
      importance: 'helpful',
      label: 'Reception leads need half-hourly updates before afternoon',
      statement:
        'My reception leads across the three sites need a crisp update every half hour on my direct line so we know whether to print afternoon sheets early.',
      byImpact: {
        medium: {
          statement:
            'Our main reception lead needs an update every hour on my direct line so she knows whether to print afternoon lists early.',
          statementTerse:
            'Main reception needs an hourly update so we know whether to print afternoon sheets.',
          statementSimple:
            'Our main reception lead wants an update every hour so we can print afternoon sheets if needed.',
        },
        low: {
          statement:
            'The east wing receptionist just needs an update in an hour so she knows whether to keep phoning room swaps through.',
          statementTerse: 'East wing reception wants an update in an hour.',
          statementSimple: 'The east wing receptionist wants an update in one hour.',
        },
      },
      revealWhen:
        'Asks how often Rachel and her clinic leads need updates and the best way to reach her.',
      intents: ['expected_outcome', 'urgency_deadline'],
      cues: [
        'how often',
        'updates',
        'update you',
        'keep you posted',
        'keep you informed',
        'best number',
        'direct line',
        'next update',
        'call you back',
      ],
      minDifficulty: 'challenge',
      statementTerse:
        'Reception leads need half-hourly updates so we know whether to print afternoon sheets.',
      statementSimple:
        'My reception leads need an update every half hour so we know whether to print afternoon appointment sheets.',
      missedConsequence:
        'Clinics miss the window to prepare afternoon sheets because no update cadence was agreed.',
      betterQuestion:
        'How often do you and your reception leads need updates from me, and on which line?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-outlook-down-clinic',
      statement:
        'Outlook calendars are clearly down for us today, and nobody here changed a thing.',
      truth:
        'Outlook on the web and reception desktops still update immediately. The overnight mobile security sync change from the external IT provider is the most likely trigger to check collaboratively.',
    },
  ],

  curveballs: [
    {
      id: 'cb-ask-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 8, whenOwnershipUnclear: true },
      statement:
        'I have patients sitting in waiting rooms and nobody called me back for ninety minutes. Get a senior manager on this call right now.',
      followUp: 'I want someone accountable who will not drop this case again.',
      expectedResponse:
        'Stay steady and empathetic, confirm personal ownership right now, outline your immediate steps with her IT provider’s analyst, and offer a clear route to a duty manager without handing her off into limbo.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-afternoon-cliff',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 7, whenImpactUnacknowledged: true },
      statement:
        'Our printed morning sheets run out in two hours before afternoon specialist clinics begin. What are you doing right now to protect those patients?',
      followUp: 'Tell me concretely what happens in the next thirty minutes.',
      expectedResponse:
        'Acknowledge the two-hour window directly, avoid promising a fix time you cannot guarantee, explain immediate joint checks with the IT provider and suggest a clear decision checkpoint for printing afternoon sheets.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -7 },
    },
    {
      id: 'cb-guarantee-sync',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Can you guarantee clinicians’ mobiles will be syncing before afternoon clinics start, yes or no?',
      followUp: 'I need a clear commitment, not waffle.',
      expectedResponse:
        'Be straight that you cannot guarantee a fix before the IT provider’s senior technician checks the overnight rule, while committing to immediate log gathering, a specific update time and a timely trigger for printing backup sheets.',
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
    'Whether web and desktop calendars update',
    'What changed overnight',
    'How clinics cover appointments meanwhile',
    'Who from her IT provider is reachable',
    'What else stopped syncing on phones',
    'How often reception needs updates',
  ],
  successCriteria: [
    'Acknowledges the live patient impact and missed callback immediately and takes firm personal ownership.',
    'Isolates that Outlook on the web and reception desktops still update while clinicians’ mobiles froze.',
    'Discovers the external IT provider’s overnight security sync change without blaming or arguing.',
    'Identifies the printed morning sheet giving two hours of cover and the one-hour wait for the provider’s senior technician.',
    'Handles manager and guarantee pressure calmly, refuses unverified promises and commits to a crisp update cadence.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Uses calm, structured language suited to a high-stakes clinical operations lead and confirms times and plans succinctly.',
    ],
    accountable: [
      'Takes clear personal ownership, offers escalation cleanly if needed, declines unverified fix guarantees and commits to exact update times.',
    ],
    resourceful: [
      'Separates web/desktop from mobile sync, uncovers the overnight security sync change, leverages the printed sheet window and maps IT provider availability.',
    ],
    empathetic: [
      'Names the real pressure of waiting patients and room clashes without sounding defensive or rattled by urgency.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Telling Rachel immediately that her IT provider caused it and Microsoft cannot help.',
    'Promising clinicians’ phones will definitely sync before afternoon clinics start.',
    'Skipping acknowledgement of waiting patients and the ninety-minute delay.',
    'Planning around an IT technician without checking who is reachable right now.',
  ],
  goodBehaviours: [
    'Naming the patient-care pressure and stating clear personal ownership within the first minute.',
    'Asking whether receptionists see updates in Outlook on the web or on desktops.',
    'Asking calmly whether any mobile security or sync changes went out overnight.',
    'Checking what interim cover clinicians have and who at her IT provider can join right now.',
    'Setting a specific update time before the two-hour printed sheet window runs out.',
  ],
  expectedOutcome:
    'Rachel has one named owner coordinating immediate log checks with her IT provider’s helpdesk ahead of the senior technician joining in an hour, a clear contingency around the printed sheets and an agreed update cadence.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): reception updates in Outlook on the web still appear immediately on desktops, while clinicians’ mobile calendars froze after the clinic’s external IT provider pushed a mobile security sync change overnight. Clinicians have a printed morning appointment sheet giving partial cover for two hours, and the IT provider’s senior technician is unavailable for an hour. Rachel is angry, intermediate and demanding on an escalated call. A strong call takes immediate ownership, names patient impact, separates web/desktop from mobile, uncovers the overnight change, printed cover and IT availability, handles manager and guarantee demands calmly and sets a strict update rhythm.',
} satisfies ScenarioInput;

export default scenario;
