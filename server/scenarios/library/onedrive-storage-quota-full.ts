import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (first contact). Everything here is fictional: people, organisation and case.
// OneDrive for Business is a real product, so the scenario describes only what the customer sees
// and was told, never how storage quotas or retention bins calculate usage internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): Gavin deleted large
// raw video clips and cleared the first recycle bin view, yet the deleted footage is still sitting
// in the second-stage recycle bin and dozens of older saved versions of huge editing projects are
// taking up the rest of his storage allowance. Southridge Video has a shared campaign SharePoint
// library with free space where he can save urgent drafts in the meantime before tomorrow's client
// preview.
//
// Gavin is frustrated and talkative, jumping between project stories and complaining that deleting
// files did nothing. A strong call lets him vent briefly, steers kindly with clear questions,
// uncovers the second-stage recycle bin and older file versions, highlights the team SharePoint
// library as an interim place for urgent drafts, explains in plain words and agrees next steps.

const scenario = {
  id: 'onedrive-storage-quota-full',
  version: 1,
  title: 'OneDrive reports storage full even after deleting large clips',
  shortTitle: 'OneDrive reports storage full',
  listSummary:
    'A brand designer says OneDrive still reports full storage even after he deleted large video clips.',
  summary:
    'Gavin Thornton designs brand media at Southridge Video. In this Sev B core call, OneDrive says his storage is full and blocks saving campaign files even though he deleted large raw clips. He is frustrated and talkative. Practise steering politely, uncovering hidden storage usage and agreeing an interim option.',
  tags: ['OneDrive', 'storage quota', 'talkative customer', 'Sev B', 'standard'],
  estimatedMinutes: 12,

  product: { id: 'onedrive-business', area: 'Storage and versions' },
  caseReference: 'SIM-510019',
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
  impact: 'medium',
  startingTemperature: 'frustrated',
  proficiency: 'intermediate',
  style: 'talkative',
  callStage: 'first-contact',
  difficulty: 'standard',

  persona: {
    name: 'Gavin Thornton',
    speaker: 'male',
    role: 'Brand Media Designer',
    organisation: 'Southridge Video',
    background:
      'Gavin produces promotional animations and campaign graphics at Southridge Video. He works with huge media assets every day and is comfortable with creative tools and OneDrive basics, though he leaves cloud administration to IT. He vents colourfully when tools get in the way of a shoot deadline.',
    voice:
      'Energetic, frustrated and talkative. Jumps from the full-storage warning into stories about his edit and what he deleted, then catches himself and laughs. Calms down when steered with crisp questions and given a practical way to save today’s work.',
  },
  environment: {
    details: [
      'Gavin edits campaign graphics and motion files on a studio workstation synced to his work OneDrive.',
      'He regularly handles large project files and raw camera clips in his personal OneDrive folders.',
      'Southridge Video also uses team SharePoint sites for shared client campaigns.',
      'A small studio IT administrator manages storage allowances and company policies.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Only Gavin on his personal OneDrive storage allowance.' },
    medium: {
      count: 5,
      summary: 'Gavin plus four editors and producers waiting on his updated campaign graphics.',
    },
    high: {
      count: 18,
      summary:
        'Eighteen production and account staff waiting on final campaign cuts ahead of a client launch.',
    },
  },
  customerObjective:
    'Free up space in OneDrive so he can save his campaign files again and understand why deleting huge clips barely moved the needle.',
  customerExpectation:
    'Someone who takes charge as an owner, explains in plain words where the space is still going, helps him keep saving in the meantime, and says when he will hear back.',
  desiredOutcome:
    'Gavin understands in plain words why his storage still reads full, knows what to review next, has a safe place to save urgent drafts in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Gavin deleted several large raw video clips from his OneDrive folder this morning.',
    'Gavin signed out of OneDrive and back in to refresh the storage reading, with no change.',
  ],
  recentChanges: [
    'Gavin began editing heavy high-resolution campaign project files in OneDrive earlier this week.',
  ],

  publicBrief: {
    issue:
      'OneDrive says storage is full and blocks saving campaign files even after deleting large clips.',
    impact: {
      low: 'One designer cannot save new OneDrive files, with time before any client delivery.',
      medium:
        'A designer cannot save campaign files, holding up editors waiting on today’s assets.',
      high: 'Blocked storage is stalling campaign files needed by the whole production team before launch.',
    },
    objective:
      'Steer a talkative caller kindly, uncover hidden space usage, agree an interim option and next steps.',
    knownContext:
      'Gavin Thornton is a brand media designer at Southridge Video. He is frustrated, talkative and baffled that deleting large clips did not free space.',
    environment:
      'Studio workstation saving large campaign design and video files into OneDrive for Business.',
  },
  brief: {
    situation:
      'A brand media designer is calling because OneDrive says his storage is full and blocks saving campaign files even after he deleted large raw video clips. He is frustrated and talkative.',
    goal: 'Acknowledge his frustration, steer his stories kindly with focused questions to uncover what is still holding space, find an interim place for urgent work, and agree clear next steps and an update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his OneDrive storage metrics in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'OneDrive keeps telling me my storage is completely full and refuses to let me save my campaign files, even though I just deleted huge raw video clips.',
  impactVariants: {
    low: {
      summary:
        'It is just my own OneDrive right now and nothing goes to a client today, yet it is driving me mad.',
      detail:
        'Only I am stuck right now. Nothing leaves the building today, though I cannot save any new design files until space frees up.',
      deadline: 'I would really like this sorted within a day or two.',
    },
    medium: {
      summary:
        'My editors are waiting on my updated campaign graphics, and I literally cannot save them.',
      detail:
        'Four editors and producers are waiting for me to drop the latest campaign overlays into my shared folder, and OneDrive blocks every save.',
      deadline: 'I need somewhere safe to save today’s cuts before the end of the afternoon.',
    },
    high: {
      summary:
        'Eighteen people across production and accounts are waiting on final campaign cuts for a client launch.',
      detail:
        'Eighteen production and account staff are waiting on my final motion graphics for a major launch, and OneDrive is blocking every file I export.',
      deadline: 'The producer needs the final package locked in before six this evening.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I called yesterday because OneDrive still says my storage is full after deleting huge clips, and nobody has called me back.',
      brief:
        'Gavin called yesterday about OneDrive reporting full storage despite deleting large clips, and he has had no update.',
    },
    escalated: {
      opening:
        'This is my second call about my OneDrive storage staying full, and I still cannot save my campaign work.',
      brief:
        'Gavin has contacted support before about his OneDrive storage staying full and is losing patience.',
    },
    closure: {
      opening:
        'I am calling to confirm my OneDrive storage meter has dropped back down and saves are working before we close this.',
      brief:
        'Gavin expects to confirm his storage space is healthy again and review how to stop it filling up again.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Gavin reported that OneDrive still showed storage full even after he deleted large raw video clips. A case was logged.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-full-warning',
      text: 'OneDrive shows a banner saying my storage is full and blocks uploading or saving any new campaign files.',
      intents: ['problem_description', 'error_message'],
      elaboration: 'Every time I export a graphic, the sync icon throws a storage-full alert.',
      simple: 'OneDrive says my storage is full and blocks saving any new campaign files.',
    },
    {
      id: 'kf-deleted-clips',
      text: 'I deleted massive raw camera clips this morning and signed out and back in, and the storage bar barely moved.',
      intents: ['already_tried'],
      simple:
        'I deleted large video clips and signed out and back in. The storage bar did not move.',
    },
    {
      id: 'kf-it-admin-quota',
      text: 'Our studio IT administrator manages storage limits and policies; I only have normal user access.',
      intents: ['account_details'],
      cues: ['who manages', 'admin', 'it team', 'quota', 'increase storage', 'storage limit'],
      simple: 'Our studio IT administrator manages storage limits. I have normal user access.',
    },
    {
      id: 'kf-want-space-and-save',
      text: 'I need to know why deleting those clips did not free my space, and I need a reliable place to save my urgent drafts today.',
      intents: ['expected_outcome'],
      simple: 'I want to know why space stayed full and where I can save my urgent drafts today.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-hit-full',
      intents: ['timing_onset'],
      text: 'I think the amber warning popped up a couple of days ago, then it locked up completely this morning.',
      confirmedText:
        'Looking at my last uploaded export, saves stopped going through around nine o clock this morning.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-onedrive-web-same',
      intents: ['reproducibility', 'environment'],
      cues: ['web', 'browser', 'online', 'onedrive online', 'same in browser'],
      checking: 'Give me two seconds, I have OneDrive open in my browser tab.',
      text: 'Yes, the browser page shows the exact same full storage bar as my workstation app.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-retention-policy',
      intents: ['environment', 'account_details'],
      cues: ['retention policy', 'preservation hold', 'compliance hold', 'admin policy'],
      text: "I wouldn't know if IT turned on any hidden retention hold on user accounts. Our IT admin would know.",
      whoKnows: 'our studio IT administrator',
    },
    {
      id: 'uf-quota-cap-allowed',
      intents: ['account_details'],
      cues: ['higher quota', 'licence tier', 'plan limit', 'upgrade allowance'],
      text: "I don't know whether our studio plan allows raising my allowance further. IT handles licences.",
      whoKnows: 'our studio IT administrator',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-drone-shoot',
      text: 'We filmed a drone sequence over the harbour last week that turned out gorgeous, though the wind nearly blew our tripod away.',
    },
    {
      id: 'if-desk-monitor',
      text: 'I just calibrated a new wide studio monitor yesterday so the brand colours look razor sharp.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-second-stage-bin',
      importance: 'critical',
      label: 'Deleted clips still sit in the second-stage recycle bin',
      statement:
        "I deleted those raw clips and emptied the main recycle bin, sure, but I didn't touch the second-stage recycle bin link at the bottom of the page — I just noticed all those deleted clips are still sitting in there!",
      partialStatement:
        'I emptied the normal recycle bin once, though I did not scroll down any further.',
      revealWhen:
        'Asks whether he emptied the OneDrive recycle bin completely, including the second-stage recycle bin.',
      intents: ['already_tried', 'environment'],
      partialIntents: ['problem_description'],
      cues: [
        'recycle bin',
        'second-stage',
        'second stage',
        'trash',
        'deleted items',
        'emptied',
        'permanently',
        'bottom of the bin',
        'still in the bin',
      ],
      hint: 'I cleared the ordinary recycle bin, though I never looked any deeper on that screen.',
      minDifficulty: 'starter',
      statementTerse: 'The deleted video clips are still sitting in the second-stage recycle bin.',
      statementSimple:
        'I cleared the first recycle bin, but all the deleted video clips are still sitting in the second-stage recycle bin.',
      missedConsequence:
        'The huge deleted footage continues counting toward Gavin’s quota even though he believes it is gone.',
      betterQuestion:
        'Did you also check the second-stage recycle bin at the bottom of your OneDrive recycle bin page?',
    },
    {
      id: 'hf-older-project-versions',
      importance: 'critical',
      label: 'Dozens of saved older versions of huge projects fill space',
      knowledge: 'after-checking',
      checking: 'Hang on, let me click Storage Metrics on one of my big editing folders.',
      statement:
        'Whoa — every time I hit save on my huge campaign editing projects, OneDrive kept a full older copy, so there are dozens of giant saved versions piling up behind just a handful of files.',
      revealWhen:
        'Asks about file versions, version history, or what storage metrics show is taking up space.',
      intents: ['reproducibility', 'environment'],
      cues: [
        'version',
        'versions',
        'version history',
        'older copies',
        'storage metrics',
        'what is taking up',
        'what uses the space',
        'large projects',
        'editing projects',
      ],
      hint: 'I hit save constantly on giant project files all day long.',
      minDifficulty: 'starter',
      statementTerse:
        'Dozens of older saved versions of huge editing projects are quietly eating the rest of my quota.',
      statementSimple:
        'My huge editing files have dozens of saved older versions taking up most of my storage space.',
      missedConsequence:
        'Even after clearing the recycle bin, Gavin’s storage fills straight back up because version history on massive media files goes unnoticed.',
      betterQuestion:
        'Have you checked storage metrics or version history to see if older saved versions of your large project files are using the space?',
    },
    {
      id: 'hf-team-sharepoint-space',
      importance: 'important',
      label: 'Team SharePoint library has free space for priority drafts',
      statement:
        'We do have a shared client-campaign SharePoint library with loads of free room left, so I could easily save my urgent campaign drafts there in the meantime while I clear my personal space.',
      revealWhen:
        'Asks whether there is another shared team location or SharePoint library where he can save urgent drafts meanwhile.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'sharepoint',
        'team library',
        'shared library',
        'another place',
        'save elsewhere',
        'meanwhile',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Our shared campaign SharePoint library has plenty of free space for urgent drafts meanwhile.',
      statementSimple:
        'We have a team SharePoint library with lots of free room where I can save urgent drafts in the meantime.',
      missedConsequence:
        'Gavin stays blocked from saving urgent work instead of safely continuing in the team SharePoint library.',
      betterQuestion:
        'Do you have a team SharePoint library with free space where you can save urgent drafts in the meantime?',
    },
    {
      id: 'hf-client-preview-tomorrow',
      importance: 'helpful',
      label: 'Client brand preview is booked for tomorrow afternoon',
      statement:
        'Our main client is coming in for a brand preview tomorrow afternoon, so getting my latest graphics saved and shared with the editors today really matters.',
      revealWhen: 'Asks about upcoming deadlines or when the campaign files need to be ready.',
      intents: ['urgency_deadline', 'business_impact'],
      cues: ['deadline', 'preview', 'client', 'when do you need', 'urgent', 'tomorrow'],
      minDifficulty: 'standard',
      statementTerse:
        'A client brand preview is booked for tomorrow afternoon, so edits must save today.',
      statementSimple:
        'We have a client brand preview tomorrow afternoon, so my editors need these files today.',
      missedConsequence:
        'The engineer misjudges how quickly Gavin needs a working interim plan and follow-up check.',
      betterQuestion: 'When is the next client milestone or deadline that depends on these files?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-onedrive-meter-stuck',
      statement:
        'I figured Microsoft’s storage counter was simply frozen and failing to notice all the video clips I deleted.',
      truth:
        'The storage counter is likely reflecting real space still held by the second-stage recycle bin and dozens of large saved file versions.',
    },
  ],

  curveballs: [
    {
      id: 'cb-increase-quota-now',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Can you just bump up my OneDrive storage allowance from your end right now so I don’t have to tidy anything before tomorrow?',
      followUp: 'Surely Microsoft support can just give me extra space for the week?',
      expectedResponse:
        'Be honest and friendly: explain plainly that storage allowances are managed by his company’s IT administrator rather than directly by support, highlight the team SharePoint library for urgent drafts, and guide clearing the second-stage bin and old versions.',
      minDifficulty: 'starter',
      effects: { temperature: 5, patience: -4 },
    },
    {
      id: 'cb-raise-second-issue',
      type: 'change-issue',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Oh, while I have you, my video editing app has also been exporting audio slightly out of sync since Monday — can we fix that too?',
      followUp: 'It only takes a minute to look at my video app, right?',
      expectedResponse:
        'Acknowledge the second concern politely without brushing him off, explain that keeping focus on OneDrive storage protects his campaign saves right now, and note how to handle the separate app issue afterwards.',
      minDifficulty: 'standard',
      effects: { temperature: 3, patience: -3 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'change-issue',
    'deadline',
    'previous-bad-experience',
  ],

  expectedDiscoveryAreas: [
    'Whether the full reading shows online too',
    'Whether both stages of the recycle bin were cleared',
    'Whether older file versions are using space',
    'Where urgent campaign drafts can be saved meanwhile',
    'Upcoming client preview deadlines',
  ],
  successCriteria: [
    'Acknowledges Gavin’s frustration and steers his talkative stories kindly into focused scoping questions.',
    'Discovers that deleted clips remain in the second-stage recycle bin and older project versions consume space.',
    'Explains in plain words why the storage bar stayed full without dismissing his concern.',
    'Highlights the team SharePoint library as an immediate place to save urgent drafts in the meantime.',
    'Stays honest about not raising quotas directly, keeps focus during any detour and agrees a clear follow-up time.',
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Lets Gavin vent briefly, steers kindly with one clear question at a time, and explains recycle-bin stages and version history in plain words.',
    ],
    accountable: [
      'Takes ownership, stays honest that IT controls storage quotas, and agrees concrete next steps and a time to check back.',
    ],
    resourceful: [
      'Checks both recycle-bin stages, asks about older saved versions of huge editing projects and surfaces the team SharePoint library for urgent drafts.',
    ],
    empathetic: [
      'Validates how frustrating it feels to delete huge files and still be blocked ahead of a client preview.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Telling Gavin bluntly that he forgot to empty the bin properly instead of guiding him politely.',
    'Letting the call derail into troubleshooting his third-party video editing app.',
    'Promising to increase his company OneDrive quota directly on the call.',
    'Missing the team SharePoint library option so he stays blocked ahead of tomorrow’s preview.',
  ],
  goodBehaviours: [
    'Asking calmly whether the second-stage recycle bin and file version history have been checked.',
    'Explaining in everyday words why giant project revisions quietly fill storage.',
    'Suggesting saving urgent drafts to the team SharePoint library in the meantime.',
    'Keeping the call focused kindly and agreeing a specific time to confirm his space has freed up.',
  ],
  expectedOutcome:
    'Gavin understands in plain words why his OneDrive stayed full (second-stage recycle bin and large saved project versions), has the team SharePoint library for urgent campaign drafts today, knows what to clear safely and with IT if needed, and knows when he will hear back.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): deleted raw video clips still sit in the second-stage recycle bin, and dozens of saved older versions of huge editing projects consume the rest of his storage quota. He can save urgent drafts to Southridge Video’s team SharePoint library meanwhile ahead of tomorrow’s client preview. Gavin is frustrated and talkative. A strong call steers kindly, uncovers the second-stage bin and project versions, offers the SharePoint interim route, handles the quota request and second-issue detour cleanly and agrees a callback time.',
} satisfies ScenarioInput;

export default scenario;
