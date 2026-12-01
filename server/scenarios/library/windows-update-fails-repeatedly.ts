import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Windows is a real product, so the scenario describes only what the customer sees and was told,
// in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): only
// three older reception laptops fail the monthly updates while the newer staff laptops update
// normally. Those three reception laptops are almost completely out of storage space because large
// studio video projects were saved locally on them, and staff unplug them from wall power during
// lunch breaks right when they restart to install updates.
//
// Bryn is calm, novice and vague at first. He gives general answers ("a few of our machines",
// "some update error") until asked one specific plain question at a time. A strong call stays warm
// and patient, narrows down which laptops fail versus succeed, checks storage space and power
// habits in everyday words, avoids jargon, suggests clear safe steps to try in the meantime, and
// agrees when Bryn will hear back.

const scenario = {
  id: 'windows-update-fails-repeatedly',
  version: 1,
  title: 'Monthly Windows updates fail to finish on branch laptops',
  shortTitle: 'Windows updates fail to finish',
  listSummary:
    'A branch coordinator says monthly Windows updates keep failing and undoing changes on office laptops.',
  summary:
    'Sev C foundation call. Bryn Pritchard at School of Fine Art reports that monthly Windows updates fail to finish and undo changes on several branch laptops. He is calm, non-technical and gives vague answers until guided gently. Practise focused plain-language scoping and clear simple next steps.',
  tags: ['sev c', 'foundation', 'windows update', 'vague customer', 'plain language'],
  estimatedMinutes: 10,

  product: { id: 'windows-11', area: 'Windows Update' },
  caseReference: 'SIM-510037',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'windows',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },

  issueType: 'setup-deployment',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'novice',
  style: 'vague',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Bryn Pritchard',
    speaker: 'male',
    role: 'Branch Coordinator',
    organisation: 'School of Fine Art',
    background:
      'Bryn coordinates day-to-day administration at a small arts school branch, looking after reception schedules, visitor sign-in and student exhibition paperwork. He is friendly and unflappable, has no formal IT background, and usually describes computer messages in broad everyday phrases unless asked to look closely.',
    voice:
      'Easy-going, polite and vague at first. Uses general phrases like "a few of the machines" or "it gets partway through and gives up" until asked one clear, concrete question. Happy to check things on screen when guided calmly in plain words.',
  },
  environment: {
    details: [
      'The branch office has a mix of newer office laptops and older shared laptops used near reception.',
      'Staff use the laptops for student attendance, visitor sign-in and exhibition administration.',
      "The school's central IT support visits the branch only once a fortnight.",
      'Monthly Windows updates are downloaded automatically over the branch Wi-Fi.',
    ],
  },
  affectedUsers: {
    low: { count: 3, summary: 'Three reception staff who share the affected laptops.' },
    medium: { count: 8, summary: 'Eight branch office staff waiting on restarts during the day.' },
    high: {
      count: 20,
      summary:
        'Twenty branch staff and tutors facing repeated restarts ahead of open-day registration.',
    },
  },
  customerObjective:
    'Get the monthly updates to complete cleanly so the laptops stop restarting and undoing changes during the workday.',
  customerExpectation:
    'Someone friendly who asks simple focused questions, explains in plain words what might be holding the updates back, gives practical things to try in the meantime, and says when he will hear back.',
  desiredOutcome:
    'Bryn understands in plain words what seems to differ on the affected laptops, has simple safe checks to try in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Bryn clicked the button to try the update again twice this week, and it undid changes both times.',
    'Bryn restarted the laptops manually before leaving one evening, with the same outcome.',
  ],
  recentChanges: ["Bryn cannot think of any office network changes since last month's updates."],

  publicBrief: {
    issue: 'Monthly Windows updates fail to finish and undo changes on branch laptops.',
    impact: {
      low: 'A few laptops waste time restarting, though reception work can still carry on.',
      medium: 'Several branch staff keep losing time waiting for failed restarts during the day.',
      high: 'Repeated failed restarts are disrupting front-desk registration ahead of open day.',
    },
    objective:
      'Narrow down vague details with plain questions, spot what differs on failing laptops, and agree next steps.',
    knownContext:
      'Bryn Pritchard coordinates a branch of the School of Fine Art. He is calm, non-technical and tends to answer vaguely at first.',
    environment:
      'Branch laptops running Windows with automatic monthly updates. You cannot see the laptops on this call.',
  },
  brief: {
    situation:
      'A branch coordinator is calling because monthly Windows updates keep failing and undoing changes on branch laptops. He is calm and polite, but his answers start out vague.',
    goal: 'Use focused plain-language questions to turn vague reports into clear facts, avoid jargon, offer practical safe next steps, and agree when he will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; he answers in broad terms until asked something specific.',
      'You cannot see his laptops in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Our monthly Windows updates keep failing partway through and undoing the changes on a few of our branch laptops.',
  impactVariants: {
    low: {
      summary:
        'It is not stopping work completely, just annoying because the laptops take ages to come back up.',
      detail:
        'Three staff at reception share those machines. They still get their lists done, though waiting twenty minutes while it undoes changes is becoming a nuisance.',
      deadline: 'No big rush, though it would be nice to have them settled this week.',
    },
    medium: {
      summary: 'Several staff are losing chunks of the morning waiting for failed restarts.',
      detail:
        'About eight branch staff rely on those shared desks across shifts, and the update keeps popping back up to try again.',
      deadline: "We would really like them behaving properly before Friday's workshop intake.",
    },
    high: {
      summary:
        'Repeated failed restarts are getting in the way of registration right before our big open day.',
      detail:
        'Twenty staff and tutors use the branch sign-in desks for visitor registration, and laptops locking up mid-shift causes queues in the foyer.',
      deadline: 'Our open day starts early tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'Hello, I rang a few days ago about the monthly updates failing on our branch laptops, and I have not heard back yet.',
      brief:
        'Bryn called a few days ago about failing monthly Windows updates and is waiting for an update.',
    },
    escalated: {
      opening:
        'This is my second call about our branch laptops undoing monthly updates. We still do not have a clear way forward.',
      brief:
        'Bryn has called twice about failing branch laptop updates and still needs a clear plan.',
    },
    closure: {
      opening:
        'I am calling back about the branch laptop updates. They finished cleanly this time, so I wanted to check in before you close the case.',
      brief:
        'Bryn expects to confirm the laptops finished updating and know how to avoid a repeat next month.',
    },
  },
  priorHistory: [
    {
      when: 'A few days ago',
      summary:
        'Bryn reported that monthly Windows updates repeatedly failed and undid changes on branch laptops.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-undoing-changes',
      text: 'The laptop downloads the update, restarts, gets partway through, and then says it could not finish and starts undoing changes.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'Then it comes back to the normal desktop as if nothing ever happened.',
      simple:
        'The laptop restarts for the update, stops partway through, and then undoes the changes.',
    },
    {
      id: 'kf-closure-done',
      text: 'All three laptops finished their monthly updates cleanly yesterday evening with no rollback.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'All three laptops finished their updates cleanly yesterday evening.',
    },
    {
      id: 'kf-branch-setup',
      text: 'They are normal branch laptops on our office Wi-Fi, looked after by central IT when they visit every two weeks.',
      intents: ['environment'],
      simple: 'They are branch laptops on office Wi-Fi. Central IT visits every two weeks.',
    },
    {
      id: 'kf-retried',
      text: 'I clicked retry twice and also restarted them myself before heading home, and the same thing happened.',
      intents: ['already_tried'],
      simple: 'I clicked retry twice and restarted them myself. The same thing happened.',
    },
    {
      id: 'kf-outcome',
      text: 'I just want to know in plain words what is stopping them and what simple things we can try before central IT visits.',
      intents: ['expected_outcome'],
      simple:
        'I want to know in plain words what is stopping them and what simple things we can try.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-when-began',
      intents: ['timing_onset'],
      text: 'It started sometime last week, I think, right around when the new monthly notices popped up.',
      confirmedText:
        'The update reminder first appeared last Tuesday morning, and it has failed three times since then.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-wifi-working',
      intents: ['environment', 'reproducibility'],
      cues: ['internet', 'wi-fi', 'wifi', 'network', 'download', 'connection'],
      checking: 'Let me glance at the update history on the desk laptop.',
      text: 'The Wi-Fi works fine and the download finishes completely; it only fails during the restart part.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exact-update-name',
      intents: ['error_message', 'environment'],
      cues: ['which update', 'update name', 'error number', 'code', 'build', 'edition'],
      text: 'I did not write down the exact update name or any number on the screen. It disappeared too quickly.',
      whoKnows: 'our central IT technician',
    },
    {
      id: 'uf-admin-policy',
      intents: ['account_details', 'environment'],
      cues: ['managed', 'policy', 'intune', 'wsus', 'group policy', 'admin rights'],
      text: 'I do not have administrator access or know how central IT schedules updates on our machines.',
      whoKnows: 'our central IT team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-sculpture-show',
      text: 'The first-year sculpture exhibition opens next Thursday, so the hallway is packed with wooden plinths.',
    },
    {
      id: 'if-new-kettle',
      text: 'We finally replaced the staffroom kettle this week, which cheered everyone up.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-only-three-older-laptops',
      importance: 'important',
      label: 'Only three older reception laptops fail',
      statement:
        'When I checked around the office, it is only our three older reception laptops that fail. The newer laptops in the back office updated completely fine.',
      partialStatement: 'Come to think of it, not every laptop in the branch is having trouble.',
      revealWhen:
        'Asks which specific laptops are affected, how many fail, or whether other laptops in the branch updated normally.',
      intents: ['affected_scope', 'reproducibility'],
      partialIntents: ['problem_description'],
      cues: [
        'how many',
        'which laptops',
        'all of them',
        'every laptop',
        'other laptops',
        'other machines',
        'working fine',
        'updated fine',
        'only some',
        'older',
      ],
      hint: 'Actually, not every laptop in the building is doing this.',
      minDifficulty: 'starter',
      statementTerse:
        'Only the three older reception laptops fail; newer back-office laptops updated fine.',
      statementSimple:
        'Only our three older reception laptops fail. The newer laptops in the back office updated fine.',
      missedConsequence:
        'Treating this as a whole-branch network or school-wide update fault wastes time instead of comparing what makes those three laptops different.',
      betterQuestion:
        'Is this happening on every laptop in the branch, or only on certain machines?',
    },
    {
      id: 'hf-almost-no-disk-space',
      importance: 'critical',
      label: 'Reception laptops nearly out of disk space',
      knowledge: 'after-checking',
      checking:
        'Hang on, let me open the folder view and check the storage bar on this reception laptop.',
      statement:
        'Oh dear, the storage bar is bright red and almost completely full. Tutors saved huge student studio video projects right onto these reception laptops last month.',
      revealWhen:
        'Asks how much free storage or disk space is left on the affected laptops, or whether large files were saved on them recently.',
      intents: ['environment', 'recent_changes'],
      cues: [
        'space',
        'storage',
        'disk',
        'hard drive',
        'full',
        'memory',
        'files saved',
        'room left',
        'free space',
        'capacity',
      ],
      hint: 'Those reception laptops have been holding a lot of big student project files lately.',
      minDifficulty: 'starter',
      statementTerse:
        'The storage bar is red and nearly full because large studio video projects were saved locally.',
      statementSimple:
        'The storage bar is red and almost completely full. Tutors saved large student video projects onto these reception laptops last month.',
      missedConsequence:
        'Without spotting the nearly full storage, retries will keep failing and rolling back regardless of how many times Bryn restarts.',
      betterQuestion:
        'Could you check how much free storage space is left on one of those reception laptops?',
    },
    {
      id: 'hf-unplugged-during-lunch',
      importance: 'important',
      label: 'Laptops unplugged from power during restarts',
      statement:
        'Usually the reception team clicks restart right before heading out for lunch, and they unplug the chargers to tidy the front desk, so the laptops are running on old batteries while trying to install.',
      revealWhen:
        'Asks when the updates are run, whether the laptops stay plugged into mains power during installation, or whether they shut off partway through.',
      intents: ['reproducibility', 'environment', 'already_tried'],
      cues: [
        'plugged in',
        'charger',
        'power',
        'battery',
        'mains',
        'switch off',
        'turn off',
        'when do you run',
        'during restart',
        'lunch',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Staff unplug the chargers to tidy reception before lunch restarts, leaving them on old batteries.',
      statementSimple:
        'Staff unplug the chargers to tidy the front desk before lunch restarts. The laptops run on old batteries while installing.',
      missedConsequence:
        'Even if space is freed, losing battery power mid-install on older laptops can interrupt updates and trigger rollbacks.',
      betterQuestion:
        'Are the laptops staying plugged into wall power while they restart and install the update?',
    },
    {
      id: 'hf-shared-drive-available',
      importance: 'helpful',
      label: 'Shared network folder exists for studio videos',
      statement:
        'We do have a shared school folder on the network where student video projects are meant to live, and tutors just had not moved them off the reception laptops yet.',
      revealWhen:
        'Asks whether there is somewhere safe to move large files off the laptops or how staff can clear space in the meantime.',
      intents: ['workaround', 'environment'],
      cues: [
        'move',
        'shared folder',
        'cloud',
        'onedrive',
        'external drive',
        'free up',
        'clear space',
        'in the meantime',
        'meantime',
        'backup',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'There is a shared school folder where those studio videos are meant to be stored.',
      statementSimple:
        'We have a shared school folder on the network where those student videos are meant to go.',
      missedConsequence:
        'Without confirming a safe destination, Bryn may hesitate to touch student work or risk deleting needed files.',
      betterQuestion:
        'Is there a shared school folder or cloud drive where those large video projects can safely be moved?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-broken-update-release',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        "I assumed this month's Windows update itself must be faulty and everyone across the country is getting the same thing.",
      truth:
        'The newer branch laptops updated normally; in this story the failing reception laptops are nearly out of storage space and are left unplugged on old batteries during restarts.',
    },
  ],

  curveballs: [
    {
      id: 'cb-lost-in-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Right... erm... okay.',
      followUp:
        'Sorry, you lost me a bit there with the technical bits. Could you put that simply?',
      expectedResponse:
        'Slow down, drop any technical terms, restate the point in short everyday words, and check that Bryn feels comfortable with the step.',
      minDifficulty: 'standard',
      effects: { patience: -3, temperature: 3 },
    },
    {
      id: 'cb-open-day-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Oh, I nearly forgot to mention — we have parent and student open-day check-in starting first thing tomorrow, so I really hope these laptops behave by then.',
      followUp:
        'Do you think freeing space will definitely get them updated before tomorrow morning?',
      expectedResponse:
        'Acknowledge the open day calmly, avoid promising a guaranteed fix, suggest testing on one laptop first while plugged in, and agree when you will check back.',
      minDifficulty: 'standard',
      effects: { temperature: 4, patience: -4 },
    },
  ],
  allowedCurveballs: ['go-silent', 'deadline', 'unsupported-guarantee'],

  expectedDiscoveryAreas: [
    'Which laptops fail and which update normally',
    'How much free storage space remains on affected laptops',
    'Whether laptops stay plugged in during restarts',
    'Where large local files can safely be moved',
    'What has already been tried',
  ],
  successCriteria: [
    'Welcomes Bryn warmly and guides vague answers into clear facts using one simple question at a time.',
    'Discovers that only three older reception laptops fail while newer ones succeed, that storage is nearly full from studio videos, and that chargers are unplugged during lunch restarts.',
    'Explains in everyday language why low free space and losing power can interrupt updates.',
    'Suggests safe, clear steps in the meantime (moving videos to the shared folder with tutors, keeping chargers plugged in, testing one laptop first) without promising a guaranteed outcome.',
    'Agrees a clear follow-up time and summarises the plan plainly.',
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Asks one clear everyday question at a time and avoids technical terms like servicing stack or system partition.',
      'Recaps what Bryn found on the laptop in plain words before suggesting next steps.',
    ],
    accountable: [
      'Owns the case, avoids guaranteeing the update will succeed first try, and sets a clear follow-up time.',
    ],
    resourceful: [
      'Compares failing laptops against working ones, checks free storage space, and asks about power habits during restarts.',
    ],
    empathetic: [
      'Stays patient and encouraging with a non-technical coordinator rather than rushing past his vague opening answers.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Accepting his assumption that the monthly update is broken globally without checking whether other laptops updated fine.',
    'Using unexplained system jargon or asking him to run admin tools he does not have permission for.',
    'Telling him to delete student files directly rather than confirming a safe shared location first.',
    'Ending with "try freeing space and let us know" without a clear follow-up time.',
  ],
  goodBehaviours: [
    'Asking whether all branch laptops fail or only particular machines.',
    'Guiding him gently to check the storage bar in everyday language.',
    'Asking whether the laptops stay plugged into mains power when restarting at lunchtime.',
    'Suggesting moving the video projects to the shared school folder first, testing one laptop plugged in, and confirming when to check back.',
  ],
  expectedOutcome:
    'Bryn understands in plain words that nearly full storage and unplugged restarts likely hold back updates on the three reception laptops, has safe steps to try in the meantime, and knows when he will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): only three older reception laptops fail monthly updates while newer office laptops succeed. Those three laptops are nearly out of disk space due to saved studio video projects, and reception staff unplug chargers before lunch restarts so they run on old batteries. Bryn is calm, novice and vague. A strong call turns vague answers into specific facts gently, uncovers the scope, full disk, and unplugged power, uses everyday language, suggests moving videos to the shared folder and keeping power connected on one test laptop first, makes no guarantees, and agrees a follow-up time.',
} satisfies ScenarioInput;

export default scenario;
