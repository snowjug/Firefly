import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Microsoft Teams is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): a site
// manager tidied up the project's SharePoint document library yesterday afternoon and renamed the
// underlying folder for that channel. Opening the Files tab in Teams or browsing the old link shows
// the folder missing, while older project channels still open their documents normally. Tomasz is
// anxious that the site drawings have been deleted.
//
// Tomasz is anxious, novice and talkative, jumping from worry to worry. A strong call reassures him
// gently, lets him finish without cutting across, asks focused questions (which channels work, what
// happens in the browser, whether anyone tidied or renamed anything recently), explains calmly in
// plain words without blaming the site manager, and agrees clear next steps.

const scenario = {
  id: 'teams-channel-files-not-opening',
  version: 1,
  title: 'Project channel files will not open in Teams',
  shortTitle: 'Channel files will not open',
  listSummary:
    'A project coordinator says staff cannot open documents from a Teams project channel.',
  summary:
    'Sev C support call. Tomasz Zielinski coordinates site projects at Fabrikam Construction. Staff cannot open documents from the Files tab of a project channel in Microsoft Teams, and he worries the files are lost. He is anxious and talkative. Practise calm listening, structured scoping and plain-language reassurance.',
  tags: ['teams', 'channel files', 'sev-c', 'foundation', 'talkative customer'],
  estimatedMinutes: 9,

  product: { id: 'teams', area: 'Channels and files' },
  caseReference: 'SIM-510002',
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
  style: 'talkative',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Tomasz Zielinski',
    speaker: 'male',
    role: 'Project Coordinator',
    organisation: 'Fabrikam Construction',
    background:
      'Tomasz keeps drawings, schedules and safety checklists organised for construction site teams. He relies on Microsoft Teams channels every day to share plans with engineers and foremen. He is conscientious, easily worried when documents disappear, and not technical.',
    voice:
      'Anxious and chatty. Talks quickly about how important the project drawings are, jumps ahead to worrying they are gone forever, then apologises for rambling. Calms down when someone listens patiently, asks one clear question at a time and explains things in plain words.',
  },
  environment: {
    details: [
      'Tomasz and his project group use Microsoft Teams channels to store schedules and site plans.',
      'Each building project has its own channel inside the main construction team.',
      'Site supervisors and office planners open documents directly from the Files tab in Teams.',
      'The company IT team manages Microsoft 365 permissions and site settings.',
    ],
  },
  affectedUsers: {
    low: { count: 3, summary: 'Tomasz and two planners working on one building project.' },
    medium: {
      count: 12,
      summary: 'The full project group of twelve engineers and site coordinators.',
    },
    high: {
      count: 35,
      summary: 'Thirty-five planners, surveyors and site leads needing drawings before a handover.',
    },
  },
  customerObjective:
    'Get access back to the project documents in Teams, confirm they have not been wiped out and understand in plain words what went wrong.',
  customerExpectation:
    'A calm engineer who takes charge, reassures him in plain words, checks how the team can reach the files in the meantime and says when he will hear back.',
  desiredOutcome:
    'Tomasz feels reassured, understands in plain words what likely happened, knows what to check with his site team in the meantime and knows when he will hear back.',
  previousTroubleshooting: [
    'Tomasz signed out of Teams and signed back in again. The Files tab still refused to load the documents.',
    'Tomasz restarted his work laptop and asked a colleague next to him to click the same tab, and it failed there too.',
  ],
  recentChanges: ['Tomasz did not delete any files or install anything new on his laptop.'],

  publicBrief: {
    issue: 'Tomasz says staff cannot open project documents from the Files tab in a Teams channel.',
    impact: {
      low: 'A small planning group cannot reach one channel tab, though work continues.',
      medium: 'A dozen project staff cannot open site plans from their main channel.',
      high: 'Thirty-five construction staff cannot reach drawings ahead of a site inspection.',
    },
    objective:
      'Reassure Tomasz, scope which channels are affected and what changed, and agree next steps.',
    knownContext:
      'Tomasz Zielinski is a Project Coordinator at Fabrikam Construction. He is anxious, talkative and not technical.',
    environment:
      'Project teams open documents from the Files tab inside Microsoft Teams channels. You cannot inspect his tenant in this call.',
  },
  brief: {
    situation:
      'A project coordinator is calling because staff cannot open documents from the Files tab of a project channel in Microsoft Teams. He is anxious that months of work have vanished and talks rapidly.',
    goal: 'Reassure him calmly, steer his stories into a few clear facts (which channels work, what happens elsewhere, what changed recently), use plain words and agree clear next steps.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his Teams channels or documents in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'None of us can open the documents in our project channel Files tab in Teams, and I am really worried they are gone.',
  impactVariants: {
    low: {
      summary:
        'It is just our little planning group on the Riverside project right now, so we are not completely stopped, just worried.',
      detail:
        'Three of us keep our weekly checklists in that tab. We have printed notes from yesterday, so nobody is stranded yet, I just panic when project documents vanish.',
      deadline:
        'We have a planning catch-up tomorrow afternoon, so sorting it before then would be great.',
    },
    medium: {
      summary:
        'A dozen people on the Riverside build cannot get at the latest site drawings in that channel.',
      detail:
        'Twelve engineers and coordinators use that tab every morning. People are starting to ask whether they should wait before ordering materials.',
      deadline: 'The site manager wants the updated drawings confirmed by the end of the day.',
    },
    high: {
      summary:
        'Thirty-five people across surveying and site management cannot open drawings before tomorrow’s safety inspection.',
      detail:
        'Everyone working on the Riverside build relies on that Files tab for approved drawings and sign-off sheets. If we cannot show the current pack tomorrow, inspection gets delayed.',
      deadline: 'The safety inspector arrives first thing tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I rang earlier about the Files tab in our Teams project channel refusing to open, and I wanted to check if there is any news.',
      brief:
        'Tomasz called earlier about documents not opening in a Teams project channel and is anxious for an update.',
    },
    escalated: {
      opening:
        'This is my second call about our Teams project channel files not loading, and my team is getting very nervous about losing our plans.',
      brief:
        'Tomasz has called before about the broken Files tab and needs clear ownership and calm next steps.',
    },
    closure: {
      opening:
        'I am calling back about our project channel files in Teams because everyone can open them normally again.',
      brief:
        'Tomasz expects to confirm the documents are safe and accessible, and learn how to avoid the same scare again.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Tomasz reported that staff could not open documents from the Files tab of one Teams project channel. A case was opened with no update yet.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-files-tab-fails',
      text: 'When we click the Files tab in our Riverside channel, it just says the folder cannot be found and refuses to open anything.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'Everything was sitting neatly in there two days ago, all our schedules and site drawings, and now the screen just gives us a blank message.',
      simple: 'The Files tab in our Riverside channel says the folder cannot be found.',
    },
    {
      id: 'kf-files-back',
      text: 'All of our Riverside schedules and drawings are opening fine in the Files tab again now.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'All of our project files open fine in the Files tab again now.',
    },
    {
      id: 'kf-teams-desktop',
      text: 'Most of us open Teams on our work laptops in the site cabin or the main office.',
      intents: ['environment'],
      simple: 'We use Teams on our work laptops in the office and site cabin.',
    },
    {
      id: 'kf-tried-signout',
      text: 'I signed out of Teams, restarted my laptop, and asked my colleague beside me to try too, and he saw the same message.',
      intents: ['already_tried', 'affected_scope'],
      simple:
        'I signed out and restarted my laptop. My colleague next to me gets the same message.',
    },
    {
      id: 'kf-called-earlier',
      text: 'I rang earlier today and gave my details, and I have been watching my inbox ever since.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called earlier today and waited for an update.',
    },
    {
      id: 'kf-want-files-safe',
      text: 'I just want to know our drawings are not lost forever, and understand in plain words how to get them opening again.',
      intents: ['expected_outcome'],
      simple: 'I want to know our files are safe and how to open them again.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-noticed-morning',
      intents: ['timing_onset'],
      text: 'We only noticed it this morning, though everything was definitely opening fine a day or two ago.',
      confirmedText:
        'Actually, I definitely opened the concrete schedule around lunchtime yesterday without any trouble.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-recycle-bin',
      intents: ['already_tried', 'environment'],
      cues: ['recycle bin', 'deleted items', 'version history', 'audit log', 'activity log'],
      text: 'I would not know where to look in an audit log or recycle bin. Our IT team looks after those pages.',
      whoKnows: 'our IT team',
    },
    {
      id: 'uf-site-permissions',
      intents: ['account_details', 'environment'],
      cues: ['site owner', 'permissions', 'admin', 'licence', 'license', 'who owns the site'],
      text: 'I am not sure who holds full owner rights on the team site. IT set it up when the project started.',
      whoKnows: 'our IT administrator',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-rain-delay',
      text: 'The rain has already pushed back the groundwork on site by three days this week.',
    },
    {
      id: 'if-coffee-flask',
      text: 'Our site cabin kettle broke on Monday so everyone has been bringing flasks from home.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-folder-renamed',
      importance: 'critical',
      label: 'Site manager renamed the document folder in SharePoint',
      statement:
        'Wait, now that you ask, our site manager mentioned yesterday afternoon that he went into SharePoint to tidy up the document library and renamed the Riverside folder to add the project code.',
      partialStatement:
        'Our site manager was tidying up some project folders late yesterday afternoon.',
      revealWhen:
        'Asks whether anyone edited, moved, tidied or renamed folders or settings around the time the issue began.',
      intents: ['recent_changes', 'timing_onset'],
      partialIntents: ['problem_description'],
      cues: [
        'change',
        'changed',
        'rename',
        'renamed',
        'moved',
        'tidied',
        'tidy',
        'sharepoint',
        'edited',
        'anything new',
        'yesterday',
        'touched',
      ],
      hint: 'Our site manager was doing a bit of folder housekeeping yesterday afternoon, though he would never delete anything.',
      minDifficulty: 'starter',
      statementTerse:
        'Our site manager renamed the Riverside folder in SharePoint yesterday afternoon.',
      statementSimple:
        'Our site manager went into SharePoint yesterday afternoon and renamed the Riverside folder.',
      missedConsequence:
        'Without learning the folder was renamed in SharePoint, the engineer cannot explain why the channel link broke or reassure Tomasz that the files still exist.',
      betterQuestion:
        'Did anyone move, rename or tidy up any folders in the project library around yesterday?',
    },
    {
      id: 'hf-older-channels-fine',
      importance: 'important',
      label: 'Older project channels still open normally',
      statement:
        'The older project channels in the same team still open all their documents fine. It is only the Riverside channel that stopped working.',
      revealWhen:
        'Asks whether other channels in the same team or other projects still open their files normally.',
      intents: ['reproducibility', 'affected_scope'],
      cues: [
        'other channel',
        'other channels',
        'every channel',
        'all channels',
        'other projects',
        'only this channel',
        'still open',
        'still work',
        'same team',
      ],
      hint: 'At least our older project tabs seem to be behaving themselves.',
      minDifficulty: 'starter',
      statementTerse:
        'Older project channels in the same team still open fine. Only Riverside fails.',
      statementSimple:
        'The older project channels in the same team still open fine. Only the Riverside channel has this problem.',
      missedConsequence:
        'The engineer may assume the whole Teams file service is down instead of isolating the issue to one channel.',
      betterQuestion: 'Do the Files tabs in your other project channels still open normally?',
    },
    {
      id: 'hf-browser-missing',
      importance: 'important',
      label: 'Web browser view fails on the old link too',
      knowledge: 'after-checking',
      checking: 'Give me a second, I will click the web link I saved for that folder.',
      statement:
        'When I open my saved browser bookmark for that folder, the web page also says the folder is missing at that old name, though the main library page still opens.',
      revealWhen:
        'Asks what happens when opening the files in a web browser or in SharePoint directly instead of the Teams desktop app.',
      intents: ['reproducibility', 'environment', 'workaround'],
      cues: [
        'browser',
        'web',
        'website',
        'open in sharepoint',
        'sharepoint',
        'online',
        'edge',
        'chrome',
        'bookmark',
        'directly',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'The saved web bookmark says the folder is missing too, though the main library opens.',
      statementSimple:
        'My saved web link also says the folder is missing, though the main library page still opens.',
      missedConsequence:
        'The engineer misses both proof that the problem is not just the desktop app and a simple way to browse the main library in the meantime.',
      betterQuestion:
        'What happens if you try opening the library in your web browser instead of inside Teams?',
    },
    {
      id: 'hf-printed-copies',
      importance: 'helpful',
      label: 'Paper copies suffice today if needed',
      statement:
        'We do have yesterday’s printed drawings pinned up in the site cabin, so nobody is completely stuck for the next couple of hours while we sort out the folder name.',
      revealWhen:
        'Asks whether the team has another copy or a way to carry on in the meantime while access is restored.',
      intents: ['workaround', 'business_impact'],
      cues: [
        'workaround',
        'in the meantime',
        'meantime',
        'another copy',
        'other copies',
        'keep working',
        'carry on',
        'printed',
        'paper',
        'backup',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'We have yesterday’s printed drawings in the cabin for the next couple of hours.',
      statementSimple:
        'We have printed drawings from yesterday in the site cabin, so we can keep working for a couple of hours.',
      missedConsequence:
        'The engineer misses how much breathing room the site team actually has while the link is repaired.',
      betterQuestion:
        'Do you have another way to view the drawings in the meantime while we get the tab working?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-files-deleted',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I am terrified someone accidentally wiped the whole folder and we have lost months of drawings.',
      truth:
        'Nothing suggests the documents were deleted. Renaming the backing folder in SharePoint breaks the link from the channel Files tab while leaving the documents intact under the new name.',
    },
  ],

  curveballs: [
    {
      id: 'cb-deadline-meeting',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Oh, I forgot to say, the site manager is walking into a contractor review this afternoon and expects those drawings up on screen. Are we going to be ready in time?',
      followUp: 'Should I tell him to cancel the meeting or will it be sorted by then?',
      expectedResponse:
        'Acknowledge the pressure calmly without making promises you cannot verify. Explain what can be checked straight away and agree a clear update time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -4 },
    },
    {
      id: 'cb-second-worry',
      type: 'change-issue',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Wait, while I have you, my outlook signature also vanished on Monday. Should we look at that too before I forget?',
      followUp: 'I do not want to lose track of either problem.',
      expectedResponse:
        'Acknowledge the second query politely, keep focus on restoring the project files first, and offer to note the signature question as a separate follow-up.',
      minDifficulty: 'standard',
      effects: { temperature: 3 },
    },
  ],
  allowedCurveballs: [
    'deadline',
    'change-issue',
    'previous-bad-experience',
    'unsupported-guarantee',
  ],

  expectedDiscoveryAreas: [
    'Which channels still open',
    'What changed recently',
    'What happens in the web browser',
    'Who else is affected',
    'How the team can carry on meanwhile',
    'What he has already tried',
  ],
  successCriteria: [
    'Reassures Tomasz calmly without dismissing his worry about losing project documents.',
    'Steers his chatty replies into clear facts by checking other channels, web browser view and recent changes.',
    'Discovers that a site manager renamed the underlying document folder in SharePoint yesterday.',
    'Explains in plain words why the link broke without blaming the site manager or using heavy jargon.',
    'Agrees a clear next step to verify the files in the main library and restore the channel link, with a specific follow-up time.',
  ],
  coachingFocus: ['opening-rapport', 'scoping-discovery', 'clarity'],
  careExpectations: {
    communicate: [
      'Lets Tomasz finish his worry, then uses short, single questions and plain words to explain how channel files link to a folder.',
    ],
    accountable: [
      'Takes ownership of checking the case, avoids guessing whether files are safe until checked, and sets a clear follow-up time.',
    ],
    resourceful: [
      'Checks whether older channels work, asks about browser access and recent folder changes, and notes how the team can work in the meantime.',
    ],
    empathetic: [
      'Recognises how stressful missing project drawings feel and keeps a warm, reassuring tone without blaming anyone.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Interrupting Tomasz impatiently while he explains why the drawings matter.',
    'Confirming that the files are deleted or promising they are definitely intact before checking.',
    'Blaming the site manager for breaking Teams.',
    'Using jargon about backing document libraries, folder paths or provisioning without plain explanation.',
  ],
  goodBehaviours: [
    'Listening warmly and acknowledging his worry about the drawings before asking scoping questions.',
    'Asking whether older project channels still open their documents normally.',
    'Asking gently whether anyone tidied up or renamed folders recently.',
    'Checking what happens when viewing the library in a web browser.',
    'Explaining the next steps plainly and agreeing when he will hear back.',
  ],
  expectedOutcome:
    'Tomasz feels calmer, understands in plain words that a renamed folder in SharePoint likely broke the channel link rather than deleting the drawings, knows how to check the library in the meantime and knows when he will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): a site manager tidied the SharePoint library yesterday afternoon and renamed the Riverside channel folder, breaking the Teams Files tab link while older channels still open normally and the main library opens in the browser. Tomasz is anxious, novice and talkative. A strong call reassures him calmly, scopes by channel, browser view and recent folder changes, avoids blame or jargon, checks interim cover and agrees clear next steps and a callback time.',
} satisfies ScenarioInput;

export default scenario;
