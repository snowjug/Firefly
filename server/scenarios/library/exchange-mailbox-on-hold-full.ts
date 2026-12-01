import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (follow-up). Everything here is fictional: people, organisation and case.
// Exchange Online is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// Daniela's mailbox was placed on a legal hold during a company merger review last year, so every
// message she deletes stays preserved in a hidden recovery area behind the scenes. That hidden
// recovery area has now filled up, stopping her from deleting items or receiving new mail even
// though her visible inbox quota bar shows plenty of spare space. Colleagues can still reach her
// on Microsoft Teams to share urgent case files while email is paused, and only the managing
// partner and compliance lead can confirm whether last year's hold can be lifted or storage should
// be expanded instead.
//
// Daniela is frustrated, intermediate and talkative on a follow-up call after getting no callback.
// A strong call acknowledges the missed follow-up and work stress, lets her vent briefly before
// steering with crisp questions (visible storage bar, any past holds or reviews, interim Teams
// channel, who decides on holds), explains the hidden recovery area in plain words without telling
// her to bypass a hold, and agrees clear ownership and an update time.

const scenario = {
  id: 'exchange-mailbox-on-hold-full',
  version: 1,
  title: 'Mailbox stays full after emptying inbox and deleted items',
  shortTitle: 'Mailbox stays full after emptying',
  listSummary:
    'A senior paralegal follows up because her mailbox stays full after emptying her folders.',
  summary:
    'Sev B follow-up call. Daniela Costa is a senior paralegal at First Up Consultants. She cannot delete emails or receive new mail in Exchange Online even after emptying her inbox and deleted items, and nobody updated her earlier case. She is frustrated and talkative. Practise empathy, ownership, focused scoping and plain-language explanation.',
  tags: ['exchange online', 'mailbox quota', 'sev-b', 'core', 'follow-up'],
  estimatedMinutes: 11,

  product: { id: 'exchange-online', area: 'Mailbox quotas and holds' },
  caseReference: 'SIM-510011',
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
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Daniela Costa',
    speaker: 'female',
    role: 'Senior Paralegal',
    organisation: 'First Up Consultants',
    background:
      'Daniela manages contract bundles, court filings and client correspondence for senior partners at First Up Consultants. She handles large volumes of email attachments every day and is comfortable with standard Outlook folders and storage bars, though she has no Exchange admin access. She is chasing an earlier ticket with no update.',
    voice:
      'Frustrated, expressive and talkative. Describes all the folders she spent an hour tidying up, worries about missing client filings and goes off on small tangents before coming back to the point. Calms down when someone listens kindly, takes clear ownership and explains things in plain words.',
  },
  environment: {
    details: [
      'Daniela uses Outlook connected to Exchange Online for client filings and partner correspondence.',
      'Her legal team exchanges large document bundles and court schedules by email and internal chat.',
      'She works closely with two partners and a small paralegal group.',
      'The firm’s IT administrator and compliance lead manage Exchange mailbox quotas and governance rules.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Daniela only, unable to delete or receive new mail.' },
    medium: {
      count: 3,
      summary: 'Daniela and two other paralegals who worked on the same review project.',
    },
    high: {
      count: 10,
      summary: 'Ten legal staff unable to receive client filings ahead of a court deadline.',
    },
  },
  customerObjective:
    'Get her email receiving and deleting properly again, understand in plain words why emptying her folders did nothing, and have one engineer own the follow-up.',
  customerExpectation:
    'An engineer who takes charge of the open case, explains in plain words what could be filling her mailbox, checks how she can cover urgent filings in the meantime and states when she will hear back.',
  desiredOutcome:
    'Daniela understands in plain words why deleting emails may not free space right away, has an interim plan for urgent files in the meantime, has a named owner coordinating with IT and knows when she will hear back.',
  previousTroubleshooting: [
    'Daniela spent an hour deleting old attachment threads and emptying her Deleted Items folder twice.',
    'Daniela closed Outlook and checked Outlook on the web, and both still warned that her mailbox is full.',
  ],
  recentChanges: [
    'Daniela did not receive an unusual burst of giant files this week compared with normal case weeks.',
  ],

  publicBrief: {
    issue:
      'Daniela cannot delete emails or receive new mail even after emptying her inbox and deleted items.',
    impact: {
      low: 'One paralegal cannot receive new mail while waiting on routine responses.',
      medium:
        'Urgent contract correspondence is bouncing back during an active client filing week.',
      high: 'Ten legal staff cannot receive court and client emails ahead of a filing deadline.',
    },
    objective:
      'Acknowledge the missed update, scope what is filling the mailbox and agree clear next steps.',
    knownContext:
      'Daniela Costa is a Senior Paralegal at First Up Consultants. She is frustrated, talkative and comfortable with Outlook.',
    previousContact:
      'Daniela logged a case yesterday after her mailbox stayed full despite emptying folders, and had no callback.',
    environment:
      'Exchange Online mailbox accessed from Outlook desktop and web. You cannot inspect her mailbox quotas in this call.',
  },
  brief: {
    situation:
      'A senior paralegal is following up on an open case because she cannot delete emails or receive new mail in Exchange Online even after emptying her inbox and deleted items. Nobody updated her since yesterday, and she is frustrated and talkative.',
    goal: 'Acknowledge the missed callback and her frustration, steer her stories into clear facts (visible space bar, any past governance rules on her mailbox, interim channels), explain in plain words without advising her to remove any legal protection, and agree clear next steps.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her Exchange mailbox quotas or rules in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'I still cannot delete emails or receive new mail even though I emptied my inbox and deleted items.',
  impactVariants: {
    low: {
      summary:
        'It is just my mailbox right now, yet having incoming emails bounce back makes me look disorganized.',
      detail:
        'Clients get a rejection notice when they try to send me routine paperwork. Nothing has blown up yet, though I cannot work properly with mail frozen.',
      deadline: 'I have a regular case update due tomorrow afternoon.',
    },
    medium: {
      summary:
        'Contract emails are bouncing back right in the middle of an active client filing week.',
      detail:
        'Three of us on the filing team are fielding anxious messages because partner sign-offs and outside counsel letters are bouncing back full.',
      deadline: 'We have a court bundle deadline tomorrow afternoon.',
    },
    high: {
      summary:
        'Ten of us across the legal group are bouncing client emails ahead of a formal filing cut-off.',
      detail:
        'Ten legal staff cannot accept incoming documents while opposing counsel and partners try to finalise court bundles.',
      deadline: 'The court filing window closes tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a case yesterday because my mailbox keeps saying it is full after I emptied everything, and nobody has called me back.',
      brief:
        'Daniela logged a case yesterday about her mailbox staying full after emptying folders and has received no update.',
    },
    escalated: {
      opening:
        'This is my second call about my mailbox rejecting mail after I cleared out folders, and I need someone to actually take charge.',
      brief:
        'Daniela called before about her full mailbox with no progress. She wants clear ownership and a real explanation.',
    },
    closure: {
      opening:
        'My email is flowing in again and deleting works normally now, so I am calling to check we can close this case cleanly.',
      brief:
        'Daniela expects confirmation that mail is working normally and a short plain recap of what was adjusted.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Daniela reported that she could not delete emails or receive new mail despite emptying her inbox and Deleted Items folder. A case was opened with no callback since.',
    },
    {
      when: 'Since then',
      summary: 'No engineer has updated her or contacted IT.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-cannot-delete-receive',
      text: 'Deleting any email gives a mailbox-full warning, and incoming emails from colleagues bounce straight back.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'I emptied Deleted Items twice and it still refuses to let me clear another note.',
      simple: 'Trying to delete says my mailbox is full, and incoming emails bounce back.',
    },
    {
      id: 'kf-mail-flowing',
      text: 'Incoming client emails are landing in my inbox again and deleting old drafts works straight away.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple: 'New emails arrive again and deleting works normally.',
    },
    {
      id: 'kf-both-clients',
      text: 'I see the exact same full-mailbox warning in Outlook on my laptop and in Outlook on the web.',
      intents: ['environment', 'reproducibility'],
      cues: ['web', 'browser', 'desktop', 'both', 'outlook on the web', 'where'],
      simple: 'Both Outlook desktop and Outlook on the web show the same full warning.',
    },
    {
      id: 'kf-emptied-folders',
      text: 'I cleared out hundreds of old attachments, emptied Deleted Items twice and restarted Outlook, and nothing budged.',
      intents: ['already_tried'],
      simple: 'I cleared hundreds of emails and emptied Deleted Items twice with no change.',
    },
    {
      id: 'kf-no-update',
      text: 'I rang yesterday afternoon and was told someone would check and call me back this morning, yet I heard nothing.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called yesterday and never received the promised callback.',
    },
    {
      id: 'kf-want-plain-answer',
      text: 'I need one engineer to own this, tell me in plain words why emptying my folders did not free space, and get my mail moving again.',
      intents: ['expected_outcome'],
      simple: 'I need one owner, a plain explanation and my mail working again.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-started-yesterday',
      intents: ['timing_onset'],
      text: 'The full warnings started popping up recently, and incoming mail stopped altogether sometime yesterday.',
      confirmedText:
        'Actually, yesterday lunchtime was when the first client rang to say her email to me had bounced back.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exact-quotas',
      intents: ['environment', 'account_details'],
      cues: [
        'gigabytes',
        'quota size',
        'recoverable items size',
        '100 gb',
        'storage limit',
        'archive enabled',
      ],
      text: 'I cannot see any behind-the-scenes storage limits or hidden folder sizes. Our IT administrator would have to look.',
      whoKnows: 'our IT administrator',
    },
    {
      id: 'uf-hold-type',
      intents: ['account_details'],
      cues: ['litigation hold', 'in-place hold', 'retention label', 'which hold', 'policy name'],
      text: 'I do not know what exact technical name IT used when they set up the preservation rule on my account.',
      whoKnows: 'our compliance lead and IT administrator',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-printing-room',
      text: 'Our big binding machine jammed twice this morning too, so the whole paralegal bay is having a day.',
    },
    {
      id: 'if-train-strike',
      text: 'Half the partners worked from home today because the commuter trains were cancelled.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-legal-hold-merger',
      importance: 'critical',
      label: 'Mailbox placed on legal hold during merger review',
      statement:
        'Wait — now that you ask about preservation rules, my mailbox was put on a legal hold during a big merger review last year. Nobody ever told me it keeps deleted emails tucked away in a hidden recovery area that can fill up behind the scenes.',
      partialStatement: 'Our firm locked down some accounts during a merger review last year.',
      revealWhen:
        'Asks whether her mailbox has ever been placed on a legal hold, retention rule or preservation lock, or whether anything special applies to deleted items.',
      intents: ['recent_changes', 'account_details', 'environment'],
      partialIntents: ['problem_description'],
      cues: [
        'hold',
        'legal hold',
        'litigation hold',
        'retention',
        'preservation',
        'compliance',
        'recoverable',
        'recovery',
        'hidden',
        'audit',
        'merger',
        'review',
      ],
      hint: 'Now I think about it, compliance did put a special lock on a few of our mailboxes during a project last year.',
      minDifficulty: 'starter',
      statementTerse:
        'My mailbox was put on legal hold during last year’s merger review, filling up a hidden recovery area.',
      statementSimple:
        'My mailbox was put on a legal hold during a merger review last year, so deleted items filled up a hidden recovery area.',
      missedConsequence:
        'Without discovering the legal hold, the engineer keeps asking Daniela to delete more messages, which only pushes more items into the full hidden recovery space.',
      betterQuestion:
        'Has your mailbox ever been placed on a legal hold, retention policy or special compliance lock?',
    },
    {
      id: 'hf-inbox-shows-room',
      importance: 'important',
      label: 'Visible inbox quota bar still shows plenty of room',
      knowledge: 'after-checking',
      checking: 'Hold on, let me glance at the storage bar in my Outlook settings right now.',
      statement:
        'That is what drove me mad — my visible inbox storage bar still shows plenty of spare room, less than half full, even while Outlook insists my mailbox has no space left.',
      revealWhen:
        'Asks what her visible mailbox storage bar or folder usage shows after clearing out her inbox and Deleted Items.',
      intents: ['error_message', 'reproducibility', 'environment'],
      cues: [
        'storage bar',
        'quota',
        'how full',
        'percentage',
        'space left',
        'plenty of room',
        'settings',
        'mailbox size',
        'how much space',
        'visible',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'My visible storage bar shows plenty of room, less than half full, yet mail still bounces.',
      statementSimple:
        'My visible inbox storage bar shows plenty of spare room, even though Outlook says it is full.',
      missedConsequence:
        'The mismatch between visible inbox space and behind-the-scenes recovery space is missed.',
      betterQuestion:
        'What does your visible mailbox storage bar show right now after emptying your folders?',
    },
    {
      id: 'hf-teams-still-works',
      importance: 'important',
      label: 'Colleagues can reach her on Teams for priority files',
      statement:
        'Colleagues and partners can still message me on Microsoft Teams and drop urgent case files into our team channel while email is paused, though outside clients still expect email.',
      revealWhen:
        'Asks whether she has another channel like Microsoft Teams or a shared mailbox to receive urgent documents in the meantime.',
      intents: ['workaround'],
      cues: [
        'workaround',
        'in the meantime',
        'meantime',
        'teams',
        'chat',
        'shared mailbox',
        'another way',
        'urgent files',
        'keep working',
        'alternative',
      ],
      minDifficulty: 'starter',
      statementTerse: 'Colleagues can still send urgent files on Teams while email is paused.',
      statementSimple:
        'Colleagues can still reach me on Teams and share urgent files there while my email is paused.',
      missedConsequence:
        'Daniela feels completely stranded instead of using Teams to keep internal filing work moving in the meantime.',
      betterQuestion:
        'Can colleagues still reach you and share urgent files another way, such as on Teams, in the meantime?',
    },
    {
      id: 'hf-partner-must-confirm-hold',
      importance: 'helpful',
      label: 'Partner and compliance must approve hold changes',
      statement:
        'Only our managing partner and compliance lead can confirm whether last year’s merger hold can be lifted now, or whether IT needs to expand storage and archive space instead of touching the hold.',
      byImpact: {
        low: {
          statement:
            'Only my supervising partner and compliance lead can say whether the merger hold on my mailbox can be lifted or if IT should expand storage instead.',
          statementTerse:
            'Only my partner and compliance lead can approve lifting the hold or expanding storage.',
          statementSimple:
            'Only my partner and compliance lead can confirm whether to lift the hold or expand storage instead.',
        },
        high: {
          statement:
            'Only the managing partner and compliance lead can sign off on whether the merger hold across all ten legal mailboxes can be lifted or whether IT must expand archive storage across the group.',
          statementTerse:
            'Only the managing partner and compliance lead can approve lifting the hold or expanding storage for all ten staff.',
          statementSimple:
            'Only the managing partner and compliance lead can confirm lifting the hold or expanding storage for all ten mailboxes.',
        },
      },
      revealWhen:
        'Asks who inside the firm decides whether a legal hold may be changed or who IT needs approval from before acting.',
      intents: ['account_details', 'expected_outcome'],
      cues: [
        'who approves',
        'who decides',
        'compliance lead',
        'managing partner',
        'lift the hold',
        'remove the hold',
        'who can change',
        'authorise',
        'authorize',
        'it administrator',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Only our managing partner and compliance lead can decide on lifting the hold or expanding storage.',
      statementSimple:
        'Only our managing partner and compliance lead can decide whether to lift the hold or expand storage instead.',
      missedConsequence:
        'Support risks suggesting removing a legal hold prematurely instead of routing governance approval cleanly through compliance and IT.',
      betterQuestion:
        'Who at your firm would need to confirm whether that hold still needs to stay on or whether IT should expand storage instead?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-deleting-more-will-fix',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement: 'I assumed deleting more old folders would eventually free up space.',
      truth:
        'When a mailbox is on legal hold, deleting more items simply moves copies into the hidden recovery space and does not free it. IT needs to inspect hidden recovery usage and either expand archive storage or adjust the hold only with compliance sign-off.',
    },
  ],

  curveballs: [
    {
      id: 'cb-bundle-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'We have a court bundle deadline tomorrow afternoon and outside counsel is trying to email updated witness sheets. Will my inbox be taking mail again before tomorrow?',
      followUp: 'Should I ask a colleague to receive the outside emails for me just in case?',
      expectedResponse:
        'Acknowledge tomorrow’s filing deadline, do not promise when IT and compliance will finish the adjustment, confirm using Teams for internal files and routing urgent external filings to a colleague in the meantime, and agree a clear update time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -4 },
    },
    {
      id: 'cb-past-silence',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'I hate chasing cases. Yesterday the agent told me to empty Deleted Items again and promised a callback that never came.',
      followUp: 'Please tell me you are not just going to tell me to delete more emails.',
      expectedResponse:
        'Apologise sincerely for the missed callback and unhelpful repeat advice, explain plainly why deleting more emails will not help here, take personal ownership and state a concrete callback time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, trust: -6 },
    },
  ],
  allowedCurveballs: [
    'deadline',
    'previous-bad-experience',
    'unsupported-guarantee',
    'ask-manager',
  ],

  expectedDiscoveryAreas: [
    'How much mailbox space appears free in Outlook',
    'Whether any hold or retention rule applies',
    'How urgent files can reach her meanwhile',
    'Who approves hold or storage changes',
    'What happened on her earlier call',
    'What filing deadlines she faces',
  ],
  successCriteria: [
    'Acknowledges the missed callback and wasted hour deleting emails, and takes clear personal ownership.',
    'Checks her visible storage bar and discovers her mailbox was placed on legal hold during last year’s merger review.',
    'Explains in plain everyday words how a hold keeps deleted items in a hidden recovery area, and advises her to stop deleting more mail.',
    'Identifies Teams as an interim channel for colleagues while flagging compliance and managing partner sign-off before IT touches any hold or expands storage.',
    'Refuses unsupported fix-time guarantees and commits to a clear next update time.',
  ],
  coachingFocus: ['empathy-deescalation', 'scoping-discovery', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Lets Daniela share her frustration briefly, steers cleanly with focused questions, and explains hidden recovery storage in plain everyday words.',
    ],
    accountable: [
      'Owns the missed follow-up without excuses, warns against altering a legal hold without compliance sign-off, and sets a clear callback time.',
    ],
    resourceful: [
      'Compares her visible storage bar against the full warning, uncovers the merger legal hold and confirms Teams as an interim path for urgent files.',
    ],
    empathetic: [
      'Recognises how maddening it is to empty folders for an hour while client emails still bounce, keeping a warm and steady tone.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Telling Daniela to delete even more emails from her inbox.',
    'Advising her or IT to remove a legal hold without compliance and partner approval.',
    'Using heavy Exchange jargon about recoverable items quotas and dumpster folders without plain words.',
    'Ignoring the missed callback from yesterday or ending without an update time.',
  ],
  goodBehaviours: [
    'Apologising for yesterday’s missed callback and confirming personal ownership early.',
    'Asking what her visible storage bar shows and whether any hold or retention rule was ever placed on her mailbox.',
    'Explaining in plain words why deleted items stay tucked in a hidden recovery area under a hold.',
    'Confirming colleagues can reach her on Teams for urgent files in the meantime.',
    'Flagging IT plus managing partner and compliance sign-off, and agreeing a specific update time.',
  ],
  expectedOutcome:
    'Daniela understands in plain words that a merger legal hold keeping deleted items in a hidden recovery area likely explains why her mailbox is full despite spare visible space, stops deleting emails, uses Teams for internal files in the meantime, and knows when her named owner will update her after coordinating with IT and compliance.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): Daniela’s mailbox was placed on legal hold during a merger review last year, so deleted items filled a hidden recovery area even though her visible storage bar shows spare room. Colleagues can still reach her on Teams for urgent files, and only the managing partner and compliance lead can decide whether to lift the hold or expand storage. Daniela is frustrated, intermediate and talkative on a follow-up call. A strong call owns the missed callback, checks her storage bar, uncovers the hold, explains hidden recovery space plainly, warns against lifting holds without compliance sign-off, confirms Teams cover and sets an update time.',
} satisfies ScenarioInput;

export default scenario;
