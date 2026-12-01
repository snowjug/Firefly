import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (follow-up). Everything here is fictional: people, organisation and case.
// Microsoft Teams is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): screen
// sharing goes blank only when Salma shares from the Teams desktop app while connected to her
// dual-monitor dock, which received a display update on Monday. During an office dry run, internal
// colleagues saw the exact same blank window, so it is not limited to external guests. Sharing a
// single PowerPoint presentation from Teams in the web browser works reliably as a workaround.
//
// Salma is frustrated, intermediate and demanding on a follow-up call after hearing nothing back.
// A strong call acknowledges the missed follow-up and client embarrassment, takes ownership early,
// scopes what actually triggers the blank screen (app vs browser, monitor setup, internal vs
// external, Monday change), identifies the browser workaround for tomorrow's event and agrees a
// concrete callback time without making promises she cannot keep.

const scenario = {
  id: 'teams-screen-sharing-blank-for-attendees',
  version: 1,
  title: 'Teams screen sharing shows blank for webinar attendees',
  shortTitle: 'Screen sharing shows blank',
  listSummary:
    'An events manager follows up after Teams screen sharing showed blank during client webinars.',
  summary:
    'Sev B follow-up call. Salma Benali manages client events at Lucerne Publishing. Her Microsoft Teams screen sharing shows a blank black window for webinar attendees, and nobody updated her since her earlier case. She is frustrated and demanding. Practise ownership, de-escalation, structured scoping and practical workarounds.',
  tags: ['teams', 'screen sharing', 'sev-b', 'core', 'follow-up'],
  estimatedMinutes: 11,

  product: { id: 'teams', area: 'Meetings and screen sharing' },
  caseReference: 'SIM-510003',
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
  style: 'demanding',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Salma Benali',
    speaker: 'female',
    role: 'Client Events Manager',
    organisation: 'Lucerne Publishing',
    background:
      'Salma runs online book launches, editorial showcases and client briefings for Lucerne Publishing. She presents live in Microsoft Teams several times a week and is comfortable with standard meeting controls, though she leaves hardware and IT policies to support. She is chasing a case logged two days ago with no update.',
    voice:
      'Direct, brisk and demanding. Speaks in clear sentences, expects the engineer to know why she is chasing and pushes for firm timelines. Softens when someone owns the case, acknowledges how awkward a blank screen looks in front of clients, and asks sharp scoping questions.',
  },
  environment: {
    details: [
      'Salma hosts live client showcases and webinars in Microsoft Teams from her office desk.',
      'Her webinars usually include external publishing clients alongside two or three colleagues from Lucerne Publishing.',
      'She presents slides and live book layouts from her work laptop.',
      'Lucerne Publishing has a small internal IT desk that handles laptop hardware and updates.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Salma only, during her own client demos.' },
    medium: {
      count: 3,
      summary: 'Salma and two event coordinators presenting on the same office desks.',
    },
    high: {
      count: 10,
      summary: 'Ten client-facing presenters running autumn catalogue launches all week.',
    },
  },
  customerObjective:
    'Stop screen sharing from showing blank during client webinars, have a reliable backup for tomorrow’s event and get one named engineer owning the follow-up.',
  customerExpectation:
    'An owner who takes charge of the open case, explains in plain words what might be happening, agrees a reliable way to run tomorrow’s webinar in the meantime and states when she will hear back.',
  desiredOutcome:
    'Salma has a named owner, understands in plain words what to check around her desk setup, has a workable plan for tomorrow’s showcase in the meantime and knows exactly when she will hear back.',
  previousTroubleshooting: [
    'Salma left the rehearsal meeting and rejoined twice, and the shared window stayed blank.',
    'Salma asked attendees to switch off incoming video and rejoin, which made no difference.',
  ],
  recentChanges: [
    'Salma did not change any webinar invite settings or attendee permissions this week.',
  ],

  publicBrief: {
    issue:
      'Salma says her Teams screen sharing appears blank for attendees during external client webinars.',
    impact: {
      low: 'One upcoming demo looks unprofessional, though slides could still be emailed afterwards.',
      medium: 'Several client webinars risk showing blank screens during key publishing showcases.',
      high: 'Autumn catalogue launch webinars for major clients are at risk all week.',
    },
    objective:
      'Acknowledge the missed follow-up, scope what triggers the blank screen and agree a safe plan.',
    knownContext:
      'Salma Benali manages client events at Lucerne Publishing. She is frustrated, demanding and comfortable with everyday IT terms.',
    previousContact:
      'Salma logged a case two days ago after a rehearsal showed a blank screen and has had no update since.',
    environment:
      'Live client webinars hosted in Microsoft Teams from a work laptop. You cannot inspect her device in this call.',
  },
  brief: {
    situation:
      'A client events manager is following up on an open case because her Microsoft Teams screen sharing shows a blank black window for webinar attendees. Nobody updated her after her first call, and she has a major client showcase approaching.',
    goal: 'Take ownership early, acknowledge the delay and client impact, ask focused questions to isolate what triggers the blank screen, confirm a workaround in the meantime and agree a specific update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her laptop or webinar setup in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'My screen sharing in Teams keeps showing a completely blank black box for webinar attendees.',
  impactVariants: {
    low: {
      summary:
        'It is just my own demo slot right now, though looking at a blank screen in front of a client is mortifying.',
      detail:
        'I can email slides afterwards if I have to, so nothing collapses, yet it looks sloppy when a publisher cannot show its own artwork live.',
      deadline: 'My next client walkthrough is in two days, so I need a clear answer before then.',
    },
    medium: {
      summary:
        'Three of us run client webinars from these desks, and we have major publishing showcases lined up.',
      detail:
        'Two coordinators and I have client showcases back to back. Yesterday we had to talk through artwork nobody could see, and clients started asking if the call had frozen.',
      deadline: 'Our next live client showcase starts tomorrow afternoon.',
    },
    high: {
      summary:
        'Ten presenters are running our autumn catalogue launch webinars all week and clients cannot see a single slide.',
      detail:
        'Every big retail buyer is booked into our autumn launch sessions. If screen sharing stays black, we cannot show cover art or schedules to key accounts.',
      deadline: 'The first catalogue launch session goes live tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a case two days ago about attendees only seeing a black box when I share in Teams, and nobody has called me back.',
      brief:
        'Salma logged a case two days ago about blank screen sharing in Teams webinars and has heard nothing back.',
    },
    escalated: {
      opening:
        'This is my second time chasing this blank screen problem in Teams, and I still do not have a single person owning it.',
      brief:
        'Salma has chased this blank screen issue before with no progress. She wants an owner and a solid plan for her events.',
    },
    closure: {
      opening:
        'I am calling to wrap up the blank screen case now that our rehearsal shared cleanly, and I want to know what stops it returning.',
      brief:
        'Salma expects to confirm the webinar setup is working reliably and understand what prevented it before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Two days ago',
      summary:
        'Salma reported that webinar attendees saw a blank black screen when she shared content in Teams. A case was opened and she was promised a callback.',
    },
    {
      when: 'Since then',
      summary: 'No engineer has contacted her or sent an update.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-blank-box',
      text: 'The red border shows around my screen as if I am sharing normally, yet everyone else just sees a solid black rectangle.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'My voice comes through fine and chat works, it is only the shared picture that turns black.',
      simple: 'My screen looks shared to me, but everyone else sees a black box.',
    },
    {
      id: 'kf-rehearsal-clean',
      text: 'Our rehearsal this morning shared every slide cleanly with no black window at all.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'Our rehearsal shared every slide clearly this morning.',
    },
    {
      id: 'kf-work-setup',
      text: 'I present from my work laptop at my office desk using the Teams app.',
      intents: ['environment'],
      simple: 'I present from my work laptop at my office desk.',
    },
    {
      id: 'kf-tried-rejoin',
      text: 'I left and rejoined the call twice and asked attendees to turn off video. None of it changed the black screen.',
      intents: ['already_tried'],
      simple: 'I rejoined twice and asked people to turn off video. Nothing helped.',
    },
    {
      id: 'kf-no-callback',
      text: 'I opened this case two days ago and was promised a callback the next morning, which never happened.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I logged this two days ago and nobody called me back.',
    },
    {
      id: 'kf-need-owner',
      text: 'I need one engineer to own this, explain what is happening and make sure we can run tomorrow’s webinar safely.',
      intents: ['expected_outcome'],
      simple: 'I need one owner, a clear reason and a safe plan for tomorrow.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-started-this-week',
      intents: ['timing_onset'],
      text: 'It worked smoothly last Friday, then went blank during our first dry run early this week.',
      confirmedText:
        'Tuesday morning was the very first rehearsal where the blank rectangle appeared.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-graphics-driver',
      intents: ['environment'],
      cues: [
        'graphics driver',
        'display driver',
        'hardware acceleration',
        'gpu',
        'firmware',
        'model number',
      ],
      text: 'I have no idea which display driver or hardware settings are on the laptop. Our IT desk handles all of that.',
      whoKnows: 'our internal IT desk',
    },
    {
      id: 'uf-meeting-policy',
      intents: ['account_details', 'environment'],
      cues: ['meeting policy', 'tenant policy', 'admin centre', 'admin center', 'bandwidth policy'],
      text: 'I cannot see our Teams admin policies. IT controls all the webinar settings behind the scenes.',
      whoKnows: 'our IT administrator',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-author-travel',
      text: 'One of our guest authors missed her train from Edinburgh yesterday, so we are juggling the speaking order anyway.',
    },
    {
      id: 'if-studio-lighting',
      text: 'Marketing just bought ring lights for the meeting pods, which barely fit on the desks.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-dock-update-monday',
      importance: 'critical',
      label: 'Only fails on desktop app with updated dual-monitor dock',
      statement:
        'It only seems to happen when I share from the Teams desktop app plugged into my dual-monitor dock. IT ran a display update on that dock on Monday afternoon.',
      partialStatement:
        'IT pushed a small update to my desk equipment on Monday, though I did not think much of it.',
      revealWhen:
        'Asks whether anything changed on her laptop or desk setup recently, or whether she uses external screens or a dock when sharing.',
      intents: ['recent_changes', 'environment'],
      partialIntents: ['timing_onset'],
      cues: [
        'change',
        'changed',
        'update',
        'updated',
        'monitor',
        'monitors',
        'second screen',
        'dual',
        'dock',
        'docking',
        'monday',
        'desktop app',
      ],
      hint: 'Now you mention it, IT did update something at my desk on Monday.',
      minDifficulty: 'starter',
      statementTerse:
        'Only happens in the desktop app on my dual-monitor dock, which IT updated on Monday.',
      statementSimple:
        'It only happens in the Teams desktop app when plugged into my dual-monitor dock. IT updated that dock on Monday.',
      missedConsequence:
        'Without spotting the Monday dock update and desktop app tie-in, troubleshooting chases webinar guest policies instead of the display path.',
      betterQuestion:
        'Did anything change on your laptop or monitor setup around Monday, and are you using external screens or a dock?',
    },
    {
      id: 'hf-browser-deck-workaround',
      importance: 'critical',
      label: 'Sharing a single PowerPoint deck in browser works',
      knowledge: 'after-checking',
      checking:
        'Hold on, I have a test room open in my browser right now so let me try sharing a slide deck there.',
      statement:
        'Sharing a single PowerPoint deck straight from Teams in the web browser actually displays cleanly. It is only sharing my screen from the desktop app that goes black.',
      revealWhen:
        'Asks whether she has tested Teams in a web browser, or whether sharing a single slide file instead of the whole screen works as a workaround.',
      intents: ['workaround', 'reproducibility', 'already_tried'],
      cues: [
        'browser',
        'web',
        'edge',
        'chrome',
        'powerpoint',
        'slide deck',
        'single window',
        'workaround',
        'in the meantime',
        'meantime',
        'another way',
        'test',
      ],
      hint: 'I have not checked if presenting slides through the web browser behaves any differently.',
      minDifficulty: 'starter',
      statementTerse:
        'Sharing a single PowerPoint deck in the browser works fine; desktop screen sharing goes black.',
      statementSimple:
        'Sharing one PowerPoint deck from Teams in the web browser works fine. Only sharing my screen from the desktop app goes black.',
      missedConsequence:
        'Salma is left panicking about tomorrow’s showcase without a proven, low-risk way to present her slides in the meantime.',
      betterQuestion:
        'Have you tried presenting a single PowerPoint deck from Teams in the web browser to see if that works in the meantime?',
    },
    {
      id: 'hf-internal-also-blank',
      importance: 'important',
      label: 'Internal office colleagues saw the same blank window',
      statement:
        'When we ran a dry run inside the office yesterday, two colleagues sitting across the room saw the exact same blank black window as our outside guests.',
      revealWhen:
        'Asks whether internal colleagues see the shared screen properly or whether everyone in the meeting sees the blank window.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'internal',
        'colleagues',
        'inside',
        'only external',
        'everyone',
        'every attendee',
        'guests only',
        'who sees',
        'dry run',
        'office',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Internal colleagues in the office saw the same blank window during our dry run.',
      statementSimple:
        'Internal colleagues in our office saw the exact same blank window as our outside guests.',
      missedConsequence:
        'The engineer may waste time checking external guest permissions when the issue affects every viewer equally.',
      betterQuestion:
        'Do your internal colleagues see the shared screen normally, or do they get the same blank window?',
    },
    {
      id: 'hf-colleagues-same-dock',
      importance: 'helpful',
      label: 'Other coordinators share the same hot-desks',
      statement:
        'Two other event coordinators use the exact same dual-monitor hot-desks when I am not there, so if the dock update broke it they could hit it too.',
      byImpact: {
        low: {
          statement:
            'Only I have presented from this dock so far, and nobody else has mentioned a blank screen.',
          statementTerse: 'Only I have presented from this dock so far.',
          statementSimple: 'Only I have used this dock to present so far. Nobody else reported it.',
        },
        high: {
          statement:
            'All ten of our launch presenters use those same updated dual-monitor desks across the events floor.',
          statementTerse: 'All ten presenters use the same updated dual-monitor desks.',
          statementSimple:
            'All ten launch presenters use those same updated dual-monitor desks on our floor.',
        },
      },
      revealWhen:
        'Asks whether other presenters or colleagues share the same setup or have hit the same problem.',
      intents: ['affected_scope', 'environment'],
      cues: [
        'anyone else',
        'other presenters',
        'coordinators',
        'who else',
        'same desk',
        'same setup',
        'how many',
      ],
      minDifficulty: 'standard',
      statementTerse: 'Two other coordinators share these same dual-monitor desks.',
      statementSimple:
        'Two other event coordinators use the same dual-monitor desks, so they could hit this too.',
      missedConsequence:
        'The engineer misses that other presenters on identical desks may need the same interim guidance before their events.',
      betterQuestion:
        'Does anyone else present from the same desk setup or run into the same blank screen?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-external-guest-block',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I assumed a security rule was blocking external clients from seeing our shared screens.',
      truth:
        'Internal colleagues saw the exact same blank window during a dry run, so it is not an external-guest restriction. The desktop app and Monday dock display update are the much stronger leads.',
    },
  ],

  curveballs: [
    {
      id: 'cb-demand-guarantee',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Look, I have senior clients joining tomorrow afternoon. Can you guarantee right now that screen sharing from my desktop app will be fixed by noon?',
      followUp: 'I need a straight yes or no so I know whether to move the event.',
      expectedResponse:
        'Be honest that you cannot guarantee a fix time before IT checks the dock and app, while committing firmly to what you will do, the browser slide workaround and your exact next update time.',
      minDifficulty: 'starter',
      effects: { temperature: 6, patience: -5 },
    },
    {
      id: 'cb-ask-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 5, latestTurn: 9, whenOwnershipUnclear: true },
      statement:
        'Nobody followed up on my first case. Should I be speaking to a team lead so this does not fall through the cracks again?',
      followUp: 'How do I know this will not just sit in a queue again?',
      expectedResponse:
        'Acknowledge the earlier miss without excuses, confirm clearly that you own the case personally, offer escalation details transparently if she still wants them, and state a concrete callback time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, trust: -6 },
    },
    {
      id: 'cb-missed-callback-anger',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Every time we log something before a launch, we get told an engineer will ring back and then silence for forty-eight hours.',
      followUp: 'Why should I trust that this call will be any different?',
      expectedResponse:
        'Own the gap without defending past handling, give your name and a specific time you will contact her even if investigation is still underway.',
      minDifficulty: 'challenge',
      effects: { temperature: 5, trust: -6 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'ask-manager',
    'previous-bad-experience',
    'deadline',
  ],

  expectedDiscoveryAreas: [
    'Who sees the blank screen',
    'What changed on her desk setup',
    'Whether web browser sharing works',
    'Which other presenters share the setup',
    'How to protect tomorrow’s event',
    'What happened on her earlier case',
  ],
  successCriteria: [
    'Acknowledges the missed follow-up and client pressure straight away and takes clear ownership of the case.',
    'Isolates that internal attendees also see the blank window, ruling out an external-only block.',
    'Discovers that it happens in the desktop app on a dual-monitor dock updated on Monday.',
    'Identifies sharing a single PowerPoint deck in the web browser as a practical workaround for tomorrow’s webinar.',
    'Declines to make an unsupported fix guarantee while giving a concrete plan and specific callback time.',
  ],
  coachingFocus: ['empathy-deescalation', 'scoping-discovery', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Keeps answers direct and structured for a demanding events manager, summarising the workaround and next steps clearly.',
    ],
    accountable: [
      'Owns the missed follow-up without excuses, refuses to promise an unverified fix time, and commits to a specific update time.',
    ],
    resourceful: [
      'Tests assumptions by checking internal viewers, desk hardware changes and web-browser slide sharing as an interim safeguard.',
    ],
    empathetic: [
      'Names the real stress of hosting live client showcases with a blank screen and stays calm under direct pressure.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Ignoring that nobody followed up on her earlier case or making excuses for the queue.',
    'Accepting her guess that external client security rules are to blame without checking internal attendees.',
    'Promising the desktop app will definitely be fixed before tomorrow afternoon.',
    'Ending the call without confirming a safe way to present slides in the meantime.',
  ],
  goodBehaviours: [
    'Apologising clearly for the missed update and stating that you are taking ownership now.',
    'Asking whether internal colleagues see the same blank window as external guests.',
    'Asking about external monitors, docks and any recent desk updates.',
    'Checking whether sharing a slide deck in the web browser works as an interim plan.',
    'Giving a clear update time and summarising both the workaround and the follow-up.',
  ],
  expectedOutcome:
    'Salma knows who owns her case, understands the blank screen points to the desktop app and Monday dock update rather than guest blocks, has a working browser slide-sharing plan for tomorrow’s event and has a specific time for her next update.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): screen sharing goes blank only from the Teams desktop app when docked to dual monitors updated on Monday. Internal office attendees saw the same blank box, ruling out an external guest block. Sharing a single PowerPoint deck in the browser works cleanly as a workaround. Salma is frustrated, intermediate and demanding on a follow-up call. A strong call owns the missed callback early, scopes internal vs external viewers, discovers the Monday dock update and browser workaround, refuses unsupported guarantees and commits to a clear update time.',
} satisfies ScenarioInput;

export default scenario;
