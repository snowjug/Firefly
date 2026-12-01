import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (first contact). Everything here is fictional: people, organisation and case.
// OneDrive for Business is a real product, so the scenario describes only what the customer sees
// and was told, never how malware behaves or how restore windows operate internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): late last night
// Evelyn opened an unexpected invoice attachment on her home laptop while OneDrive sync was running,
// and the altered files uploaded to the cloud. That home laptop is still powered on and connected
// to Wi-Fi right now, so disconnecting it immediately is essential to stop further damage before
// involving her security/IT team and rolling OneDrive back to yesterday's healthy state. She has
// not yet alerted her company IT or security lead.
//
// Evelyn is angry, alarmed and demanding immediate guarantees. A strong call stays calm, takes
// clear ownership, acknowledges the financial and board stress, asks careful questions without
// blaming her, uncovers the still-connected home laptop and urges immediate disconnection and IT
// security involvement before any cloud restore, promises no guaranteed recovery and sets a firm
// update schedule.

const scenario = {
  id: 'onedrive-mass-file-encryption-restore',
  version: 1,
  title: 'Synced OneDrive spreadsheets changed endings and will not open',
  shortTitle: 'OneDrive spreadsheets will not open',
  listSummary:
    'A finance director reports hundreds of OneDrive spreadsheets gained strange endings and refuse to open.',
  summary:
    'Evelyn Cho is finance director at Best For You Organics. In this Sev A advanced incident, hundreds of synced OneDrive spreadsheets and board folders suddenly gained strange endings and will not open. She is angry, alarmed and demanding immediate action. Practise calm containment, ownership, honest recovery steps and clear update times.',
  tags: ['OneDrive', 'recovery', 'security incident', 'Sev A', 'challenge'],
  estimatedMinutes: 15,

  product: { id: 'onedrive-business', area: 'Restore and recovery' },
  caseReference: 'SIM-510020',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'data-missing',
  impact: 'high',
  startingTemperature: 'angry',
  proficiency: 'intermediate',
  style: 'demanding',
  callStage: 'first-contact',
  difficulty: 'challenge',

  persona: {
    name: 'Evelyn Cho',
    speaker: 'female',
    role: 'Finance Director',
    organisation: 'Best For You Organics',
    background:
      'Evelyn oversees all financial reporting, supplier payments and board packs at Best For You Organics. She relies heavily on Excel and OneDrive every day, understands business risk keenly, and is alarmed rather than deeply technical about cybersecurity. Right now fear for her quarterly board figures makes her forceful and urgent.',
    voice:
      'Urgent, angry and demanding. Speaks rapidly, pushes for immediate reassurance and asks who is taking charge right now. Never abusive, but bristles if blamed or lectured; steadies when someone takes calm command, gives clear containment steps in plain words and commits to an exact callback time.',
  },
  environment: {
    details: [
      'Evelyn keeps financial forecasts, payroll workings and board folders synced in OneDrive for Business.',
      'She accesses her synced OneDrive files from her office workstation and from a laptop she uses at home.',
      'Best For You Organics has a small internal IT and security lead who manages Microsoft 365 accounts.',
      'Several finance folders are shared with senior accountants preparing quarterly board figures.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Only Evelyn’s personal finance folders so far.' },
    medium: {
      count: 7,
      summary: 'Evelyn and six senior accountants sharing the quarterly forecast folders.',
    },
    high: {
      count: 35,
      summary:
        'Thirty-five finance, procurement and executive staff relying on shared board and budget files.',
    },
  },
  customerObjective:
    'Stop the damage immediately, recover her finance spreadsheets cleanly and have one accountable engineer stay with her until the files are back.',
  customerExpectation:
    'A named owner who takes charge straight away, explains in plain words what to stop first in the meantime, stays honest about recovery, and says when she will hear back.',
  desiredOutcome:
    'Evelyn knows who owns the case, takes immediate containment action in the meantime, alerts her IT security lead, understands the safe restore path in plain words, and knows when she will hear back.',
  previousTroubleshooting: [
    'Evelyn tried renaming two unreadable spreadsheets back to their normal endings, and Excel still refused to open them.',
    'Evelyn restarted her office workstation to see if the strange file endings disappeared.',
  ],
  recentChanges: [
    'Evelyn finished updating the quarterly finance pack at her office desk yesterday evening without any trouble.',
  ],

  publicBrief: {
    issue:
      'Hundreds of synced OneDrive spreadsheets and board folders gained strange endings and will not open.',
    impact: {
      low: 'One director’s working folders will not open, with time before the next board review.',
      medium:
        'Shared finance folders will not open, stalling six accountants on quarterly figures.',
      high: 'Hundreds of finance and board files are unreadable ahead of a critical board review.',
    },
    objective:
      'Stay calm, take immediate ownership, uncover containment risks without blame and agree recovery steps.',
    knownContext:
      'Evelyn Cho is finance director at Best For You Organics. She is angry, alarmed and demanding immediate answers.',
    environment:
      'OneDrive for Business syncing critical finance spreadsheets across work and home devices.',
  },
  brief: {
    situation:
      'A finance director is calling because hundreds of synced spreadsheets and board folders in OneDrive suddenly gained strange extra endings and will not open. She is angry, frightened for her data and demanding immediate action.',
    goal: 'Take calm ownership early, ask careful questions without blame to uncover where the changes began and whether a device is still active, prioritise immediate containment before any restore, and set clear next steps and update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot inspect her OneDrive or devices in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Hundreds of my synced finance spreadsheets and board folders in OneDrive suddenly have strange extra endings and will not open.',
  impactVariants: {
    low: {
      summary:
        'It looks limited to my own folders right now, yet these are critical finance models.',
      detail:
        'Only my own OneDrive folders appear touched so far, and the board does not meet until next week, but I cannot afford to lose a single forecast.',
      deadline: 'I need a clear containment and recovery plan today.',
    },
    medium: {
      summary:
        'Six senior accountants share those quarterly forecast folders, and all of our work is locked up.',
      detail:
        'Me and six senior accountants share those OneDrive folders for the quarterly forecast. Nobody can open a single sheet this morning.',
      deadline: 'Our draft quarterly review goes to the chief executive tomorrow morning.',
    },
    high: {
      summary:
        'Hundreds of board and finance files are unreadable, and thirty-five staff depend on them for tomorrow’s board pack.',
      detail:
        'Thirty-five finance, procurement and executive staff rely on those shared board and budget folders. Every single spreadsheet gained a bizarre ending overnight and will not open.',
      deadline:
        'Our quarterly board meeting starts tomorrow morning and we have zero readable packs.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I raised an urgent case earlier because hundreds of my OneDrive spreadsheets gained strange endings and will not open, and nobody called me back.',
      brief:
        'Evelyn raised an urgent case earlier about altered, unreadable OneDrive spreadsheets and has had no callback.',
    },
    escalated: {
      opening:
        'This is my second call about hundreds of our OneDrive finance spreadsheets turning unreadable, and I still have no owner taking charge.',
      brief:
        'Evelyn contacted support earlier about unreadable altered OneDrive spreadsheets and demands immediate ownership and action.',
    },
    closure: {
      opening:
        'I am calling to confirm our finance spreadsheets are restored cleanly and syncing safely before we close this incident.',
      brief:
        'Evelyn expects to verify that restored files open normally and confirm safe next steps before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this morning',
      summary:
        'Evelyn reported that hundreds of synced OneDrive spreadsheets gained strange endings and refused to open. No callback has arrived yet.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-strange-endings',
      text: 'Almost every file in my finance folders now has a strange jumble of letters tacked onto the end of its name, and Excel says the file format is unreadable.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'Even renaming two sheets back to normal did nothing; Excel still refused to open them.',
      simple:
        'Hundreds of my spreadsheets have strange extra letters at the end of their names, and Excel cannot open them.',
    },
    {
      id: 'kf-tried-rename-restart',
      text: 'I tried renaming two spreadsheets back and restarted my office workstation, and nothing helped.',
      intents: ['already_tried'],
      simple: 'I tried renaming two files and restarted my office computer. Nothing helped.',
    },
    {
      id: 'kf-devices-used',
      text: 'I work on my office workstation during the day, and I also have a personal laptop at home signed into my work OneDrive.',
      intents: ['environment'],
      cues: ['devices', 'computers', 'laptop', 'other device', 'home', 'synced to', 'where else'],
      simple: 'I use my office computer at work and a laptop at home signed into my work OneDrive.',
    },
    {
      id: 'kf-want-files-back',
      text: 'I want this stopped right now, I want our board spreadsheets back safely, and I want one person owning this with me.',
      intents: ['expected_outcome'],
      simple: 'I want this stopped now, our spreadsheets back safely, and one person owning this.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-first-seen',
      intents: ['timing_onset'],
      text: 'Everything looked normal when I logged off yesterday, then I walked in this morning and saw the mess.',
      confirmedText:
        'Looking at the file modified times in my folder, the strange changes all carry timestamps from around half past ten last night.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-security-alerts',
      intents: ['error_message', 'environment'],
      cues: ['defender', 'antivirus', 'security alert', 'endpoint', 'ransomware alert'],
      text: 'I have no idea whether any security console flashed an alert overnight. Our IT and security lead would be the one who sees that.',
      whoKnows: 'our IT and security lead',
    },
    {
      id: 'uf-tenant-restore-settings',
      intents: ['environment', 'account_details'],
      cues: ['backup policy', 'restore retention', 'admin settings', 'versioning setting'],
      text: 'I do not know how long our company keeps OneDrive restore history. IT set all of that up.',
      whoKnows: 'our IT and security lead',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-organic-launch',
      text: 'We are launching a new organic juice line next month, so finance was already working late every evening.',
    },
    {
      id: 'if-office-alarm',
      text: 'There was a fire drill in our building twenty minutes ago, so my nerves are already on edge.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-clicked-home-attachment',
      importance: 'critical',
      label: 'Opened an unexpected invoice attachment on her home laptop',
      statement:
        'Wait... late last night I was checking emails on my home laptop while OneDrive was running, and I clicked an unexpected supplier invoice attachment that popped up a weird box and closed itself.',
      partialStatement: 'I did open one odd email attachment on my home machine late last night.',
      revealWhen:
        'Asks carefully whether anything unusual happened on any synced device yesterday evening, such as opening an attachment, link or download.',
      intents: ['recent_changes'],
      partialIntents: ['timing_onset'],
      cues: [
        'attachment',
        'email',
        'link',
        'clicked',
        'download',
        'unusual',
        'home laptop',
        'last night',
        'something opened',
        'ransomware',
        'suspicious',
        'malware',
      ],
      hint: 'I briefly checked work email on my home laptop late last night.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'I opened a suspicious supplier invoice attachment on my home laptop last night while OneDrive was syncing.',
      statementSimple:
        'Late last night I clicked an unexpected invoice attachment on my home laptop while OneDrive was running.',
      missedConsequence:
        'Without identifying the suspected source device and trigger, containment cannot focus on the compromised home laptop.',
      betterQuestion:
        'Did anything unusual happen on either your office computer or your home laptop last night, such as opening an unexpected attachment or file?',
    },
    {
      id: 'hf-home-laptop-still-online',
      importance: 'critical',
      label: 'Home laptop is still powered on and connected to Wi-Fi',
      statement:
        'My home laptop is actually still sitting switched on and connected to my home Wi-Fi in my study right now — my partner is at home and could turn its Wi-Fi off or unplug it in two minutes if needed.',
      revealWhen:
        'Asks whether the home laptop or suspected device is still switched on, connected to the internet or syncing.',
      intents: ['environment', 'workaround'],
      cues: [
        'still on',
        'switched on',
        'powered on',
        'connected',
        'offline',
        'disconnect',
        'wi-fi',
        'wifi',
        'unplug',
        'still syncing',
        'home laptop right now',
      ],
      hint: 'I left my home laptop running in my study when I rushed to the office this morning.',
      minDifficulty: 'starter',
      statementTerse:
        'My home laptop is still powered on and online in my study right now, though my partner can disconnect it.',
      statementSimple:
        'My home laptop is still on and connected to Wi-Fi at home right now. My partner can disconnect it straight away.',
      missedConsequence:
        'Attempting a OneDrive restore while the suspected laptop stays online risks re-corrupting restored files immediately.',
      betterQuestion:
        'Is that home laptop still powered on and connected to the internet right now?',
    },
    {
      id: 'hf-same-garbled-in-cloud',
      importance: 'important',
      label: 'Altered file suffixes appear online in OneDrive web too',
      knowledge: 'after-checking',
      checking: 'Hold on, I am opening OneDrive in my office web browser right now.',
      statement:
        'Yes, OneDrive in the web browser shows the exact same strange endings on the files online, so whatever happened last night clearly synced straight up to the cloud.',
      revealWhen:
        'Asks whether the strange file endings also appear online in OneDrive in a web browser, or only on one computer.',
      intents: ['reproducibility', 'affected_scope'],
      cues: [
        'browser',
        'online',
        'cloud',
        'onedrive web',
        'web version',
        'synced up',
        'other computer',
        'office computer',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'OneDrive in the web browser shows the exact same garbled endings synced to the cloud.',
      statementSimple:
        'OneDrive in the browser shows the same strange file endings online, so the changes synced up to the cloud.',
      missedConsequence:
        'The engineer misses confirmation that the cloud copy was overwritten and needs a point-in-time OneDrive restore after containment.',
      betterQuestion:
        'When you open OneDrive in a web browser from your office desk, do the files online show the same strange endings?',
    },
    {
      id: 'hf-clean-state-yesterday',
      importance: 'important',
      label: 'All finance folders were healthy yesterday evening',
      statement:
        'Every single spreadsheet and board folder was completely intact and healthy when I finished work around six o clock yesterday evening, so restoring our files to before dinner last night would put us right back where we left off.',
      revealWhen:
        'Asks when the files were last known to be completely healthy, to identify a safe restore point.',
      intents: ['timing_onset', 'workaround'],
      cues: [
        'last healthy',
        'last clean',
        'last known good',
        'roll back',
        'rollback',
        'restore point',
        'yesterday',
        'before last night',
        'when were they fine',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Every file was clean at six yesterday evening, giving a clear restore point.',
      statementSimple:
        'All the files were completely fine at six yesterday evening, so yesterday is a clean restore point.',
      missedConsequence:
        'Without pinning down the last known clean point, planning a safe OneDrive restore becomes guesswork.',
      betterQuestion:
        'When were those spreadsheets last completely healthy so we know a safe point to restore back to?',
    },
    {
      id: 'hf-security-not-alerted',
      importance: 'helpful',
      label: 'Company IT and security lead has not been alerted yet',
      statement:
        'I have not told our IT and security lead yet — I panicked and rang Microsoft straight away hoping you could unlock my files before anyone else knew.',
      revealWhen:
        'Asks whether her company IT or security team has been informed or is already involved.',
      intents: ['account_details'],
      cues: [
        'security team',
        'it team',
        'security lead',
        'informed',
        'told it',
        'reported',
        'who else knows',
        'administrator',
      ],
      minDifficulty: 'challenge',
      statementTerse: 'I have not alerted our IT and security lead yet; I called Microsoft first.',
      statementSimple:
        'I have not told our IT and security lead yet because I called Microsoft first.',
      missedConsequence:
        'Her internal security team is left blind to an active suspected compromise on an employee device synced to company data.',
      betterQuestion:
        'Have you alerted your company IT or security lead yet so they can help contain this alongside us?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-restore-before-disconnect',
      statement:
        'Cannot we just roll OneDrive back to yesterday right this second while we talk, without worrying about my home laptop?',
      truth:
        'Restoring OneDrive while a suspected compromised device is still powered on and syncing risks overwriting the restored files straight away; disconnecting the home laptop and alerting IT security must come first.',
    },
  ],

  curveballs: [
    {
      id: 'cb-guarantee-all-files',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Tell me honestly right now: can you guarantee that rolling OneDrive back will recover every single board spreadsheet intact?',
      followUp: 'I need to know for certain before I walk into the chief executive’s office.',
      expectedResponse:
        'Stay calm and honest: do not guarantee a complete restore before containment and inspection, explain plainly why disconnecting the home laptop first gives the best chance of a clean restore to yesterday, and give a specific update time.',
      minDifficulty: 'starter',
      effects: { temperature: 6, patience: -5 },
    },
    {
      id: 'cb-ask-manager-panic',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'This is our entire company finances on the line. Get a senior security manager on the phone right now!',
      followUp: 'I want someone senior owning this immediately.',
      expectedResponse:
        'Acknowledge the gravity calmly, state clearly that you own the case right now, walk her straight into immediate containment (disconnecting the home laptop and looping in IT security) while arranging specialist help.',
      minDifficulty: 'standard',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-board-morning-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9, whenImpactUnacknowledged: true },
      statement:
        'Our quarterly board meeting starts at nine tomorrow morning. If those spreadsheets are not back, I have nothing to present.',
      followUp: 'What exactly happens in the next thirty minutes to protect tomorrow morning?',
      expectedResponse:
        'Acknowledge tomorrow’s board deadline empathetically without promising a fix time, spell out the immediate thirty-minute containment sequence and set a firm next update time.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, patience: -6 },
    },
  ],
  allowedCurveballs: ['unsupported-guarantee', 'ask-manager', 'deadline', 'challenge-credibility'],

  expectedDiscoveryAreas: [
    'Whether the strange endings show online in the browser',
    'Which synced devices exist and whether any stay online',
    'Anything unusual opened on a device last night',
    'When the files were last completely healthy',
    'Whether company IT and security are involved',
  ],
  successCriteria: [
    'Takes calm ownership early and acknowledges the intense financial and board anxiety without panicking or lecturing.',
    'Discovers the home laptop invoice attachment without shaming or blaming Evelyn.',
    'Uncovers that the home laptop is still powered on and online, and prioritises disconnecting it before attempting any restore.',
    'Encourages looping in her company IT and security lead promptly and identifies yesterday evening as the clean restore point.',
    'Handles guarantee, manager and deadline pressure calmly, promises nothing unverified and agrees a concrete callback time.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Speaks calmly and plainly during a frightening incident, giving clear step-by-step containment priorities and a crisp summary.',
    ],
    accountable: [
      'Takes named ownership straight away, refuses unverified recovery guarantees, brings in specialist guidance and sets a firm update time.',
    ],
    resourceful: [
      'Checks browser sync status, uncovers the still-online home laptop without blame, insists on disconnecting it before restore and engages IT security.',
    ],
    empathetic: [
      'Calms Evelyn’s panic without shaming her over the attachment, recognising what is at stake for tomorrow’s board meeting.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Blaming or lecturing Evelyn for clicking a suspicious invoice attachment on her home laptop.',
    'Advising an immediate OneDrive restore before checking whether the suspected home laptop is disconnected.',
    'Guaranteeing that every spreadsheet will definitely come back untouched.',
    'Failing to urge her to notify her company IT and security lead promptly.',
  ],
  goodBehaviours: [
    'Lowering tension with calm, named ownership and acknowledging the board pressure right away.',
    'Asking gently about all synced devices and anything unusual opened last night without judgment.',
    'Prioritising disconnecting the online home laptop immediately before planning a restore back to yesterday.',
    'Encouraging her to loop in her IT security lead and agreeing an exact short callback time.',
  ],
  expectedOutcome:
    'Evelyn feels steadied with one named owner, has her partner disconnect the still-online home laptop immediately to halt further sync damage, alerts her company IT and security lead, understands the safe path to explore rolling OneDrive back to yesterday, and knows exactly when she will hear back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): Evelyn opened an unexpected invoice attachment on her home laptop late last night while OneDrive sync was running, syncing altered unreadable files up to the cloud. That home laptop is still powered on and online, so disconnecting it immediately must happen before attempting a OneDrive restore to yesterday evening, and her company IT/security lead has not been told yet. Evelyn is angry, frightened and demanding. A strong call takes calm ownership, never shames her, prioritises immediate containment (disconnecting the home laptop and alerting IT security) ahead of restore, promises no guaranteed outcome and sets a firm update time.',
} satisfies ScenarioInput;

export default scenario;
