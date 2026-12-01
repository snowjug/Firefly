import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (first contact). Everything here is fictional: people, organisation and case.
// Outlook is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Outlook
// desktop hangs on the loading screen right after Tuesday's laptop update. Henrik has a huge
// archived mailbox alongside an older claims-tracking add-in that appears to jam startup; two other
// underwriters who use the exact same add-in are stuck too. Outlook on the web opens normally in
// his browser with all his mail intact, giving him an immediate way to keep working while IT checks
// the add-in.
//
// Henrik is frustrated, intermediate and terse, answering only what is asked. A strong call matches
// his concise pace, acknowledges the backlog pressure, asks targeted scoping questions (web access,
// what changed on Tuesday, add-ins and mailbox setup, who else is stuck), avoids blaming his
// add-in prematurely, gets him working in web mail in the meantime and agrees clear ownership and
// a callback time.

const scenario = {
  id: 'outlook-wont-open-after-update',
  version: 1,
  title: 'Outlook freezes on loading screen after laptop update',
  shortTitle: 'Outlook freezes on loading screen',
  listSummary:
    'A senior underwriter says Outlook freezes on the loading screen after a laptop update.',
  summary:
    'Sev B support call. Henrik Lindholm is a senior underwriter at Humongous Insurance. His Microsoft Outlook desktop app freezes on the loading screen and refuses to open after a recent laptop update. He is frustrated and terse. Practise concise scoping, uncovering add-in and scope clues, interim workarounds and clear ownership.',
  tags: ['outlook', 'startup', 'sev-b', 'core', 'terse customer'],
  estimatedMinutes: 11,

  product: { id: 'outlook', area: 'Desktop app startup' },
  caseReference: 'SIM-510007',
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
  style: 'terse',
  callStage: 'first-contact',
  difficulty: 'standard',

  persona: {
    name: 'Henrik Lindholm',
    speaker: 'male',
    role: 'Senior Underwriter',
    organisation: 'Humongous Insurance',
    background:
      'Henrik reviews high-value commercial policy renewals and broker submissions every day. He relies heavily on email history and policy attachments to approve quotes before renewal deadlines. He knows everyday Windows and Office terms, dislikes small talk and gets impatient when asked to repeat himself.',
    voice:
      'Short, clipped and dry. Gives one-sentence answers and volunteers nothing extra until asked directly. Respects an engineer who gets straight to sharp questions, takes charge cleanly and gives a practical way to keep working while investigating.',
  },
  environment: {
    details: [
      'Henrik works on a company Windows laptop using Microsoft Outlook desktop for broker renewals.',
      'He sits in the commercial underwriting team alongside other senior underwriters.',
      'Policy renewals arrive with long email threads and historical underwriting notes.',
      'An internal IT team deploys monthly laptop updates and manages corporate software plugins.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Henrik only, unable to open Outlook desktop.' },
    medium: {
      count: 3,
      summary: 'Henrik and two senior underwriters on the commercial renewals desk.',
    },
    high: {
      count: 16,
      summary:
        'Sixteen commercial underwriters blocked from desktop mail before month-end renewals.',
    },
  },
  customerObjective:
    'Get Outlook desktop opening again quickly, keep processing urgent broker renewals in the meantime and have one engineer own the investigation.',
  customerExpectation:
    'An engineer who takes charge straight away, skips fluff, explains in plain words what could be stalling startup, gives him a way to read mail in the meantime and says when he will hear back.',
  desiredOutcome:
    'Henrik has a working way to handle renewals in the meantime, understands in plain words what needs checking next, has a named owner and knows when he will hear back.',
  previousTroubleshooting: [
    'Henrik closed Outlook from the taskbar and rebooted his laptop twice. It froze in the exact same place.',
    'Henrik waited twenty minutes on the loading box, and it never moved past the splash screen.',
  ],
  recentChanges: ['Henrik let a scheduled corporate laptop update install on Tuesday evening.'],

  publicBrief: {
    issue: 'Henrik says Outlook freezes on the loading screen and will not open after an update.',
    impact: {
      low: 'One underwriter is slowed down reviewing broker messages.',
      medium: 'Three commercial underwriters cannot open Outlook desktop during renewal week.',
      high: 'Sixteen underwriters are blocked from desktop mail ahead of month-end renewals.',
    },
    objective:
      'Ask crisp questions to narrow the startup freeze, secure an interim workaround and agree next steps.',
    knownContext:
      'Henrik Lindholm is a Senior Underwriter at Humongous Insurance. He is frustrated, terse and comfortable with standard IT terms.',
    environment:
      'Outlook desktop app on a Windows work laptop. You cannot connect to his laptop in this practice call.',
  },
  brief: {
    situation:
      'A senior underwriter is calling because Microsoft Outlook freezes on the loading screen and refuses to open after a laptop update. He is frustrated and gives very brief answers.',
    goal: 'Match his crisp pace, acknowledge his renewal workload, uncover whether web mail works, what plugins or mailbox load he runs and who else is affected, then agree clear ownership and next steps.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his laptop or Outlook profile in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore: 'Outlook freezes on the loading screen and will not open after my laptop updated.',
  impactVariants: {
    low: {
      summary: 'It is just my laptop right now, though I have broker renewals sitting waiting.',
      detail:
        'I cannot check my main desktop inbox. Nothing catastrophic yet, just wasted time every hour it stays stuck.',
      deadline: 'I have three broker quotes to sign off by late afternoon.',
    },
    medium: {
      summary: 'Three of us on the underwriting desk cannot open Outlook during renewal week.',
      detail:
        'Broker renewal packs are piling up and three senior underwriters are stuck staring at the Outlook loading box.',
      deadline: 'We have binding renewal deadlines at five o’clock today.',
    },
    high: {
      summary: 'Sixteen underwriters cannot open desktop Outlook on month-end renewal day.',
      detail:
        'Sixteen commercial underwriters are stalled with dozens of broker policies waiting for approval before cover lapses.',
      deadline: 'Policy renewal cut-offs begin in three hours.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a case yesterday about Outlook freezing on startup, and nobody has come back to me yet.',
      brief:
        'Henrik logged a case yesterday because Outlook freezes on startup and has received no update.',
    },
    escalated: {
      opening:
        'This is my second call about Outlook refusing to load. I need someone who takes ownership instead of telling me to reboot again.',
      brief:
        'Henrik has called before about Outlook hanging on startup and wants sharp scoping and a real owner.',
    },
    closure: {
      opening:
        'Outlook is opening cleanly again now, so I am calling to confirm we can close the case and keep it from hanging again.',
      brief:
        'Henrik expects a crisp wrap-up confirming startup is stable and what prevented the hang.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Henrik reported Outlook freezing on the loading screen after a laptop update. A case was logged with no update since.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-loading-freeze',
      text: 'The blue loading box says loading profile and just sits there forever. No error message appears.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      simple: 'The loading screen sits on loading profile forever with no error.',
    },
    {
      id: 'kf-starts-clean',
      text: 'Outlook opens straight into my inbox in a few seconds now.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Outlook opens into my inbox in a few seconds now.',
    },
    {
      id: 'kf-other-apps-fine',
      text: 'Word, Excel and Teams all open normally on the laptop. Only Outlook hangs.',
      intents: ['environment', 'reproducibility'],
      cues: ['other apps', 'word', 'excel', 'teams', 'office', 'laptop slow', 'anything else'],
      simple: 'Word, Excel and Teams work fine. Only Outlook hangs.',
    },
    {
      id: 'kf-tried-reboot',
      text: 'I killed Outlook and rebooted the laptop twice. Same loading freeze every time.',
      intents: ['already_tried'],
      simple: 'I restarted Outlook and rebooted twice. It froze each time.',
    },
    {
      id: 'kf-prior-contact',
      text: 'I logged this yesterday and was told someone would get back to me. Nobody did.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I logged this yesterday and heard nothing back.',
    },
    {
      id: 'kf-want-moving',
      text: 'I want Outlook working, a way to handle broker mail now, and one person owning this.',
      intents: ['expected_outcome'],
      simple: 'I want Outlook working, access to my mail now, and one owner.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-after-tuesday',
      intents: ['timing_onset'],
      text: 'It worked fine earlier in the week, then refused to open the morning after my laptop updated.',
      confirmedText:
        'It ran fine all day Tuesday. Wednesday morning was the first time it froze on startup.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-update-contents',
      intents: ['recent_changes', 'environment'],
      cues: ['which update', 'what update', 'kb', 'patch name', 'release notes', 'build number'],
      text: 'I do not know which updates IT pushed out. Windows just prompted to restart and update.',
      whoKnows: 'our IT desk',
    },
    {
      id: 'uf-profile-size',
      intents: ['environment', 'account_details'],
      cues: ['how many gigabytes', 'exact size', 'mailbox size', 'file size', 'ost size'],
      text: 'I do not know the exact size in gigabytes. I just know there are years of archived claims in it.',
      whoKnows: 'our IT administrator',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-quarterly-audit',
      text: 'Compliance is auditing our renewal files next month, so everyone is already edgy.',
    },
    {
      id: 'if-building-lift',
      text: 'Half the lifts in our building are out for maintenance, which made everyone late.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-web-outlook-works',
      importance: 'critical',
      label: 'Outlook on the web opens with all mail',
      knowledge: 'after-checking',
      checking: 'Give me a moment, I will open my browser and try Outlook on the web.',
      statement:
        'Outlook on the web opens normally in my browser, and every recent broker email is sitting right there.',
      partialStatement: 'I have not tried reading my mail in a browser yet.',
      revealWhen:
        'Asks whether he can reach his email through Outlook on the web or on another device in the meantime.',
      intents: ['workaround', 'reproducibility', 'environment'],
      partialIntents: ['already_tried'],
      cues: [
        'web',
        'browser',
        'outlook on the web',
        'online',
        'edge',
        'chrome',
        'phone',
        'mobile',
        'workaround',
        'in the meantime',
        'meantime',
        'read your mail',
      ],
      hint: 'I have only tried opening the desktop app so far, nothing in a browser.',
      minDifficulty: 'starter',
      statementTerse: 'Outlook on the web opens fine. All my mail is there.',
      statementSimple:
        'Outlook on the web opens normally in my browser, and all my recent emails are there.',
      missedConsequence:
        'Henrik stays blocked from urgent broker renewals when web mail gives him full access immediately.',
      betterQuestion:
        'Can you open Outlook on the web in your browser so we know whether your mailbox itself is fine and you can work in the meantime?',
    },
    {
      id: 'hf-claims-addin-tuesday',
      importance: 'critical',
      label: 'Huge archive plus older claims-tracking add-in',
      statement:
        'I have a huge archived mailbox plus an older claims-tracking add-in inside Outlook. It started hanging right after Tuesday’s laptop update.',
      partialStatement: 'I do run a specialist underwriting tool inside Outlook.',
      revealWhen:
        'Asks whether he uses any add-ins, plugins, third-party tools or unusually large archived mailboxes in Outlook.',
      intents: ['environment', 'recent_changes'],
      partialIntents: ['problem_description'],
      cues: [
        'add-in',
        'addin',
        'add-ins',
        'plugin',
        'plug-in',
        'extension',
        'third-party',
        'archive',
        'archived',
        'large mailbox',
        'extra tools',
        'claims',
      ],
      hint: 'Outlook normally takes a second to load an extra underwriting tool I use.',
      minDifficulty: 'starter',
      statementTerse:
        'Huge archived mailbox plus an older claims-tracking add-in. Hung right after Tuesday’s update.',
      statementSimple:
        'I have a very large archived mailbox and an older claims-tracking add-in. It started hanging right after Tuesday’s update.',
      missedConsequence:
        'The strongest clue behind the startup freeze after the update is missed, so troubleshooting stays generic.',
      betterQuestion:
        'Do you have any add-ins, plugins or large archived mailboxes connected to Outlook?',
    },
    {
      id: 'hf-two-colleagues-stuck',
      importance: 'important',
      label: 'Two colleagues with the same add-in are stuck',
      statement:
        'Two other underwriters on my desk who run that exact same claims-tracking add-in are also stuck on the loading screen. Colleagues without it opened Outlook fine.',
      byImpact: {
        low: {
          statement:
            'Nobody else on my desk uses that older claims-tracking add-in, and their Outlook opened fine this morning.',
          statementTerse: 'Nobody else uses that add-in; their Outlook opened fine.',
          statementSimple: 'Nobody else on my desk uses that add-in, and their Outlook works fine.',
        },
        high: {
          statement:
            'All sixteen underwriters on our floor run that claims-tracking add-in and are stuck on the loading screen. Staff in finance without it opened Outlook fine.',
          statementTerse:
            'All sixteen underwriters with that add-in are stuck. Finance without it is fine.',
          statementSimple:
            'All sixteen underwriters with that add-in are stuck. Finance staff without it opened Outlook fine.',
        },
      },
      revealWhen:
        'Asks whether any colleagues are seeing the same freeze, and what they have in common.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'anyone else',
        'anybody else',
        'colleagues',
        'other underwriters',
        'who else',
        'just you',
        'only you',
        'same problem',
        'rest of the team',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Two colleagues with the same claims-tracking add-in are stuck too. Others are fine.',
      statementSimple:
        'Two colleagues who use the same claims-tracking add-in are stuck too. People without it are fine.',
      missedConsequence:
        'The shared pattern tying the freeze to that specific add-in after Tuesday’s update is never confirmed.',
      betterQuestion:
        'Is anyone else on your team stuck on the loading screen, and do they share anything in common with your setup?',
    },
    {
      id: 'hf-safe-start-not-tried',
      importance: 'helpful',
      label: 'Has not tested launching in safe mode',
      statement:
        'I only tried normal restarts. I have not tried starting Outlook in safe mode without add-ins or calling IT about the plugin yet.',
      revealWhen:
        'Asks whether he has tried opening Outlook without add-ins or in safe mode, or checked with IT about the plugin.',
      intents: ['already_tried', 'workaround'],
      cues: [
        'safe mode',
        'without add-ins',
        'disable add-in',
        'turn off add-in',
        'started without',
        'called it',
        'spoke to it',
      ],
      minDifficulty: 'standard',
      statementTerse: 'Only normal restarts. Never tried starting without add-ins.',
      statementSimple:
        'I only tried normal restarts. I have not tried starting Outlook without add-ins.',
      missedConsequence:
        'The engineer misses a clean, reversible diagnostic step that can quickly isolate the add-in without rebuilding the whole laptop.',
      betterQuestion:
        'Have you tried starting Outlook without add-ins, or checked with IT about that plugin yet?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-update-broke-mailbox',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement: 'That Tuesday update clearly wrecked my whole email account.',
      truth:
        'His mailbox opens fine in Outlook on the web, and colleagues without the claims-tracking add-in are unaffected. The conflict points to desktop startup with that add-in and large archive rather than a damaged mailbox.',
    },
  ],

  curveballs: [
    {
      id: 'cb-renewal-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'I have binding policy renewals closing at five today. Can you tell me straight whether desktop Outlook will be open before then?',
      followUp: 'I need to know whether to plan my whole afternoon in the browser.',
      expectedResponse:
        'Acknowledge the renewal deadline cleanly, avoid guaranteeing a desktop fix time before testing add-ins and IT review, confirm Outlook on the web covers today’s renewals, and state a clear update time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -5 },
    },
    {
      id: 'cb-credibility-test',
      type: 'challenge-credibility',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Are you actually going to isolate why this froze, or just tell me to reinstall Office like everyone else?',
      followUp: 'I do not have two hours to waste on guesswork.',
      expectedResponse:
        'Stay calm and factual, outline the focused logic (web mail check, isolating the add-in, coordinating with IT on the update), avoid defensiveness, and confirm ownership.',
      minDifficulty: 'standard',
      effects: { temperature: 5, trust: -6 },
    },
  ],
  allowedCurveballs: [
    'deadline',
    'challenge-credibility',
    'unsupported-guarantee',
    'previous-bad-experience',
  ],

  expectedDiscoveryAreas: [
    'Whether web mail works meanwhile',
    'What changed before the freeze',
    'What add-ins or archives he uses',
    'Who else is stuck',
    'What he has already tried',
    'His renewal deadlines today',
  ],
  successCriteria: [
    'Matches Henrik’s concise style, acknowledges the renewal pressure and takes clear ownership.',
    'Confirms Outlook on the web opens normally so he can handle urgent broker renewals in the meantime.',
    'Uncovers the huge archived mailbox, the older claims-tracking add-in and Tuesday’s update.',
    'Discovers that two colleagues running the same add-in are stuck while others without it are fine.',
    'Proposes a targeted next step around testing without the add-in and involving IT, without promising an unverified fix time, and sets a clear callback time.',
  ],
  coachingFocus: ['scoping-discovery', 'empathy-deescalation', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Keeps questions crisp and targeted for a terse customer, skips filler and summarises findings in a couple of clean sentences.',
    ],
    accountable: [
      'Takes ownership of coordinating next steps, avoids unverified fix promises and commits to a specific follow-up time.',
    ],
    resourceful: [
      'Checks web mail right away as an interim path, asks about add-ins and archives, and compares affected versus unaffected colleagues.',
    ],
    empathetic: [
      'Recognises the renewal-day pressure succinctly without overdoing apologies or taking clipped replies personally.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Asking Henrik to reboot again or reinstall Office before scoping add-ins and web access.',
    'Chatting through long preambles when he clearly prefers short, focused questions.',
    'Blaming the third-party add-in as proven fact before testing.',
    'Ending without verifying he can reach urgent mail in the meantime or setting an update time.',
  ],
  goodBehaviours: [
    'Acknowledging the renewal deadline concisely and stating ownership early.',
    'Checking whether Outlook on the web works so he can stay productive right away.',
    'Asking about add-ins, plugins, large archives and whether colleagues share the same freeze.',
    'Suggesting a clean check without add-ins and coordinating with IT on the update.',
    'Confirming a specific callback time and recapping the plan briefly.',
  ],
  expectedOutcome:
    'Henrik has immediate email access via Outlook on the web for today’s renewals, understands the freeze aligns with the claims-tracking add-in and Tuesday’s update across affected colleagues, has a clear next diagnostic step and knows when he will hear back.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Outlook desktop freezes on startup after Tuesday’s laptop update due to a conflict involving an older claims-tracking add-in alongside a huge archived mailbox. Two colleagues running the same add-in are also stuck, while others without it open Outlook normally. Outlook on the web works cleanly as an immediate workaround. Henrik is frustrated, intermediate and terse. A strong call keeps questions sharp, secures web mail as interim cover, uncovers the add-in, archive and colleague pattern, resists unsupported guarantees and sets a clear callback time.',
} satisfies ScenarioInput;

export default scenario;
