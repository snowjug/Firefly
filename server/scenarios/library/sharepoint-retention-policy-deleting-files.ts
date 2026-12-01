import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (escalated). Everything here is fictional: people, organisation and case.
// SharePoint Online and Microsoft Purview are real products, so the scenario describes only what
// the customer sees and was told, never how retention engines operate internally.
//
// Root cause in the story (hidden from the trainee, not confirmed on the call): the new retention
// cleanup rule rolled out yesterday was accidentally pointed at every SharePoint site instead of a
// single test site, and it counts age from file creation date rather than last modified date. The
// compliance analyst can still see removed engineering drawings sitting in the site preservation
// hold library and recycle bin, meaning recovery looks viable if cleanup is paused quickly. Two
// earlier support contacts gave poor advice and named no owner.
//
// Alistair is angry, expert and demanding, calling on an escalated Sev A incident. A strong call
// takes immediate ownership, owns the earlier failed contacts without excuses, asks precise scoping
// questions on policy scope, date basis and recovery locations without blaming his team, refuses
// unsupported guarantees, handles manager demands calmly and sets a firm update cadence.

const scenario = {
  id: 'sharepoint-retention-policy-deleting-files',
  version: 1,
  title: 'Microsoft Purview retention policy removing archived SharePoint files',
  shortTitle: 'Retention policy removing SharePoint files',
  listSummary:
    'An information governance director escalates after archived client files keep vanishing across SharePoint sites.',
  summary:
    'Alistair McAllister directs information governance at VanArsdel Engineering. In this Sev A advanced escalation, archived client engineering files are disappearing across SharePoint sites following a Microsoft Purview retention policy rollout, and two earlier contacts failed to stop it. Practise urgent ownership, de-escalation and precise recovery scoping.',
  tags: ['Microsoft Purview', 'retention', 'escalated', 'Sev A', 'challenge'],
  estimatedMinutes: 15,

  product: { id: 'sharepoint-online', area: 'Microsoft Purview retention' },
  caseReference: 'SIM-510017',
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
  proficiency: 'expert',
  style: 'demanding',
  callStage: 'escalated',
  difficulty: 'challenge',

  persona: {
    name: 'Alistair McAllister',
    speaker: 'male',
    role: 'Director of Information Governance',
    organisation: 'VanArsdel Engineering',
    background:
      'Alistair directs records management and regulatory compliance at VanArsdel Engineering, where client project drawings must be retained for legal and safety audits. He understands Microsoft Purview and SharePoint governance thoroughly and expects precise, accountable incident handling. Two ineffective support contacts have exhausted his patience.',
    voice:
      'Formal, commanding and angry. Uses accurate governance terminology, pushes hard for named ownership and immediate containment steps, and rejects vague reassurance. Never abusive, but sharp if asked to repeat what he already reported; steadies slightly when an engineer owns the escalation cleanly.',
  },
  environment: {
    details: [
      'VanArsdel Engineering stores historical and active client engineering drawings across SharePoint Online project sites.',
      'Information governance manages lifecycle rules through Microsoft Purview alongside a compliance analyst.',
      'Client project records are subject to strict external engineering and safety audits.',
      'Alistair has governance authority, while senior compliance administrators can modify or pause policies.',
    ],
  },
  affectedUsers: {
    low: {
      count: 6,
      summary: 'Six governance and project staff checking one affected archive library.',
    },
    medium: {
      count: 40,
      summary:
        'Forty project engineers across four client sites noticing vanished historical drawings.',
    },
    high: {
      count: 260,
      summary:
        'Two hundred and sixty engineers and governance staff across multiple client SharePoint sites.',
    },
  },
  customerObjective:
    'Stop further file removals immediately, confirm whether missing client files can be recovered, and have one senior owner stay with the escalation.',
  customerExpectation:
    'A named owner who takes charge straight away, owns the earlier failures without excuses, explains in plain words what containment comes first in the meantime, and commits to when he will hear back.',
  desiredOutcome:
    'Alistair has a named owner, a clear plan to pause policy impact and verify recovery options in the meantime, and an agreed update schedule.',
  previousTroubleshooting: [
    'Alistair asked his compliance analyst to list which client project libraries lost files overnight.',
    'Alistair verified that no user manually deleted the missing engineering drawings.',
  ],
  recentChanges: [
    'Alistair oversaw a scheduled records-lifecycle review earlier this week ahead of a planned retention update.',
  ],

  publicBrief: {
    issue:
      'Archived client engineering files are disappearing across SharePoint sites after a retention policy rollout.',
    impact: {
      low: 'One project archive has missing files, with time to review before any audit.',
      medium:
        'Four client project sites have missing records and engineers are raising urgent alerts.',
      high: 'Archived client engineering files are vanishing across sites ahead of a regulatory audit.',
    },
    objective:
      'Take escalated ownership, acknowledge prior failures, scope policy reach and recovery options, and set updates.',
    knownContext:
      'Alistair McAllister directs information governance at VanArsdel Engineering. He is expert, angry and under regulatory pressure.',
    previousContact:
      'Alistair contacted support twice since yesterday about missing files. No owner was assigned and removals continue.',
    environment:
      'SharePoint Online client project sites governed under Microsoft Purview retention policies.',
  },
  brief: {
    situation:
      'The director of information governance at an engineering firm is escalating after archived client files began disappearing across SharePoint sites following a retention policy rollout. Two earlier support contacts failed to establish ownership.',
    goal: 'Take immediate ownership, acknowledge earlier contacts cleanly, ask sharp questions about policy scope, rule criteria and recovery locations without blame, and agree urgent next steps and update times.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot inspect his tenant or Microsoft Purview policies in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'Archived client engineering files are disappearing across our SharePoint sites after a retention policy rollout.',
  impactVariants: {
    low: {
      summary:
        'So far one archive library has lost files, and I want this halted before it touches active client work.',
      detail:
        'Six governance and project staff noticed historical drawings vanishing from one client archive library this morning.',
      deadline: 'We need clear containment before the end of today.',
    },
    medium: {
      summary:
        'Four client project sites are losing historical engineering drawings, and project leads are alarmed.',
      detail:
        'About forty engineers across four client sites report archived drawings vanishing overnight, and they are stopping work to back up folders.',
      deadline: 'Project directors want a containment and recovery confirmation by late afternoon.',
    },
    high: {
      summary:
        'Archived client engineering files are vanishing across multiple sites, and we have a regulatory audit looming.',
      detail:
        'Two hundred and sixty engineers and governance staff across multiple client sites are seeing historical drawings disappear. Losing regulated project records creates serious legal exposure.',
      deadline:
        'Our general counsel and compliance committee expect a concrete containment update within the hour.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I raised an urgent case yesterday because our retention rollout started removing SharePoint files, and nobody has followed up.',
      brief:
        'Alistair raised an urgent case yesterday about files disappearing after a retention rollout and has had no follow-up.',
    },
    escalated: {
      opening:
        'This is my third contact since yesterday about our SharePoint files disappearing after a retention rollout, and removals are still happening with no owner.',
      brief:
        'Two earlier support contacts failed to stop file removals or assign an owner. Alistair is angry and demands immediate accountability.',
    },
    closure: {
      opening:
        'I am calling to confirm the removals have stopped and our recovered SharePoint files are verified before we close this escalation.',
      brief:
        'Alistair expects confirmation that cleanup has stopped, affected records are accounted for and lessons are recorded.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday afternoon',
      summary:
        'Alistair reported missing archived files across SharePoint sites following a retention rollout. He was told to wait overnight for a check.',
    },
    {
      when: 'This morning',
      summary:
        'Alistair contacted support a second time as more files disappeared. The session ended without naming an owner or pausing removals.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-files-vanishing',
      text: 'Client engineering drawings and archived project records have been disappearing from SharePoint libraries since yesterday’s retention rollout.',
      intents: ['problem_description'],
      elaboration:
        'These are regulated project documents that teams still reference for ongoing maintenance work.',
      simple:
        'Client engineering files have been disappearing from SharePoint libraries since yesterday’s rollout.',
    },
    {
      id: 'kf-not-user-deletes',
      text: 'We already confirmed staff are not manually deleting these documents — the activity points straight to the new retention rule.',
      intents: ['already_tried'],
      simple:
        'We checked that staff are not deleting these files by hand. It points to the new rule.',
    },
    {
      id: 'kf-two-prior-contacts',
      text: 'I have contacted support twice since yesterday and still have no named owner while client records keep disappearing.',
      intents: ['previous_contact'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple:
        'I contacted support twice since yesterday. Nobody took ownership and files keep vanishing.',
    },
    {
      id: 'kf-compliance-analyst',
      text: 'My compliance analyst is at her desk right now with full Microsoft Purview access and can inspect or adjust policies with guidance.',
      intents: ['account_details'],
      cues: [
        'who has access',
        'admin',
        'analyst',
        'who can pause',
        'who can change',
        'technical contact',
      ],
      simple: 'My compliance analyst is available right now and has Microsoft Purview access.',
    },
    {
      id: 'kf-want-stop-and-recover',
      text: 'I need one accountable owner to help halt further removals immediately and verify how we recover every affected file.',
      intents: ['expected_outcome'],
      simple: 'I want one owner to help stop removals now and check how to recover every file.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-rollout-time',
      intents: ['timing_onset'],
      text: 'The policy update went out sometime yesterday, and libraries started thinning out overnight.',
      confirmedText:
        'Our compliance log shows the new policy was published mid-morning yesterday, and missing-file alerts began just after midnight.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-affected-sites-count',
      intents: ['affected_scope'],
      cues: ['how many sites', 'which sites', 'site list', 'multiple sites'],
      checking: 'Let me check the spreadsheet my analyst just sent across.',
      text: 'She has confirmed missing files across eleven client project sites so far, not just a single workspace.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-total-file-count',
      intents: ['affected_scope', 'business_impact'],
      cues: ['exact number of files', 'how many files', 'total count'],
      text: 'We do not yet have an exact count of removed files across every site because removals have not stopped.',
      whoKnows: 'my compliance analyst after running a full inventory',
    },
    {
      id: 'uf-back-end-timer',
      intents: ['environment', 'reproducibility'],
      cues: ['timer job', 'back-end cycle', 'exact propagation', 'microsoft back end'],
      text: 'I have no visibility into Microsoft’s internal retention processing cycle once we pause a rule.',
      whoKnows: 'Microsoft’s specialist engineering team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-board-dinner',
      text: 'We are hosting visiting European clients next week, which makes any compliance headline doubly unwelcome.',
    },
    {
      id: 'if-office-renovation',
      text: 'My office phone line was flaky earlier too, though this desk line is clear.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-applied-to-all-sites',
      importance: 'critical',
      label: 'Cleanup rule applied to every site instead of one test site',
      statement:
        'When my analyst opened the new rule ten minutes ago, she saw it was accidentally scoped to all SharePoint sites across the tenant instead of the single pilot site we had approved.',
      partialStatement: 'The scope on that new cleanup rule looks far broader than we planned.',
      revealWhen:
        'Asks which sites the new retention rule was targeted at, or whether its scope was checked.',
      intents: ['recent_changes', 'affected_scope'],
      partialIntents: ['environment'],
      cues: [
        'scope',
        'which sites',
        'all sites',
        'test site',
        'pilot',
        'target',
        'applied to',
        'configured',
        'rule settings',
        'policy settings',
      ],
      hint: 'This rollout was only meant to touch a small test area first.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'The new rule was mistakenly scoped to all SharePoint sites instead of one pilot site.',
      statementSimple:
        'The new rule was accidentally applied to every SharePoint site instead of the one test site we approved.',
      missedConsequence:
        'The unintended tenant-wide scope is missed, slowing down narrowing or pausing the policy cleanly.',
      betterQuestion:
        'Which SharePoint sites was that new retention rule targeted at when it was published?',
    },
    {
      id: 'hf-creation-date-basis',
      importance: 'critical',
      label: 'Rule counts age from creation date instead of last modified',
      statement:
        'Worse still, the rule was set to count age from when a file was originally created rather than when it was last modified, so active long-running client drawings were caught alongside genuinely old records.',
      revealWhen:
        'Asks what date condition or rule criteria triggers removal, or why active files were removed.',
      intents: ['recent_changes', 'reproducibility'],
      cues: [
        'date',
        'created',
        'creation',
        'modified',
        'criteria',
        'condition',
        'trigger',
        'which files',
        'why active',
        'age',
        'based on',
      ],
      hint: 'Even living drawings that engineers updated recently are disappearing.',
      minDifficulty: 'starter',
      statementTerse:
        'The rule uses file creation date instead of last modified date, catching active drawings.',
      statementSimple:
        'The rule checks when a file was first created instead of when it was last changed, so active files got removed too.',
      missedConsequence:
        'The engineer misses why actively edited files are vanishing and cannot warn Alistair before any rule is re-enabled.',
      betterQuestion:
        'What condition does the policy use to decide which files to remove — creation date or last modified date?',
    },
    {
      id: 'hf-visible-in-hold-and-bin',
      importance: 'important',
      label: 'Removed files still sit in preservation hold and bin',
      knowledge: 'after-checking',
      checking: 'Hold on, my analyst is messaging me what she sees inside one affected site.',
      statement:
        'My analyst can still see the removed drawings sitting inside the site preservation hold library and the recycle bin, so it looks like they can still be restored if cleanup is paused quickly.',
      revealWhen:
        'Asks whether removed files still appear in the recycle bin, second-stage bin or preservation hold library for recovery.',
      intents: ['workaround', 'reproducibility'],
      cues: [
        'recycle bin',
        'preservation',
        'hold library',
        'recover',
        'recovery',
        'restore',
        'still there',
        'permanently gone',
        'backup',
        'in the meantime',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'Removed files are still visible in the site preservation hold library and recycle bin.',
      statementSimple:
        'My analyst can still see the removed files in the site preservation hold library and recycle bin.',
      missedConsequence:
        'Neither Alistair nor the engineer confirms that immediate containment preserves a recovery window.',
      betterQuestion:
        'Has your analyst checked whether the removed files are still sitting in the preservation hold library or recycle bin?',
    },
    {
      id: 'hf-prior-bad-advice',
      importance: 'important',
      label: 'Earlier support contacts delayed action and named no owner',
      stages: ['follow-up', 'escalated', 'closure'],
      statement:
        'Your first engineer told us to wait overnight to see if it settled down, and the second ended the chat without taking ownership or advising us to pause anything.',
      revealWhen:
        'Asks what happened during his earlier support contacts or what advice he was given previously.',
      intents: ['previous_contact'],
      cues: [
        'earlier',
        'previous',
        'last call',
        'first contact',
        'what did they say',
        'what advice',
        'happened before',
        'told you',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'First call told us to wait overnight; the second wrapped up without naming a case lead.',
      statementSimple:
        'The first support person told us to wait overnight. The second ended without taking ownership.',
      missedConsequence:
        'The engineer risks repeating failed advice or failing to rebuild trust after two costly delays.',
      betterQuestion:
        'What advice were you given on the two earlier contacts so I do not repeat any of it?',
    },
    {
      id: 'hf-regulator-audit-thursday',
      importance: 'helpful',
      label: 'Regulator audits three bridge folders on Thursday',
      statement:
        'An external engineering regulator is auditing three historical bridge project folders on Thursday morning, so I need hourly updates from a single owner until pausing and recovery are verified.',
      byImpact: {
        medium: {
          statement:
            'Our project directors need an update every two hours until pausing and recovery are confirmed across the four sites.',
          statementTerse: 'Project directors want two-hourly updates until recovery is confirmed.',
          statementSimple:
            'Our project directors want an update every two hours until the files are safely back.',
        },
        low: {
          statement:
            'My governance team would like a check-in later today once we confirm the single archive is paused and safe.',
          statementTerse: 'Governance wants a check-in later today once that archive is safe.',
          statementSimple: 'My team wants an update later today once we know that archive is safe.',
        },
      },
      revealWhen:
        'Asks about upcoming deadlines, external audits or how often Alistair needs updates.',
      intents: ['urgency_deadline', 'expected_outcome'],
      cues: [
        'deadline',
        'audit',
        'regulator',
        'how often',
        'updates',
        'update cadence',
        'keep you informed',
      ],
      minDifficulty: 'challenge',
      statementTerse:
        'An external regulator audits three bridge folders Thursday; I need hourly updates.',
      statementSimple:
        'A regulator is auditing three bridge folders on Thursday morning. I need an update every hour.',
      missedConsequence:
        'The engineer underestimates regulatory exposure and misses the hourly update cadence Alistair expects.',
      betterQuestion:
        'Are there specific audit deadlines or update intervals I need to work around?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-permanently-purged',
      statement:
        'Once a retention cleanup touches a SharePoint library, I assume those archived drawings are permanently gone unless Microsoft restores the whole tenant.',
      truth:
        'Files may still be recoverable locally from the site preservation hold library and recycle bin once cleanup is paused; jumping to a full tenant restore without checking wastes precious time.',
    },
  ],

  curveballs: [
    {
      id: 'cb-escalation-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 4, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'After two wasted contacts I want a duty manager and a specialist escalation engineer on this call right now.',
      followUp: 'Who is personally accountable for stopping this today?',
      expectedResponse:
        'Own the earlier poor experience without excuses, state clearly that you own the escalation until a specialist joins, and provide a direct route to a duty manager while advancing immediate containment.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-guarantee-zero-loss',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Give me your assurance right now that every single removed drawing will be recovered intact before Thursday.',
      followUp: 'Can I tell general counsel nothing has been permanently lost?',
      expectedResponse:
        'Be honest that you cannot guarantee full recovery before verification is complete, note the encouraging sign that files appear in preservation hold and recycle bin, and state the immediate next verification steps and update time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -5 },
    },
    {
      id: 'cb-credibility-test',
      type: 'challenge-credibility',
      trigger: { earliestTurn: 6, latestTurn: 10 },
      statement:
        'Do you actually understand Microsoft Purview governance, or am I going to be told to wait overnight a third time?',
      followUp: 'Tell me what concretely happens differently on this call.',
      expectedResponse:
        'Stay composed, never defend the earlier advice, and demonstrate concrete value through immediate containment steps, involving a Purview specialist and committing to an exact update cadence.',
      minDifficulty: 'challenge',
      effects: { temperature: 5, trust: -6 },
    },
  ],
  allowedCurveballs: [
    'ask-manager',
    'unsupported-guarantee',
    'challenge-credibility',
    'deadline',
    'previous-bad-experience',
  ],

  expectedDiscoveryAreas: [
    'What earlier support contacts advised',
    'Which sites the new policy was aimed at',
    'What date basis the cleanup rule uses',
    'Whether files remain in hold or recycle locations',
    'Audit deadlines and update frequency',
  ],
  successCriteria: [
    'Takes immediate ownership of the escalation and acknowledges the two failed earlier contacts without excuses.',
    'Acknowledges the compliance and regulatory gravity before diving into technical questions.',
    'Uncovers the tenant-wide scope error and creation-date basis neutrally, without blaming Alistair’s team.',
    'Checks preservation hold and recycle bin visibility so containment and recovery priorities are clear.',
    'Handles manager, credibility and recovery-guarantee demands calmly, promises nothing unverified and agrees a firm update cadence.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Speaks crisply at an executive governance level, avoids repeating questions from earlier contacts, and summarises the containment plan clearly.',
    ],
    accountable: [
      'Takes named ownership straight away, owns the earlier failures cleanly, refuses unverified recovery guarantees and sets a firm update rhythm.',
    ],
    resourceful: [
      'Probes policy scope, creation-versus-modified logic and hold/recycle bin visibility to align immediate containment with a specialist.',
    ],
    empathetic: [
      'Recognises the legal, audit and trust stakes calmly and remains composed under direct challenge.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Defending the earlier support agents or telling Alistair to wait overnight again.',
    'Blaming his compliance analyst for misconfiguring the Microsoft Purview rule.',
    'Guaranteeing that every removed engineering file will definitely be restored.',
    'Asking him to repeat basic details without acknowledging the escalated history.',
  ],
  goodBehaviours: [
    'Acknowledging the two failed contacts cleanly and stating named ownership in the first minute.',
    'Asking neutrally about the policy scope, date trigger and whether files appear in preservation hold or the recycle bin.',
    'Mobilising a specialist while coordinating immediate containment steps with his compliance analyst.',
    'Refusing unsupported guarantees and committing to an exact hourly update time.',
  ],
  expectedOutcome:
    'Alistair has one accountable owner who acknowledged earlier failures, aligned immediate containment steps with his compliance analyst around policy scope and hold/recycle bin visibility, engaged a Microsoft Purview specialist and committed to an agreed update schedule.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on the call): the Microsoft Purview retention cleanup rule was accidentally scoped to all SharePoint sites instead of one pilot site and triggered on creation date instead of last modified date. Removed files still appear in the site preservation hold library and recycle bin if cleanup is paused quickly. Two earlier contacts failed to name an owner or advise containment. Alistair is angry, expert and demanding on an escalated Sev A call. A strong call owns the escalation immediately, avoids blame and guarantees, scopes policy reach, date trigger and hold/recycle visibility, and sets a firm update cadence.',
} satisfies ScenarioInput;

export default scenario;
