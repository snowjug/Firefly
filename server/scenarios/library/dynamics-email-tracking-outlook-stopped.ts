import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (follow-up). Everything here is fictional: people, organisation and case.
// Dynamics 365 and Outlook are real products, so the scenario describes only what the customer sees
// and was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// mailbox sync approvals for a batch of sales mailboxes lapsed after a tenant security tidy-up on
// Tuesday evening. A few sales managers whose mailboxes were re-tested yesterday started seeing
// tracked messages appear again straight away, and sales reps can still type call notes manually
// inside Dynamics 365 without errors. Rohan can test single mailboxes himself, but only a tenant
// security administrator can bulk-approve that batch of sales accounts. Regional directors review
// opportunity timelines every Friday morning.
//
// Rohan is frustrated and talkative on a follow-up call. A strong call acknowledges his earlier
// ticket, steers his long explanations gently into crisp scoping questions, uncovers the Tuesday
// security tidy-up and the managers who recovered after re-testing, checks manual note logging,
// avoids promising instant sync recovery, and agrees clear ownership and an update time.

const scenario = {
  id: 'dynamics-email-tracking-outlook-stopped',
  version: 1,
  title: 'Tracked Outlook emails stopped appearing on Dynamics 365 timelines',
  shortTitle: 'Tracked emails stopped appearing',
  listSummary:
    'A CRM specialist calls back because Outlook emails tracked by sales stopped appearing in Dynamics 365.',
  summary:
    'Rohan Kulkarni is a CRM operations specialist at Proseware Wholesale following up on a Sev B issue. Customer replies tracked in Outlook stopped appearing on Dynamics 365 opportunity timelines for the sales team. He is frustrated and talkative. Practise follow-up continuity, gentle steering, targeted change discovery and clear ownership.',
  tags: ['dynamics 365', 'outlook', 'email tracking', 'follow-up', 'sev-b', 'core'],
  estimatedMinutes: 12,

  product: { id: 'dynamics-365', area: 'App for Outlook' },
  caseReference: 'SIM-510050',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'dynamics-365',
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
    name: 'Rohan Kulkarni',
    speaker: 'male',
    role: 'CRM Operations Specialist',
    organisation: 'Proseware Wholesale',
    background:
      'Rohan supports the sales team inside Dynamics 365 and handles everyday CRM queries for a wholesale distributor. He knows CRM workflows well, talks enthusiastically and at length when frustrated, and feels stuck between impatient sales reps and central IT.',
    voice:
      'Frustrated and talkative. Shares extra detail about sales complaints and drifts into side stories before finishing a direct answer. Calms down when someone reads his earlier notes, listens briefly without cutting him off harshly, and asks one clear focused question at a time.',
  },
  environment: {
    details: [
      'Proseware Wholesale sales reps use the Dynamics 365 App for Outlook to track customer replies onto opportunity timelines.',
      'Rohan administers day-to-day CRM views and reports, while a separate central IT team governs tenant security.',
      'Sales reps spend most of their day inside Outlook desktop and web responding to wholesale quote requests.',
      'Regional directors check opportunity timelines regularly to verify active customer conversations.',
    ],
  },
  affectedUsers: {
    low: { count: 2, summary: 'Two junior account reps working on smaller wholesale quotes.' },
    medium: {
      count: 26,
      summary: 'Twenty-six field and inside sales reps tracking customer quotes.',
    },
    high: {
      count: 64,
      summary: 'Sixty-four sales reps and account leads across all wholesale regions.',
    },
  },
  customerObjective:
    'Get Outlook email tracking syncing onto Dynamics 365 opportunity timelines again for his sales team, and know clearly who needs to take action.',
  customerExpectation:
    'An owner who reads yesterday notes, explains in plain words what is blocking sync, confirms what reps can do in the meantime, and tells him when he will hear back.',
  desiredOutcome:
    'Rohan has a named owner, understands in plain words what mailbox check and approval steps are needed, knows how sales reps can log updates in the meantime, and agrees a specific time for the next update.',
  previousTroubleshooting: [
    'Rohan asked several sales reps to restart Outlook and sign back into the add-in, with no change.',
    'Rohan verified that the affected sales reps still hold valid Dynamics 365 user licences.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'Customer replies tracked in Outlook stopped appearing on Dynamics 365 opportunity timelines for the sales team.',
    impact: {
      low: 'Two reps cannot see tracked replies on timelines, with minimal deal risk.',
      medium: 'Sales opportunity timelines are missing recent customer replies across the team.',
      high: 'Wholesale sales pipelines appear blank ahead of weekly leadership reviews.',
    },
    objective:
      'Acknowledge prior contact, steer a talkative caller clearly, scope changes and agree next steps.',
    knownContext:
      'Rohan Kulkarni is a CRM operations specialist at Proseware Wholesale. He is frustrated, chatty and caught between sales and central IT.',
    previousContact:
      'Rohan raised this case yesterday after sales reps noticed tracked replies were missing. No fix has been confirmed yet.',
    environment:
      'Sales reps track Outlook replies onto Dynamics 365 opportunity timelines. You cannot see his CRM or mail settings.',
  },
  brief: {
    situation:
      'A CRM operations specialist is following up because customer replies tracked in Outlook stopped appearing on Dynamics 365 opportunity timelines for his sales team. He is frustrated and talkative.',
    goal: 'Acknowledge yesterday contact, guide his long answers into crisp facts about timing, scope and recent changes, check interim logging options, take ownership and set a clear update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his Dynamics 365 or Exchange settings in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Customer replies that our sales reps track in Outlook have stopped showing up on Dynamics 365 opportunity timelines.',
  impactVariants: {
    low: {
      summary:
        'Only two reps are chasing me about it right now, though I want it sorted before it spreads across the floor.',
      detail:
        'Two junior account reps cannot see their tracked customer replies on opportunity records. It is small right now, but I do not want sales losing trust in CRM.',
      deadline: 'I would like to give them a clear answer before the end of the week.',
    },
    medium: {
      summary:
        'Most of the sales team cannot see tracked customer replies on their opportunities, and reps are flooding my inbox.',
      detail:
        'Twenty-six sales reps are clicking track in Outlook, seeing no obvious crash, and then noticing nothing arrives on the opportunity timeline. Managers are already asking why deals look quiet.',
      deadline: 'We need clear progress before the Friday morning pipeline review.',
    },
    high: {
      summary:
        'Nearly our entire wholesale sales organisation is missing tracked customer replies right before leadership reviews.',
      detail:
        'Over sixty sales reps and account leads look as though they have gone silent on active wholesale bids because customer replies are not landing on timelines.',
      deadline:
        'Regional directors review every active opportunity Friday morning, and I cannot let timelines look empty.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        "I'm calling back about the email tracking ticket I opened yesterday. Sales reps are still missing tracked Outlook replies on their Dynamics 365 timelines, and I haven't had a proper next step.",
      brief:
        'Rohan logged a case yesterday about tracked Outlook emails not appearing on Dynamics 365 timelines. He is calling back for concrete progress.',
    },
    escalated: {
      opening:
        'This is my second call about Outlook email tracking failing in Dynamics 365, and sales managers are starting to lose patience because nobody has taken ownership.',
      brief:
        'Rohan has followed up before with no resolution or named owner. Sales teams remain frustrated by missing timeline emails.',
    },
    closure: {
      opening:
        'I am calling to confirm that tracked Outlook emails are appearing cleanly on sales timelines again before we close this case.',
      brief:
        'Rohan expects to verify email tracking is healthy for the sales team and review preventive notes before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Rohan reported that customer replies tracked in Outlook stopped appearing on Dynamics 365 opportunity timelines for the sales team. Basic Outlook restarts were tried with no change.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-missing-from-timeline',
      text: 'Sales reps click track on customer emails inside Outlook, and the Outlook side panel looks normal, yet those emails never show up on the Dynamics 365 opportunity timeline.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'Because there is no pop-up error in Outlook, reps only find out later when a manager asks why an opportunity looks blank.',
      simple:
        'Sales reps click track in Outlook and see no pop-up error, yet the emails never appear on the Dynamics 365 timeline.',
    },
    {
      id: 'kf-restarted-outlook',
      text: 'I already had several reps restart Outlook, sign out and back into the add-in, and I double-checked all their CRM licences.',
      intents: ['already_tried'],
      simple:
        'Several reps restarted Outlook and signed back into the add-in. I checked their licences too.',
    },
    {
      id: 'kf-followed-up-yesterday',
      text: 'I raised this yesterday and was told someone would investigate, yet nothing came back before this morning.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I raised this yesterday and waited for an update, yet nothing came back.',
    },
    {
      id: 'kf-outcome',
      text: 'I want tracked replies appearing on timelines again, clear steps I can take to central IT if needed, and a firm update time.',
      intents: ['expected_outcome'],
      simple:
        'I want tracked replies appearing again, clear steps for central IT, and a firm update time.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-stopped-midweek',
      intents: ['timing_onset'],
      text: 'Reps started noticing gaps around Wednesday morning, so it must have stopped sometime the evening before.',
      confirmedText:
        'Checking the last tracked emails on affected accounts, the very last ones came through on Tuesday afternoon.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-mailbox-alert-banner',
      intents: ['error_message', 'environment'],
      cues: [
        'mailbox record',
        'alerts',
        'dynamics mailbox',
        'sync status',
        'mailbox screen',
        'check a mailbox',
        'warning',
      ],
      checking: 'Hold on, let me open one of the affected sales mailbox records in Dynamics 365.',
      text: 'Oh — right there on the mailbox status screen it shows incoming and outgoing synchronisation sitting inactive with an approval warning.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exchange-rules',
      intents: ['environment'],
      cues: ['transport rule', 'mail flow', 'connector', 'exchange online', 'conditional access'],
      text: "I don't have access to Exchange mail flow or tenant-wide security rules, so I couldn't tell you what central IT changed over there.",
      whoKnows: 'our tenant security administrator',
    },
    {
      id: 'uf-exact-tidyup-script',
      intents: ['recent_changes'],
      cues: ['exact script', 'audit log', 'which policy', 'change ticket'],
      text: "I never saw the exact change ticket from central IT, so I don't know every setting they touched.",
      whoKnows: 'our tenant security administrator',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-crm-training-day',
      text: 'We only just finished running a huge CRM adoption workshop last month, so everyone is teasing me about it now.',
    },
    {
      id: 'if-office-aircon',
      text: 'The air conditioning on the sales floor broke yesterday too, so everyone is already cranky.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-mailbox-approvals-lapsed',
      importance: 'critical',
      minDifficulty: 'starter',
      label: 'Mailbox approvals lapsed after Tuesday security tidy-up',
      statement:
        'Our central IT team ran a tenant security tidy-up on Tuesday evening, and right after that the mailbox sync approvals for that batch of sales mailboxes lapsed.',
      partialStatement:
        'Central IT ran a security tidy-up across the tenant on Tuesday evening, though nobody mentioned the CRM to me.',
      revealWhen:
        'Asks whether any tenant, mail, security or admin changes happened around Tuesday when syncing stopped.',
      intents: ['recent_changes', 'timing_onset'],
      partialIntents: ['recent_changes'],
      cues: [
        'change',
        'security',
        'tidy-up',
        'tuesday',
        'mailbox',
        'approval',
        'approvals',
        'lapsed',
        'sync',
        'admin change',
        'tenant',
        'central it',
      ],
      hint: 'Central IT did mention doing some tenant housekeeping earlier this week.',
      statementTerse:
        'Mailbox sync approvals for those sales accounts lapsed after a Tuesday tenant security tidy-up.',
      statementSimple:
        'Central IT did a tenant security tidy-up on Tuesday evening. After that, mailbox sync approvals lapsed for a batch of sales mailboxes.',
      missedConsequence:
        'Without uncovering the Tuesday security tidy-up and lapsed approvals, the engineer troubleshoots individual Outlook add-ins instead of mailbox approval status.',
      betterQuestion:
        'Did central IT make any tenant, mailbox or security changes around Tuesday when syncing stopped?',
    },
    {
      id: 'hf-managers-retested-working',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Several managers resumed syncing after mailbox re-test',
      statement:
        'Actually, three sales managers whose mailboxes were re-tested yesterday started seeing their tracked messages appear again straight away.',
      byImpact: {
        low: {
          statement:
            'Actually, one sales manager whose mailbox was re-tested yesterday started seeing tracked messages appear again straight away.',
          statementTerse:
            'One manager whose mailbox was re-tested yesterday started syncing again.',
          statementSimple:
            'One sales manager had their mailbox re-tested yesterday, and their tracked messages started appearing again straight away.',
        },
      },
      revealWhen:
        'Asks whether everyone is affected or whether any users are still syncing or recently recovered.',
      intents: ['affected_scope', 'reproducibility', 'already_tried'],
      cues: [
        'everyone',
        'anyone working',
        'still syncing',
        'subset',
        'who is affected',
        'managers',
        're-test',
        'retest',
        'tested',
        'started working',
        'some users',
      ],
      hint: 'Strangely, a handful of managers told me theirs quietly started working again yesterday.',
      statementTerse:
        'Three sales managers whose mailboxes were re-tested yesterday started syncing again straight away.',
      statementSimple:
        'A few sales managers had their mailboxes re-tested yesterday. Their tracked messages started appearing again straight away.',
      missedConsequence:
        'The engineer misses live proof that re-approving and testing mailboxes restores sync cleanly.',
      betterQuestion:
        'Is every sales user affected, or has email tracking started working again for anyone?',
    },
    {
      id: 'hf-manual-notes-still-work',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Reps can still log call notes manually inside CRM',
      statement:
        'Sales reps can still open opportunity records directly inside the CRM and type call notes or paste key updates by hand without any error.',
      revealWhen:
        'Asks whether the CRM itself works normally or whether reps have a temporary way to record customer updates on opportunities.',
      intents: ['workaround', 'affected_scope'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'meanwhile',
        'manual',
        'by hand',
        'call notes',
        'inside dynamics',
        'log notes',
        'still work',
        'other features',
      ],
      statementTerse: 'Sales reps can still open the CRM directly and log call notes by hand.',
      statementSimple:
        'Sales reps can still open the CRM directly and type call notes on opportunities by hand without errors.',
      missedConsequence:
        'Nobody agrees an interim way to keep priority deal timelines current ahead of leadership reviews.',
      betterQuestion:
        'Can your sales reps still log call notes manually inside the CRM while we get mailbox sync restored?',
    },
    {
      id: 'hf-global-admin-needed',
      importance: 'important',
      minDifficulty: 'standard',
      label: 'Security admin needed to bulk-approve sales mailboxes',
      statement:
        'I can run test checks on single mailboxes myself, yet only a tenant security administrator can bulk-approve that whole batch of sales mailboxes.',
      revealWhen:
        'Asks what permissions Rohan holds or who on his side can approve mailbox sync for the affected batch.',
      intents: ['account_details'],
      cues: [
        'who can approve',
        'permissions',
        'can you approve',
        'administrator',
        'admin',
        'bulk',
        'global admin',
        'who owns',
        'authority',
      ],
      statementTerse:
        'I can test single mailboxes, but only a tenant security admin can bulk-approve the sales batch.',
      statementSimple:
        'I can test single mailboxes myself. Only a tenant security administrator can bulk-approve that batch of sales accounts.',
      missedConsequence:
        'The engineer instructs Rohan to approve all mailboxes himself, creating another delay when he lacks the permission.',
      betterQuestion:
        'Do you have the permissions to approve those mailboxes yourself, or does a tenant administrator need to step in?',
    },
    {
      id: 'hf-weekly-pipeline-review',
      importance: 'helpful',
      minDifficulty: 'challenge',
      label: 'Directors audit opportunity timelines Friday morning',
      statement:
        'Regional directors audit opportunity timelines every Friday morning and flag accounts that look untouched, so sales leads are anxious to look current.',
      byImpact: {
        low: {
          statement:
            'The team leader checks those two junior reps on Friday morning, so they would love a quick fix before then.',
          statementTerse: 'Their team leader checks timelines on Friday morning.',
          statementSimple:
            'Their team leader reviews those timelines on Friday morning, so they want them current before then.',
        },
      },
      revealWhen: 'Asks what deadline or business review is driving urgency for the sales team.',
      intents: ['urgency_deadline', 'business_impact'],
      cues: [
        'deadline',
        'friday',
        'pipeline',
        'review',
        'directors',
        'why urgent',
        'by when',
        'time pressure',
      ],
      statementTerse: 'Regional directors audit opportunity timelines every Friday morning.',
      statementSimple:
        'Regional directors review opportunity timelines every Friday morning and flag accounts that look untouched.',
      missedConsequence:
        'The engineer misses aligning the follow-up update and interim manual-note guidance with Friday morning reviews.',
      betterQuestion:
        'Is there an upcoming sales review or deadline driving urgency for those opportunity timelines?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-outlook-addin-broken',
      statement: 'I was convinced a bad Outlook add-in update broke tracking on everyone laptops.',
      truth:
        'Nothing points to a broken Outlook add-in. In this story mailbox sync approvals lapsed after a Tuesday security tidy-up, and managers whose mailboxes were re-tested started syncing again straight away.',
    },
  ],

  curveballs: [
    {
      id: 'cb-guarantee-backfill',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Once those mailboxes are re-approved, can you promise me every email from Tuesday onwards will automatically catch up within an hour?',
      followUp:
        'Sales managers keep asking me — will all the missed emails catch up automatically or not?',
      expectedResponse:
        'Do not promise automatic backfill speed. Explain plainly what needs to be checked once sync resumes, remind him reps can log urgent updates manually in the meantime, and commit to a clear check-in time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -4 },
    },
    {
      id: 'cb-yesterday-runaround',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Honestly, yesterday I spent forty minutes reading out laptop details and nobody even asked about our mailboxes. I feel like we wasted a whole day.',
      followUp: 'Are we actually going to get somewhere concrete on this call?',
      expectedResponse:
        'Acknowledge the wasted time without blaming yesterday engineer, summarise the concrete mailbox facts uncovered today, take personal ownership and state the exact next step and update time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, trust: -5 },
    },
    {
      id: 'cb-friday-review-pressure',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9, whenImpactUnacknowledged: true },
      statement:
        'Regional directors review timelines Friday morning. What exactly do I tell my sales managers right now?',
      followUp: 'Give me two plain sentences I can pass straight to the sales floor.',
      expectedResponse:
        'Acknowledge the Friday review, give two crisp plain sentences explaining the mailbox approval check plus manual note logging for priority deals, and confirm when he will hear back.',
      minDifficulty: 'challenge',
      effects: { temperature: 5, patience: -6 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'previous-bad-experience',
    'deadline',
    'ask-manager',
  ],

  expectedDiscoveryAreas: [
    'When tracked emails last appeared on timelines',
    'Whether any tenant or security changes occurred recently',
    'Whether every user is affected or anyone recovered',
    'Who has permission to approve the batch of mailboxes',
    'How sales reps can record updates in the meantime',
  ],
  successCriteria: [
    'Acknowledges yesterday case notes and guides a frustrated, talkative caller gently with one crisp question at a time.',
    'Checks mailbox sync status rather than repeating Outlook add-in restarts.',
    'Uncovers the Tuesday tenant security tidy-up, lapsed mailbox approvals and managers who recovered after re-testing.',
    'Identifies that a tenant security administrator is needed for bulk approval and confirms manual note logging as an interim option.',
    'Refuses to guarantee automatic backfill timing while taking ownership and agreeing a clear follow-up time.',
    'Summarises the findings and next steps cleanly so Rohan can brief central IT and sales leads.',
  ],
  coachingFocus: ['scoping-discovery', 'ownership-next-steps', 'clarity'],
  careExpectations: {
    communicate: [
      'Lets a talkative caller finish a point without interrupting rudely, then turns it into crisp questions and a short summary for central IT.',
    ],
    accountable: [
      'Acknowledges yesterday delay without making excuses, takes clear ownership and promises no automatic catch-up timing.',
      'Commits to a specific next update time aligned with his follow-up with central IT.',
    ],
    resourceful: [
      'Connects the Tuesday security tidy-up, lapsed mailbox approvals and recovered managers instead of chasing Outlook laptop restarts.',
      'Checks permissions for bulk approval and verifies manual call-note logging in Dynamics 365 as a practical stop-gap.',
    ],
    empathetic: [
      'Recognises the squeeze of sitting between anxious sales managers and central IT after losing a day.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Asking sales reps to restart or reinstall the Outlook add-in again when Rohan already ruled that out.',
    'Cutting Rohan off abruptly when he shares sales-floor context, making him more defensive.',
    'Assuming Rohan has tenant-level admin rights to bulk-approve every mailbox himself.',
    'Promising that all missed emails since Tuesday will automatically backfill within an hour.',
    'Ending with vague advice to "talk to IT" instead of clear wording and a confirmed callback time.',
  ],
  goodBehaviours: [
    'Opening by acknowledging yesterday ticket and taking ownership of driving concrete checks today.',
    'Asking when tracking stopped, whether anything changed in the tenant, and whether anyone is still syncing.',
    'Checking mailbox approval status and confirming who can bulk-approve accounts.',
    'Confirming reps can log urgent call notes manually inside Dynamics 365 in the meantime.',
    'Giving a clear summary Rohan can hand to central IT and agreeing an exact next update time.',
  ],
  expectedOutcome:
    'Rohan has a named engineer owning the case, clear findings pointing to lapsed mailbox sync approvals after Tuesday security tidy-up and the recovered manager mailboxes, exact wording to bring in his tenant security administrator, an interim plan for manual call notes, and a firm update time.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): mailbox sync approvals for a batch of sales mailboxes lapsed after a tenant security tidy-up on Tuesday evening. Three managers whose mailboxes were re-tested yesterday began syncing again straight away, and reps can still log call notes manually inside Dynamics 365. Rohan needs a tenant security admin for bulk approvals, and directors review pipelines Friday morning. A strong call acknowledges prior contact, steers a talkative caller gently, uncovers the Tuesday change and partial recovery, identifies admin permissions and manual note logging, promises no backfill time, and agrees ownership and a callback time.',
} satisfies ScenarioInput;

export default scenario;
