import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (first contact). Everything here is fictional: people, organisation and case.
// Azure is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Sven
// was tidying up retired test servers this morning and removed the live fleet-routing virtual
// machine by mistake because the server names look nearly alike. A nightly recovery point finished
// cleanly early this morning before the deletion took place, and the virtual network and storage
// staging account are still intact. Sven has held off starting a restore because a neighbouring
// database server sits in the same resource group and he worries a restore might overwrite it.
// Dispatchers can route urgent morning lorries from printed delivery sheets for a couple of hours,
// though afternoon loads need the routing server back.
//
// Sven is anxious and talkative, jumping ahead with worries. A strong call calms him down without
// rushing, scopes what backup points and infrastructure remain before recommending any restore
// action, addresses his fear about the neighbouring server plainly, checks interim dispatch cover,
// promises no recovery time, and agrees clear ownership and an update time.

const scenario = {
  id: 'azure-backup-deleted-vm-restore',
  version: 1,
  title: 'Deleted fleet-routing virtual machine needs Azure Backup restore',
  shortTitle: 'Deleted virtual machine needs restore',
  listSummary:
    'An anxious administrator accidentally deleted an internal fleet-routing virtual machine and needs an Azure Backup restore.',
  summary:
    'Sven Lindberg is a systems administrator at Northwind Logistics reporting a Sev B incident after accidentally deleting an internal fleet-routing virtual machine. He is anxious, talkative and worried about making things worse. Practise calm de-escalation, structured discovery before recovery steps, clear ownership and honest update times.',
  tags: ['azure', 'backup', 'virtual machine', 'sev-b', 'core', 'anxious customer'],
  estimatedMinutes: 12,

  product: { id: 'azure', area: 'Azure Backup' },
  caseReference: 'SIM-510045',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'data-missing',
  impact: 'high',
  startingTemperature: 'anxious',
  proficiency: 'intermediate',
  style: 'talkative',
  callStage: 'first-contact',
  difficulty: 'standard',

  persona: {
    name: 'Sven Lindberg',
    speaker: 'male',
    role: 'Systems Administrator',
    organisation: 'Northwind Logistics',
    background:
      'Sven looks after the day-to-day servers and backups for a regional haulage company. He knows the portal reasonably well, cares deeply about keeping fleet dispatch moving, and gets flustered when he thinks a mistake of his might cause a wider outage.',
    voice:
      'Anxious and talkative. Explains things quickly, circles back to apologise, and jumps ahead to worst-case outcomes before finishing an answer. Settles when someone stays calm, takes charge and asks one clear question at a time.',
  },
  environment: {
    details: [
      'Northwind Logistics runs its internal fleet-routing application on a virtual machine hosted in Azure.',
      'Azure Backup is configured to protect the company production servers on a regular schedule.',
      'Regional depot planners connect to the fleet-routing server to build lorry schedules and loading manifests.',
      'Sven has portal access to the subscription and handles routine server maintenance himself.',
    ],
  },
  affectedUsers: {
    low: { count: 3, summary: 'Three planners at the northern depot preparing local routes.' },
    medium: {
      count: 14,
      summary: 'Fourteen route planners across two regional haulage depots.',
    },
    high: {
      count: 38,
      summary:
        'Thirty-eight depot planners and fleet coordinators across the whole logistics network.',
    },
  },
  customerObjective:
    'Restore the deleted fleet-routing virtual machine safely from Azure Backup without harming any other server, and keep dispatch leadership informed.',
  customerExpectation:
    'A calm engineer who takes charge, explains in plain words what is safe to check next, helps him keep dispatch moving in the meantime, and tells him when he will hear back.',
  desiredOutcome:
    'Sven calms down, understands in plain words what recovery checks come first, has an owner on the case, knows how to support dispatch in the meantime, and has a clear time for the next update.',
  previousTroubleshooting: [
    'Sven refreshed the portal resource list twice to confirm the virtual machine was no longer there.',
    'Sven opened the backup vault overview to check that the vault itself still appeared.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'Sven accidentally deleted an internal fleet-routing virtual machine and needs it restored from Azure Backup.',
    impact: {
      low: 'One small depot cannot update routes yet, with limited immediate pressure.',
      medium: 'Two regional depots cannot run live route plans and loading schedules are slowing.',
      high: 'Fleet routing is down across all depots and afternoon lorry dispatches are at risk.',
    },
    objective:
      'Calm the customer, scope backup status and safety concerns, and agree clear recovery next steps.',
    knownContext:
      'Sven Lindberg is a systems administrator at Northwind Logistics. He is anxious and worried about causing further damage during recovery.',
    environment:
      'Northwind Logistics runs internal fleet-routing on an Azure virtual machine protected by Azure Backup. You cannot see his portal.',
  },
  brief: {
    situation:
      'A systems administrator at a haulage company accidentally deleted an internal fleet-routing virtual machine and wants to restore it from Azure Backup. He is anxious, talkative and afraid of making matters worse.',
    goal: 'Reassure him without rushing, gather the key backup and environment facts one question at a time, check interim dispatch cover, take ownership and agree a specific update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see his Azure portal or backup vault in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'I accidentally deleted our fleet-routing virtual machine a short while ago, and I need to restore it from Azure Backup before dispatch grinds to a halt.',
  impactVariants: {
    low: {
      summary:
        "It's mostly affecting one smaller depot right now, so we have a little breathing room, though I still want to fix my mistake properly.",
      detail:
        'Only three planners at our northern depot use it at this hour. Nothing is stranded yet, but I do not want to touch the wrong button and make it worse.',
      deadline: 'They would like it back sometime before the end of the shift.',
    },
    medium: {
      summary:
        'Two of our regional depots cannot build their route plans, and the coordinators are already ringing my desk.',
      detail:
        'Fourteen planners across two depots depend on that machine to assign drivers and trailers. If it stays down much longer, midday loading will slip.',
      deadline: 'We really need progress before the midday loading window closes.',
    },
    high: {
      summary:
        'Fleet routing is out across every depot, and our operations manager is asking how long the lorries will be held up.',
      detail:
        'Nearly forty planners and coordinators across all depots rely on that virtual machine to schedule deliveries. Every hour it is missing puts the afternoon dispatch wave at risk.',
      deadline:
        'Our afternoon lorry wave locks in within a few hours, so we need a safe plan fast.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        "I'm calling back about the deleted fleet-routing virtual machine I logged earlier. I'm still waiting on clear steps to start the restore safely.",
      brief:
        'Sven called earlier after deleting a fleet-routing virtual machine. He is waiting for guidance before starting the restore.',
    },
    escalated: {
      opening:
        "This is my second call about our deleted fleet-routing virtual machine, and we still haven't started restoring it. Dispatch is starting to back up.",
      brief:
        'Sven has called before about restoring the deleted virtual machine. No clear owner or recovery plan has been agreed yet.',
    },
    closure: {
      opening:
        "I'm calling to confirm the restored fleet-routing virtual machine is running smoothly for the depots, and to review what we should tighten up before closing.",
      brief:
        'Sven expects to confirm the restored virtual machine is healthy and review follow-up steps before the case is closed.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Sven reported accidentally deleting the internal fleet-routing virtual machine and asked for help restoring it from Azure Backup.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-vm-deleted',
      text: "The fleet-routing virtual machine is completely gone from the portal list. I refreshed twice hoping I'd misread it, and it's definitely deleted.",
      intents: ['problem_description'],
      elaboration:
        "My stomach just dropped when I saw it vanish. I've never deleted a live server before.",
      simple:
        'The fleet-routing virtual machine is gone from the portal list. I refreshed twice and confirmed it is deleted.',
    },
    {
      id: 'kf-backup-vault-exists',
      text: 'The machine was registered in our Azure Backup vault, and the vault itself is still there in the portal.',
      intents: ['environment', 'already_tried'],
      cues: ['vault', 'backup', 'protected', 'registered', 'still there', 'checked'],
      simple: 'The machine was in our Azure Backup vault. The vault is still there in the portal.',
    },
    {
      id: 'kf-portal-access',
      text: 'I have full access to the subscription and backup vault right in front of me, so I can check settings whenever you tell me what is safe.',
      intents: ['account_details', 'environment'],
      simple: 'I have access to the subscription and backup vault in front of me.',
    },
    {
      id: 'kf-outcome',
      text: 'I want the fleet-routing server brought back safely without breaking anything else, and I need a clear timeline I can share with dispatch.',
      intents: ['expected_outcome'],
      simple:
        'I want the fleet-routing server restored safely without breaking anything else. I need a clear plan for dispatch.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-deletion-time',
      intents: ['timing_onset'],
      text: "It happened about an hour ago, maybe slightly less. I was in such a panic I didn't look at the clock straight away.",
      confirmedText: 'Looking at the activity list, I clicked delete just after nine this morning.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-soft-delete-status',
      intents: ['environment', 'already_tried'],
      cues: ['soft delete', 'retention', 'vault settings', 'protection', 'policy', 'still listed'],
      checking: 'Let me click into the backup items view and look.',
      text: 'Yes, the deleted virtual machine is still listed under backup items in the vault with its saved copies intact.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-exact-disk-layout',
      intents: ['environment'],
      cues: [
        'disk size',
        'how many disks',
        'encryption',
        'managed disk',
        'os disk',
        'storage type',
      ],
      text: "I'm not completely sure how many extra data disks were attached or how encryption was set up. Our infrastructure architect built the template.",
      whoKnows: 'our infrastructure architect',
    },
    {
      id: 'uf-restore-duration',
      intents: ['urgency_deadline', 'environment'],
      cues: [
        'how long does a restore',
        'restore time',
        'how big',
        'total size',
        'terabyte',
        'gigabyte',
      ],
      text: "I've never restored a full production server before, so I honestly don't know how large the backup image is or how long it usually takes.",
      whoKnows: 'our infrastructure architect',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-office-move',
      text: "We're also reorganising the IT office desks next Friday, so my head has been all over the place all week.",
    },
    {
      id: 'if-coffee-spill',
      text: 'I knocked my mug over right before I started tidying up this morning, which did not help my concentration.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-nightly-recovery-point',
      importance: 'critical',
      minDifficulty: 'starter',
      label: 'Clean nightly recovery point from 03:00',
      statement:
        'A nightly recovery point completed cleanly early this morning, well before I deleted the server, so almost none of our routing schedules should be missing.',
      partialStatement:
        'Our backups usually run overnight, so there should be a fairly fresh copy in the vault.',
      revealWhen:
        'Asks when the last successful backup or recovery point completed, or what restore points are available in the vault.',
      intents: ['environment', 'timing_onset'],
      partialIntents: ['problem_description'],
      cues: [
        'recovery point',
        'restore point',
        'last backup',
        'latest backup',
        'nightly',
        'snapshot',
        'backup completed',
        'when was the last',
        'backup status',
        'recent backup',
      ],
      hint: 'At least our overnight protection job finished cleanly before all of this happened.',
      statementTerse:
        'A clean nightly recovery point finished early this morning before the deletion.',
      statementSimple:
        'A nightly recovery point finished cleanly early this morning before I deleted the server. Almost no schedule data should be missing.',
      missedConsequence:
        'Without checking the latest recovery point, the engineer cannot reassure Sven about data currency or confirm a clean restore target.',
      betterQuestion:
        'When did the last clean backup recovery point complete in your vault before the deletion?',
    },
    {
      id: 'hf-network-storage-intact',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Virtual network and staging storage are intact',
      statement:
        'The virtual network and the storage staging account that the server relied on are both still intact and untouched in the subscription.',
      revealWhen:
        'Asks whether anything else was removed alongside the virtual machine, or whether the virtual network and staging storage remain intact.',
      intents: ['affected_scope', 'environment'],
      cues: [
        'anything else deleted',
        'what else',
        'virtual network',
        'network',
        'staging',
        'storage account',
        'intact',
        'untouched',
        'still there',
        'other resources',
      ],
      statementTerse: 'The virtual network and storage staging account are both still intact.',
      statementSimple:
        'The virtual network and the storage staging account are both still there and untouched.',
      missedConsequence:
        'The engineer misses that the surrounding network and staging pieces are ready, causing unnecessary delay before planning the restore.',
      betterQuestion:
        'Was anything else deleted alongside the virtual machine, or are the virtual network and staging storage still intact?',
    },
    {
      id: 'hf-database-server-worry',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Anxious restoring will overwrite neighbouring database',
      statement:
        "The real reason I froze and called you is that a neighbouring database server lives in the same resource group, and I'm terrified restoring will overwrite it.",
      revealWhen:
        'Asks why he held off starting the restore, what else shares that resource group, or what specific risk he is worried about.',
      intents: ['already_tried', 'business_impact', 'environment'],
      cues: [
        'held off',
        'holding off',
        'why have you not',
        "why haven't you",
        'worried about',
        'afraid',
        'overwrite',
        'same resource group',
        'other server',
        'neighbouring',
        'neighboring',
        'database',
      ],
      hint: "There's another server sitting right next to it that I really cannot afford to touch.",
      statementTerse:
        'A neighbouring database server sits in the same resource group. I am worried restoring will overwrite it.',
      statementSimple:
        'A neighbouring database server is in the same resource group. I stopped because I am worried a restore might overwrite it.',
      missedConsequence:
        'Sven stays anxious and hesitant because his core fear about the neighbouring database server is never surfaced or addressed plainly.',
      betterQuestion:
        'What else sits in the same resource group, and what is your biggest concern about starting the restore?',
    },
    {
      id: 'hf-test-cleanup-mistake',
      importance: 'important',
      minDifficulty: 'standard',
      label: 'Removed during retired test server cleanup',
      statement:
        'I was clearing out retired test servers this morning, and the live fleet-routing server had a nearly identical name, so I picked the wrong row.',
      revealWhen:
        'Asks how the deletion happened or what work he was doing in the portal just before it went missing.',
      intents: ['recent_changes', 'timing_onset'],
      cues: [
        'how did it happen',
        'what were you doing',
        'what happened',
        'clean up',
        'cleanup',
        'cleaning up',
        'test server',
        'recent change',
        'before it went',
        'how was it deleted',
      ],
      statementTerse:
        'I was clearing retired test servers with look-alike names and removed the live one.',
      statementSimple:
        'I was removing old test servers this morning. The live server had a very similar name, and I deleted it by mistake.',
      missedConsequence:
        'The engineer misses how the error happened, losing useful context on whether any automated script or wider change was involved.',
      betterQuestion: 'What work were you doing in the portal just before the server was deleted?',
    },
    {
      id: 'hf-dispatch-manual-sheets',
      importance: 'helpful',
      minDifficulty: 'challenge',
      label: 'Dispatchers can use printed delivery sheets briefly',
      statement:
        'Our dispatchers can route urgent morning lorries from printed delivery sheets for a couple of hours, though afternoon loads will stall without the server.',
      byImpact: {
        low: {
          statement:
            'The three northern planners can route this morning from printed delivery sheets without missing any slots, so we have time to be careful.',
          statementTerse: 'The northern planners can use printed sheets this morning.',
          statementSimple:
            'The three planners can use printed delivery sheets this morning. We have time to be careful.',
        },
        medium: {
          statement:
            'The two depots can keep urgent morning lorries moving from printed delivery sheets for a couple of hours, though midday loads will tighten up.',
          statementTerse: 'The two depots can use printed sheets briefly before midday loads.',
          statementSimple:
            'The two depots can use printed delivery sheets for a couple of hours. Midday loads will be harder without the server.',
        },
      },
      revealWhen:
        'Asks how dispatch is coping right now or whether there is a temporary manual way to keep lorries moving.',
      intents: ['workaround', 'business_impact'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'meanwhile',
        'manual',
        'paper',
        'keep moving',
        'coping',
        'dispatch doing',
        'lorries',
      ],
      statementTerse:
        'Dispatchers can use printed delivery sheets for a couple of hours before afternoon loads.',
      statementSimple:
        'Dispatchers can route urgent morning lorries using printed delivery sheets for a couple of hours. Afternoon loads need the server back.',
      missedConsequence:
        'Without knowing about the printed sheets, the call feels rushed and nobody uses the brief window to verify the restore plan calmly.',
      betterQuestion:
        'Do your dispatchers have a manual way to keep urgent lorries moving while we work on the restore?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-overwrite-whole-group',
      statement:
        'I assumed bringing a server back from backup automatically wipes or overwrites nearby servers.',
      truth:
        'Nothing suggests restoring to a clean new virtual machine or separate target overwrites an unrelated server. Checking restore target options calmly before clicking avoids risk to the neighbouring database.',
    },
  ],

  curveballs: [
    {
      id: 'cb-guarantee-noon',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'My operations manager just messaged asking if fleet routing will definitely be back before noon. Can I tell him yes?',
      followUp: 'He wants a straight answer right now. Can I promise him noon?',
      expectedResponse:
        'Do not promise a recovery time. Explain what affects restore duration, state what you will check first, and agree a clear update time he can relay to his manager.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -4 },
    },
    {
      id: 'cb-bad-previous-call',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Sorry if I sound on edge. The last time I logged an urgent backup ticket, I got passed between two teams and had to explain everything twice.',
      followUp: 'I just need to know you are staying with me on this one.',
      expectedResponse:
        'Acknowledge the past frustration without defending anyone, confirm clearly that you own the case, and lay out your next concrete action and update time.',
      minDifficulty: 'standard',
      effects: { temperature: 4, trust: -6 },
    },
    {
      id: 'cb-afternoon-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9, whenImpactUnacknowledged: true },
      statement:
        'If the afternoon loading sheets are not ready in time, drivers will be sitting idle in the yard. What are we actually doing in the next twenty minutes?',
      followUp: 'I need concrete steps I can tell dispatch right now.',
      expectedResponse:
        'Acknowledge the pressure on drivers and dispatch, confirm the immediate verification step you will do together, and commit to a specific check-in time.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, patience: -6 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'previous-bad-experience',
    'deadline',
    'ask-manager',
  ],

  expectedDiscoveryAreas: [
    'When the deletion happened and what work was under way',
    'What backup recovery points remain available',
    'Whether surrounding network and storage resources are intact',
    'What is holding him back from starting a restore',
    'How dispatch can operate in the meantime',
  ],
  successCriteria: [
    'Calms Sven without judging or blaming him for the accidental deletion, and takes clear ownership early.',
    'Checks what recovery point is available and whether surrounding network and storage resources remain intact.',
    'Uncovers his worry about overwriting the neighbouring database server and addresses recovery safety in plain words.',
    'Checks how dispatch is coping in the meantime so recovery steps are planned carefully rather than rushed.',
    'Refuses to promise an exact restoration time while giving a specific next action and update time.',
    'Summarises the agreed plan clearly before closing the call.',
  ],
  coachingFocus: ['empathy-deescalation', 'scoping-discovery', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Uses calm, plain sentences and asks one question at a time so an anxious, talkative caller does not spiral.',
      'Summarises what is confirmed intact and what will be checked next before anyone touches restore settings.',
    ],
    accountable: [
      'Takes ownership of guiding the recovery without blaming him for the mistake, and promises no fixed restore time.',
      'Commits to a specific next update time Sven can pass on to his operations manager.',
    ],
    resourceful: [
      'Checks backup recovery points, remaining network and staging storage, and what sits in the same resource group.',
      'Checks whether dispatch has temporary manual cover while the restore is verified.',
    ],
    empathetic: [
      'Normalises his anxiety after an accidental deletion and explicitly acknowledges his concern about protecting other live servers.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Criticising him for deleting a production server or asking why he did not double-check the name.',
    'Telling him to click restore immediately before checking recovery points, network resources or neighbouring servers.',
    'Dismissing his worry about the neighbouring database server without explaining how restore targets are kept separate.',
    'Promising that fleet routing will definitely be back by noon with no basis.',
    'Letting him ramble through worst-case worries without gently steering back to structured checks.',
  ],
  goodBehaviours: [
    'Reassuring him calmly that mistakes happen and taking ownership of guiding the next steps.',
    'Checking the latest clean recovery point and confirming the virtual network and staging storage are untouched.',
    'Asking what else shares the resource group so his fear about the neighbouring database server surfaces early.',
    'Checking interim dispatch cover and agreeing an honest update time for his operations manager.',
    'Summarising the verified facts and exact next steps before ending the call.',
  ],
  expectedOutcome:
    'Sven feels calmer and supported, knows one engineer owns the case, understands in plain words that his morning recovery point and surrounding network and storage are intact, knows how to protect the neighbouring database server during restore planning, and has an agreed update time for dispatch.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Sven accidentally deleted the fleet-routing virtual machine while clearing retired test servers with look-alike names. A clean nightly recovery point completed early this morning, and the virtual network and storage staging account remain intact. He held off restoring because a neighbouring database server shares the same resource group and he fears overwriting it. Dispatchers can use printed delivery sheets briefly. A strong call calms him without blame, scopes recovery points, intact resources and his database concern, checks manual dispatch cover, refuses to promise a restore time, and agrees clear ownership and an update time.',
} satisfies ScenarioInput;

export default scenario;
