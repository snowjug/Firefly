import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact), with a non-native English speaker. Everything here is
// fictional: people, organisation and case. OneDrive for Business is a real product, so the
// scenario describes only what the customer sees and was told, never how desktop sync handles file
// names internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): files saved in
// Lina's own personal notes folder still sync normally. Only one deeply nested client-bid folder
// she created yesterday afternoon stalls with a warning, because the nested folder names are very
// long and include symbols copied from a client spreadsheet. She can email one review drawing to
// her architect this afternoon while the folder names are shortened.
//
// Lina is calm, careful, non-technical and speaks English as a second language. A strong call uses
// short plain sentences without idioms, checks whether other folders still sync, uncovers the deep
// folder and copied symbols, reassures her that her drawings are safe, gives one simple step at a
// time and agrees when she will hear back.

const scenario = {
  id: 'onedrive-sync-paused-path-characters',
  version: 1,
  title: 'OneDrive sync stuck with warning and drawings not uploading',
  shortTitle: 'OneDrive sync stuck with warning',
  listSummary:
    'An architectural drafter says her OneDrive icon shows a warning and new drawings stop uploading.',
  summary:
    'Lina Novak drafts architectural plans at Fabrikam Design. In this Sev C foundation call, her OneDrive desktop sync icon stays stuck with a warning and new drawings are not uploading. English is her second language, and she is calm and careful. Practise simple wording, patient scoping and clear step-by-step guidance.',
  tags: ['OneDrive', 'desktop sync', 'non-native speaker', 'Sev C', 'starter'],
  estimatedMinutes: 9,

  product: { id: 'onedrive-business', area: 'Desktop sync' },
  caseReference: 'SIM-510018',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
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
  style: 'non-native',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Lina Novak',
    speaker: 'female',
    role: 'Architectural Drafter',
    organisation: 'Fabrikam Design',
    background:
      'Lina prepares floor plans and elevation drawings at Fabrikam Design, a small architecture practice. She is thorough and calm with her drawing software, but she is not technical about cloud storage. English is her second language, so she speaks steadily and asks when a word is unfamiliar.',
    voice:
      'Calm, polite and careful. Speaks in simple sentences without contractions or slang, and prefers one clear question or step at a time. Feels reassured when the engineer uses everyday words and checks that she understood.',
  },
  environment: {
    details: [
      'Lina works on a Windows laptop in the Fabrikam Design studio and saves drawings inside her synced OneDrive folder.',
      'Her drawings are shared with project architects once they finish uploading to OneDrive.',
      'Her studio internet connection and email are working normally.',
      'An external IT support provider looks after studio laptops. Lina does not change system settings herself.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Only Lina on her own drawing laptop.' },
    medium: {
      count: 4,
      summary: 'Four drafters in the project studio sharing the same bid folder.',
    },
    high: {
      count: 14,
      summary: 'Fourteen studio staff preparing drawings ahead of a council bid submission.',
    },
  },
  customerObjective:
    'Understand why her OneDrive warning will not clear, get her new drawings uploading safely and make sure nothing is lost.',
  customerExpectation:
    'Someone patient who explains in plain words what is going on, takes charge of helping her step by step, offers a way to share her work in the meantime, and says when she will hear back.',
  desiredOutcome:
    'Lina understands in plain words why that folder is stuck, has one simple step to tidy the names safely, knows how to share urgent work in the meantime, and knows when she will hear back.',
  previousTroubleshooting: [
    'Lina restarted her laptop once this morning and saw the same warning icon afterwards.',
    'Lina checked her office Wi-Fi connection and confirmed web pages load normally.',
  ],
  recentChanges: [
    'Lina noticed her OneDrive icon looked completely green and up to date earlier this week.',
  ],

  publicBrief: {
    issue: 'Her OneDrive desktop sync icon shows a warning and new drawings are not uploading.',
    impact: {
      low: 'One drafter sees a sync warning, with no urgent bid deadline today.',
      medium: 'A small design team is waiting on updated drawings to finish syncing.',
      high: 'A whole studio is waiting on drawings ahead of a bid submission.',
    },
    objective:
      'Use simple plain English, scope what still syncs, guide one clear step and set next steps.',
    knownContext:
      'Lina Novak is an architectural drafter at Fabrikam Design. English is her second language, and she is calm and non-technical.',
    environment: 'Windows studio laptop syncing architectural drawings to OneDrive for Business.',
  },
  brief: {
    situation:
      'An architectural drafter is calling because her OneDrive desktop sync icon stays stuck with a warning and new drawings are not uploading. English is her second language, and she is calm and careful.',
    goal: 'Use short plain sentences, ask focused questions to discover whether all folders are affected and what changed yesterday, give one simple step at a time, and agree when she will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her laptop screen in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'My OneDrive icon on my laptop has a warning mark, and my new drawings are not uploading.',
  impactVariants: {
    low: {
      summary:
        'It is only my laptop and nothing is urgent today, but I want my drawings backed up safely.',
      detail:
        'Only I am seeing this warning today. My drawings are still saved on my laptop, yet I do not want to lose work if sync stays stuck.',
      deadline: 'There is no rush today, though I would like it sorted before tomorrow.',
    },
    medium: {
      summary: 'Four of us on the design project are waiting for these updated drawings to upload.',
      detail:
        'Four colleagues on the project team need to review the revised drawings, and they cannot see my latest edits yet.',
      deadline: 'We have an internal design review tomorrow morning.',
    },
    high: {
      summary: 'Fourteen studio staff need these drawings synced for a council bid submission.',
      detail:
        'All fourteen people in the studio are preparing our council bid pack, and nobody can see the updated drawings from my laptop.',
      deadline: 'The bid folder closes at five this afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I called yesterday because my OneDrive icon was stuck with a warning and drawings were not uploading, and I have not had news yet.',
      brief:
        'Lina called yesterday about a OneDrive sync warning blocking drawing uploads and has not had a follow-up.',
    },
    escalated: {
      opening:
        'This is my second call about my OneDrive warning icon, and my drawings are still not uploading.',
      brief:
        'Lina has called before about her OneDrive sync warning and is still unable to upload her new drawings.',
    },
    closure: {
      opening:
        'I am calling to confirm my OneDrive warning is gone and my drawings are uploading normally before we close the case.',
      brief:
        'Lina expects to confirm her drawings are syncing cleanly and understand how to avoid the warning in future.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Lina reported that her OneDrive sync icon showed a warning and new drawings were not uploading. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-warning-icon',
      text: 'The little OneDrive cloud at the bottom of my screen has a red mark on it, and when I click it, it says there is a sync problem.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'The drawings still open fine on my laptop, they just never show up online.',
      simple:
        'The OneDrive icon has a red warning mark. My drawings open on my laptop, but they do not upload.',
    },
    {
      id: 'kf-restarted-laptop',
      text: 'I restarted my laptop this morning and checked that my internet works, and the warning came straight back.',
      intents: ['already_tried'],
      simple: 'I restarted my laptop and checked the internet. The warning stayed.',
    },
    {
      id: 'kf-studio-laptop',
      text: 'I use a Windows studio laptop, and an outside IT company manages our settings.',
      intents: ['environment', 'account_details'],
      cues: ['laptop', 'computer', 'device', 'windows', 'mac', 'who manages', 'it support'],
      simple: 'I use a Windows laptop. An outside IT company looks after it.',
    },
    {
      id: 'kf-want-safe-upload',
      text: 'I want the warning cleared and my drawings uploading safely, without accidentally deleting any of my work.',
      intents: ['expected_outcome'],
      simple: 'I want the warning gone and my drawings uploading safely without losing work.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-warning-appeared',
      intents: ['timing_onset'],
      text: 'I think the warning first appeared sometime yesterday afternoon, maybe near the end of the day.',
      confirmedText:
        'Looking at my saved files, the warning started right around four o clock yesterday afternoon.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-sync-client-version',
      intents: ['environment'],
      cues: ['which build', 'app details', 'sync settings', 'policy', 'tenant limit'],
      text: 'I do not know the technical details of the OneDrive program on my laptop. Our outside IT company set it up.',
      whoKnows: 'our outside IT support company',
    },
    {
      id: 'uf-exact-character-limit',
      intents: ['reproducibility', 'environment'],
      cues: ['character limit', 'how many characters', 'maximum length', 'path length'],
      text: 'I have never heard of a maximum name length for folders, so I would not know how many letters are allowed.',
      whoKnows: 'our outside IT support company',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-scale-model',
      text: 'We are also building a small wooden scale model of the library lobby on my studio table this week.',
    },
    {
      id: 'if-coffee-machine',
      text: 'The studio espresso machine was repaired this morning, so everyone is much happier today.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-personal-folder-syncs',
      importance: 'critical',
      label: 'Personal notes folder still syncs to OneDrive normally',
      statement:
        'When I saved a small text note in my own personal notes folder this morning, it got a green tick straight away and uploaded normally. Only one project folder refuses to sync.',
      partialStatement: 'Some of my smaller files seem to upload fine.',
      revealWhen:
        'Asks whether all folders are stuck or whether other files and folders in OneDrive still sync normally.',
      intents: ['reproducibility', 'affected_scope'],
      partialIntents: ['problem_description'],
      cues: [
        'other files',
        'other folders',
        'everything',
        'all folders',
        'personal folder',
        'anything else sync',
        'specific folder',
        'only one folder',
      ],
      hint: 'A little note I saved in a different folder this morning uploaded with no trouble.',
      minDifficulty: 'starter',
      statementTerse: 'My personal notes folder still syncs fine. Only one project folder stalls.',
      statementSimple:
        'Files in my personal notes folder still sync normally. Only one project folder stops.',
      missedConsequence:
        'Without knowing other folders still sync, the engineer may reset the whole OneDrive app unnecessarily instead of fixing the one stalled folder.',
      betterQuestion:
        'Do other files and folders in your OneDrive still sync normally, or is everything stopped?',
    },
    {
      id: 'hf-deep-client-bid-folder',
      importance: 'critical',
      label: 'Stall began after creating a deeply nested client-bid folder',
      statement:
        'Yesterday afternoon I created a brand-new client-bid folder with six sub-folders tucked inside one another to match the client layout, and the warning appeared right after I saved drawings inside the deepest one.',
      revealWhen:
        'Asks what she added or changed in OneDrive just before the warning appeared, or how the stuck folder is structured.',
      intents: ['recent_changes', 'timing_onset'],
      cues: [
        'change',
        'created',
        'new folder',
        'yesterday',
        'sub-folder',
        'subfolder',
        'nested',
        'deep',
        'inside',
        'added',
        'what did you save',
      ],
      hint: 'I set up a big new client-bid folder yesterday with many levels inside it.',
      minDifficulty: 'starter',
      statementTerse:
        'The warning began right after I created a deeply nested client-bid folder yesterday afternoon.',
      statementSimple:
        'Yesterday afternoon I made a new client-bid folder with many folders inside each other. Sync paused immediately after that.',
      missedConsequence:
        'The engineer misses the exact folder tree created right before the warning started.',
      betterQuestion:
        'Did you create any new folders or add particular files right before the warning appeared?',
    },
    {
      id: 'hf-long-names-and-symbols',
      importance: 'important',
      label: 'Folder paths are very long with copied spreadsheet marks',
      knowledge: 'after-checking',
      checking: 'Please wait one moment while I open that client-bid folder and read the names.',
      statement:
        'Yes, the folder names are full sentences copied straight from a client spreadsheet, and several of them have extra marks like question marks, slashes and stars inside the titles.',
      revealWhen:
        'Asks what the stalled folder and file names look like, or whether they are unusually long or contain special symbols.',
      intents: ['error_message', 'environment'],
      cues: [
        'folder name',
        'file name',
        'long name',
        'very long',
        'symbols',
        'characters',
        'punctuation',
        'special characters',
        'what is it named',
        'what is it called',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'The stalled folder names are very long and contain symbols copied from a client spreadsheet.',
      statementSimple:
        'The folder names are very long and include extra symbols copied from a client spreadsheet.',
      missedConsequence:
        'Without spotting the long titles and disallowed symbols, Lina does not know what to rename to clear the sync warning.',
      betterQuestion:
        'Are the names of those new folders very long, or do they include any special symbols?',
    },
    {
      id: 'hf-send-one-review-drawing',
      importance: 'helpful',
      label: 'Only one review drawing is needed by her architect today',
      statement:
        'If it takes a little while to tidy all the folder names, I only need to send one single review drawing to my project architect this afternoon, which I can attach in an email.',
      revealWhen:
        'Asks whether she needs to share any urgent file in the meantime while the folder names are tidied up.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'urgent file',
        'share today',
        'meanwhile',
        'temporary',
        'email',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'I can email the one drawing my architect needs today while I tidy the names.',
      statementSimple:
        'I only need to share one drawing today. I can send it by email while I shorten the folder names.',
      missedConsequence:
        'Lina feels pressured to rush renaming every folder at once instead of safely sharing today’s single drawing first.',
      betterQuestion:
        'Is there a particular drawing someone needs today that you could share directly in the meantime?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-onedrive-broken-reinstall',
      statement:
        'I thought OneDrive on my laptop must be broken and that I would have to remove the program and start again.',
      truth:
        'Nothing indicates the OneDrive app needs reinstalling. Her personal folder syncs normally; only the deeply nested client-bid folder with very long names and copied symbols is stalling.',
    },
  ],

  curveballs: [
    {
      id: 'cb-unfamiliar-words',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Excuse me... I did not quite understand that phrase.',
      followUp: 'Could you please explain that again in simpler English, one step at a time?',
      expectedResponse:
        'Thank her warmly for stopping you, avoid technical words like "path length" or "invalid characters", and explain plainly about shorter folder names and removing symbols.',
      minDifficulty: 'starter',
      effects: { patience: -2 },
    },
    {
      id: 'cb-worry-losing-drawings',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'If I shorten those folder names on my laptop, can you promise that none of my drawings inside will disappear?',
      followUp: 'I worked all week on those plans, so I want to be sure.',
      expectedResponse:
        'Reassure her calmly without guaranteeing what you cannot see on screen, suggest renaming just one folder carefully or checking a safe copy first, and agree when to check back.',
      minDifficulty: 'standard',
      effects: { temperature: 4, trust: -4 },
    },
  ],
  allowedCurveballs: ['go-silent', 'unsupported-guarantee', 'deadline', 'previous-bad-experience'],

  expectedDiscoveryAreas: [
    'Whether other folders still sync normally',
    'What was created right before the warning started',
    'How long the new folder names are and what symbols they use',
    'Whether any urgent drawing needs sharing meanwhile',
    'What simple first step to try safely',
  ],
  successCriteria: [
    'Speaks in short plain sentences without idioms or technical jargon, and checks Lina’s understanding.',
    'Discovers that her personal folder still syncs fine and only yesterday’s deeply nested client-bid folder stalls.',
    'Uncovers the very long names and symbols copied from a client spreadsheet.',
    'Gives one clear, safe step at a time to shorten names and remove symbols, and reassures her calmly.',
    'Takes ownership, mentions a simple interim way to share today’s drawing and agrees a specific follow-up time.',
  ],
  coachingFocus: ['clarity', 'scoping-discovery', 'opening-rapport'],
  careExpectations: {
    communicate: [
      'Uses plain everyday English without jargon like "file path limit" or "illegal characters", checking that Lina can follow each step.',
    ],
    accountable: [
      'Takes clear ownership, avoids guaranteeing what cannot be seen on her laptop, and agrees a clear time to check back.',
    ],
    resourceful: [
      'Checks whether other folders still sync, asks what changed yesterday and inspects the folder naming pattern.',
    ],
    empathetic: [
      'Keeps a warm, unhurried pace for a non-native speaker and respects her care for protecting her architectural drawings.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using technical terms like "character path limit", "sync cache reset" or "sanitise strings" without plain explanation.',
    'Suggesting reinstalling or unlinking OneDrive before checking whether other folders still sync.',
    'Giving five steps in one long paragraph so Lina loses track.',
    'Ending without checking whether she feels comfortable with the first step and when you will follow up.',
  ],
  goodBehaviours: [
    'Asking simply whether any other folder on her laptop still uploads normally.',
    'Asking what new folders she made yesterday and whether the titles are very long or contain symbols.',
    'Explaining in plain words to shorten the names and remove extra marks, one folder at a time.',
    'Agreeing a simple interim way to share one drawing today and a time to check back.',
  ],
  expectedOutcome:
    'Lina understands in plain English that her OneDrive is working and only the new deeply nested client-bid folder needs shorter names without copied symbols, knows how to share her review drawing in the meantime, and knows when she will hear back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): Lina’s personal notes folder syncs normally; only one deeply nested client-bid folder created yesterday stalls because its names are very long and contain symbols copied from a client spreadsheet. Lina is calm, non-technical and speaks English as a second language. A strong call uses short plain sentences, checks whether other folders still sync, uncovers the deep folder and copied symbols, avoids advising a full reinstall, gives one gentle step at a time and agrees when she will hear back.',
} satisfies ScenarioInput;

export default scenario;
