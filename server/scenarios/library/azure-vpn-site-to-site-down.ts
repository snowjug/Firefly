import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge scenario (escalated). Everything here is fictional: people, organisation and case.
// Azure is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): during
// early-morning maintenance, a firewall engineer replaced the shared tunnel key on the head-office
// gateway without updating the matching Azure VPN Gateway side. The office internet circuit itself
// still works normally for email and web browsing, and dispatch supervisors have a backup mobile
// hotspot link that lets them check urgent shipping labels slowly. The engineer who made the change
// just finished night shift, while a senior network lead on site has gateway access. Freight yard
// controllers want status updates every thirty minutes.
//
// Astrid is angry, expert and terse on an escalated Sev A outage. A strong call takes immediate
// ownership, acknowledges the failed earlier contact without defensiveness, isolates office internet
// versus tunnel connectivity, asks blamelessly about early-morning maintenance, verifies interim
// dispatch cover, refuses to promise a restoration time, and agrees a disciplined update cadence.

const scenario = {
  id: 'azure-vpn-site-to-site-down',
  version: 1,
  title: 'Site-to-site Azure VPN tunnel down between head office and cloud',
  shortTitle: 'Site-to-site VPN tunnel down',
  listSummary:
    'A network director escalates a downed site-to-site Azure VPN tunnel isolating warehouse stock systems.',
  summary:
    'Astrid Bergstrom directs network infrastructure at Adventure Works Freight and is escalating a Sev A outage. The site-to-site Azure VPN tunnel between head office and cloud dropped, isolating warehouse stock systems from cloud apps. She is angry, expert and terse. Practise immediate ownership, executive de-escalation, blameless change discovery and disciplined update cadences.',
  tags: ['azure', 'vpn gateway', 'outage', 'escalated', 'sev-a', 'advanced'],
  estimatedMinutes: 15,

  product: { id: 'azure', area: 'VPN Gateway' },
  caseReference: 'SIM-510048',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'service-outage',
  impact: 'high',
  startingTemperature: 'angry',
  proficiency: 'expert',
  style: 'terse',
  callStage: 'escalated',
  difficulty: 'challenge',

  persona: {
    name: 'Astrid Bergstrom',
    speaker: 'female',
    role: 'Network Infrastructure Director',
    organisation: 'Adventure Works Freight',
    background:
      'Astrid runs corporate networking and cloud connectivity for a busy freight operator. She has deep hands-on network experience, speaks briskly under pressure, and is furious that an earlier support contact left a critical tunnel outage without an owner.',
    voice:
      'Terse, sharp and executive. Answers in short technical sentences, cuts off filler or generic apologies, and demands a named owner and update schedule. Never abusive, and becomes cooperative once an engineer takes charge and asks focused diagnostic questions.',
  },
  environment: {
    details: [
      'Adventure Works Freight links its head-office and main warehouse network to Azure cloud applications over a site-to-site VPN tunnel.',
      'Warehouse stock scanners and dispatch terminals depend on that tunnel to reach cloud stock databases.',
      'A corporate network team manages the head-office firewall gateway alongside the Azure networking estate.',
      'Freight yard controllers release outgoing lorries only once stock movements clear in the cloud system.',
    ],
  },
  affectedUsers: {
    low: { count: 10, summary: 'Ten stock controllers in one receiving aisle.' },
    medium: {
      count: 75,
      summary: 'Seventy-five warehouse and dispatch staff across the main depot.',
    },
    high: {
      count: 310,
      summary: 'Three hundred and ten warehouse staff, dispatch clerks and freight coordinators.',
    },
  },
  customerObjective:
    'Restore the site-to-site VPN tunnel between head office and Azure immediately, get one named engineer owning the outage, and keep freight yard leadership updated.',
  customerExpectation:
    'A named owner who takes charge straight away, reads the escalation notes, checks what can keep dispatch moving in the meantime, and commits to when she will hear back.',
  desiredOutcome:
    'Astrid has a named owner, understands in plain words what gateway check comes first, has an interim plan for urgent dispatch in the meantime, and agrees a specific update cadence for freight control.',
  previousTroubleshooting: [
    'Astrid verified that the Azure VPN Gateway shows as provisioned in the portal.',
    'Astrid had her team reset the tunnel connection twice from the office side with no success.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'The site-to-site VPN tunnel between head office and Azure dropped, isolating warehouse stock systems from cloud apps.',
    impact: {
      low: 'One receiving aisle cannot sync stock scans, with minor warehouse delay.',
      medium: 'Main depot stock systems are cut off from cloud apps and loading is slowing.',
      high: 'Warehouse stock systems are isolated from cloud apps and outgoing freight lorries are backing up.',
    },
    objective:
      'Take ownership immediately, acknowledge the escalation, scope gateway changes and set a strict update cadence.',
    knownContext:
      'Astrid Bergstrom directs network infrastructure at Adventure Works Freight. She is terse, angry and technically sharp.',
    previousContact:
      'Astrid escalated after an earlier call failed to assign an owner or restore the tunnel between head office and Azure.',
    environment:
      'Head-office and warehouse networks connect to Azure cloud apps over a site-to-site VPN Gateway tunnel. You cannot see her portal.',
  },
  brief: {
    situation:
      'A network infrastructure director is escalating a Sev A outage because the site-to-site VPN tunnel between head office and Azure dropped, isolating warehouse stock systems from cloud apps. She is angry, expert and terse.',
    goal: 'Acknowledge the failed earlier contact, take clear ownership in the first minute, ask crisp blameless questions about connectivity and recent changes, check interim dispatch cover and agree a strict update rhythm.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her Azure gateway or office firewall in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Our site-to-site Azure VPN tunnel between head office and cloud dropped, and warehouse stock systems are completely cut off.',
  impactVariants: {
    low: {
      summary:
        'Only one receiving aisle is stalled right now, though I am not leaving a site-to-site tunnel down without an owner.',
      detail:
        'Ten stock controllers cannot post receipts into Azure. We are not holding trucks yet, but that changes fast if it drags on.',
      deadline: 'I need the tunnel back before the afternoon receiving shift.',
    },
    medium: {
      summary:
        'Our main depot stock systems cannot reach Azure, and loading bays are already slowing down.',
      detail:
        'Seventy-five warehouse and dispatch staff cannot update stock movements. Outgoing pallets are starting to stack up at the bays.',
      deadline: 'We have freight departures due within two hours.',
    },
    high: {
      summary:
        'Warehouse stock systems are completely isolated from cloud apps, and outgoing freight lorries are stacking up in the yard.',
      detail:
        'Over three hundred warehouse and dispatch staff are blocked from live cloud stock records. Freight yard controllers are threatening to hold the midday departures.',
      deadline: 'Our next wave of freight lorries leaves shortly, and every quarter hour costs us.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am following up on the site-to-site VPN outage we logged earlier. The tunnel is still down and nobody called me back.',
      brief:
        'Astrid logged a site-to-site VPN outage earlier and has not had a callback. Warehouse systems remain cut off.',
    },
    escalated: {
      opening:
        'This is my second call about our site-to-site Azure VPN tunnel being down. Nobody took ownership on the first call, and freight is backing up.',
      brief:
        'Astrid is escalating after an earlier contact failed to assign an owner or restore the VPN tunnel. Warehouse stock systems remain isolated.',
    },
    closure: {
      opening:
        'I am calling to confirm the site-to-site VPN tunnel is stable and traffic is flowing cleanly before we close the case.',
      brief:
        'Astrid expects confirmation that the tunnel is stable, a clear summary of what caused the drop and agreement on next steps before closure.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this morning',
      summary:
        'Astrid reported that the site-to-site VPN tunnel between head office and Azure dropped, isolating warehouse stock systems. A ticket was logged with no named owner.',
    },
    {
      when: 'Since then',
      summary: 'No engineer has called back and the tunnel remains disconnected.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-tunnel-disconnected',
      text: 'The site-to-site tunnel status shows disconnected in the portal. Zero traffic is crossing between head office and Azure.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'Every warehouse scanner and stock terminal times out trying to reach cloud apps.',
      simple:
        'The site-to-site tunnel shows disconnected. No traffic crosses between head office and Azure.',
    },
    {
      id: 'kf-reset-twice',
      text: 'My team already reset the tunnel connection twice from our office firewall. It immediately fails to reconnect.',
      intents: ['already_tried'],
      simple:
        'My team reset the tunnel twice from our office firewall. It fails to reconnect right away.',
    },
    {
      id: 'kf-cloud-apps-healthy',
      text: 'Our cloud applications inside Azure are still up and running on their own. The break is strictly the link from our site.',
      intents: ['environment', 'affected_scope'],
      cues: [
        'cloud apps',
        'azure side',
        'apps running',
        'inside azure',
        'healthy',
        'only the tunnel',
      ],
      simple:
        'The cloud apps inside Azure are running fine. Only the link from our site is broken.',
    },
    {
      id: 'kf-outcome',
      text: 'I want one named engineer owning this outage right now, a concrete first check, and fixed update times.',
      intents: ['expected_outcome'],
      simple: 'I want one named owner right now, a clear first check, and fixed update times.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-drop-time',
      intents: ['timing_onset'],
      text: 'Our monitoring shows the tunnel went down sometime early this morning before the warehouse shift arrived.',
      confirmedText: 'The first tunnel-down alert fired just after five in the morning.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-auth-failure-hint',
      intents: ['error_message', 'reproducibility'],
      cues: [
        'firewall log',
        'handshake',
        'negotiation',
        'authentication',
        'phase',
        'what do the logs say',
        'reject',
      ],
      checking: 'Hold on, I am pulling the latest line from our office gateway log.',
      text: 'Our office firewall logs show the tunnel handshake failing right at the authentication check on every retry.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-azure-gateway-sku',
      intents: ['environment', 'account_details'],
      cues: ['sku', 'gateway tier', 'generation', 'bgp', 'asn', 'route table'],
      text: 'I do not have the exact Azure gateway tier name in front of me. The site infrastructure team holds the topology sheet.',
      whoKnows: 'our site infrastructure team',
    },
    {
      id: 'uf-support-contract',
      intents: ['account_details'],
      cues: ['support plan', 'contract', 'premier', 'unified', 'account manager'],
      text: 'I do not deal with support contract paperwork. Procurement handles that.',
      whoKnows: 'our procurement team',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-fleet-expansion',
      text: 'We are also onboarding a new regional depot next month, so the network team is stretched thin.',
    },
    {
      id: 'if-board-meeting',
      text: 'Operations already has a quarterly review this afternoon, so nobody is in a forgiving mood.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-shared-key-mismatch',
      importance: 'critical',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      label: 'Office firewall shared key replaced during maintenance',
      statement:
        'During early-morning maintenance, a firewall engineer replaced the shared tunnel key on our office gateway and never updated the matching Azure gateway side.',
      partialStatement:
        'Our network team ran a scheduled maintenance window on the office firewall early this morning.',
      revealWhen:
        'Asks whether any maintenance, security rotation or configuration change happened on either the office firewall or Azure gateway before the tunnel dropped.',
      intents: ['recent_changes'],
      partialIntents: ['timing_onset'],
      cues: [
        'change',
        'maintenance',
        'firewall',
        'shared key',
        'pre-shared',
        'tunnel key',
        'rotated',
        'updated',
        'early morning',
        'overnight',
        'config',
        'touched',
      ],
      hint: 'There was a routine early-morning maintenance window on our office gateway before the shift started.',
      statementTerse:
        'A firewall engineer replaced the shared tunnel key on our office gateway this morning without updating Azure.',
      statementSimple:
        'During early-morning maintenance, a firewall engineer changed the shared tunnel key on our office gateway. Nobody updated the Azure side.',
      missedConsequence:
        'Without asking blamelessly about early-morning maintenance, the call chases Azure platform faults while a simple key mismatch keeps the tunnel down.',
      betterQuestion:
        'Was any scheduled maintenance or configuration update done on either your office firewall or the Azure side before the tunnel dropped?',
    },
    {
      id: 'hf-office-internet-working',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Head-office internet circuit still works normally',
      statement:
        'Our head-office internet circuit itself is completely fine — staff can browse external websites and send email without any trouble.',
      revealWhen:
        'Asks whether general internet access, web browsing or email at head office still works, or whether the whole office is offline.',
      intents: ['affected_scope', 'reproducibility', 'environment'],
      cues: [
        'internet',
        'circuit',
        'broadband',
        'line',
        'email',
        'web browsing',
        'browse',
        'offline',
        'still working',
        'office network',
      ],
      statementTerse: 'Head-office internet is up. Email and web browsing work normally.',
      statementSimple:
        'Our head-office internet line still works normally. Staff can use email and browse the web.',
      missedConsequence:
        'The engineer fails to rule out a wider office circuit outage, wasting time checking basic line health.',
      betterQuestion:
        'Is general internet access at head office still working for email and web browsing?',
    },
    {
      id: 'hf-mobile-hotspot-backup',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Backup mobile hotspot lets dispatch view priority labels',
      statement:
        'Dispatch supervisors do have a backup mobile hotspot link that lets them reach the cloud portal and print urgent shipping labels slowly while the tunnel is down.',
      byImpact: {
        low: {
          statement:
            'The receiving supervisor has a backup mobile hotspot link that handles urgent label checks slowly while we fix the tunnel.',
          statementTerse: 'A backup mobile hotspot handles urgent checks slowly.',
          statementSimple:
            'The receiving supervisor has a backup mobile hotspot link for urgent label checks while the tunnel is down.',
        },
        medium: {
          statement:
            'Depot supervisors have a backup mobile hotspot link that lets them check urgent shipping labels slowly, though it cannot carry full warehouse scanning.',
          statementTerse: 'A backup mobile hotspot handles urgent labels slowly.',
          statementSimple:
            'Depot supervisors have a backup mobile hotspot link to check urgent shipping labels slowly while the tunnel is down.',
        },
      },
      revealWhen:
        'Asks whether dispatch has any backup link or temporary way to check urgent shipments while the tunnel is restored.',
      intents: ['workaround'],
      cues: [
        'backup',
        'failover',
        'hotspot',
        'mobile',
        'workaround',
        'work around',
        'in the meantime',
        'meanwhile',
        'urgent labels',
        'keep dispatch',
        'another way',
      ],
      statementTerse:
        'Dispatch has a backup mobile hotspot link to check urgent shipping labels slowly.',
      statementSimple:
        'Dispatch supervisors have a backup mobile hotspot link. It lets them check urgent shipping labels slowly while the tunnel is down.',
      missedConsequence:
        'Nobody confirms an interim route for urgent freight labels, leaving dispatch stalled unnecessarily during verification.',
      betterQuestion:
        'Do you have a backup connection or temporary way for dispatch to check urgent shipping labels while we work on the tunnel?',
    },
    {
      id: 'hf-engineer-shift-handover',
      importance: 'important',
      minDifficulty: 'standard',
      availableAfterTurn: 2,
      minTrust: 20,
      label: 'Night-shift engineer off duty, senior lead on site',
      statement:
        'The engineer who ran the early-morning maintenance just finished night shift and is off duty, though our senior network lead is on site right now with full gateway access.',
      revealWhen:
        'Asks who on her team is available right now to verify or update the gateway settings alongside support.',
      intents: ['account_details'],
      cues: [
        'who is available',
        'who can change',
        'who can update',
        'on site',
        'technical contact',
        'firewall engineer',
        'network lead',
        'gateway access',
        'work with us',
      ],
      statementTerse:
        'The night-shift engineer is asleep, but our senior network lead is on site with gateway access.',
      statementSimple:
        'The firewall engineer who did the maintenance finished night shift and is away. Our senior network lead is on site right now with full gateway access.',
      missedConsequence:
        'The engineer plans around an unreachable night-shift engineer instead of immediately looping in the senior network lead on site.',
      betterQuestion:
        'Who on your network team is on site right now with access to both gateways to verify settings with us?',
    },
    {
      id: 'hf-freight-gate-updates',
      importance: 'helpful',
      minDifficulty: 'challenge',
      label: 'Freight yard controllers need updates every thirty minutes',
      statement:
        'Freight yard controllers want a brief status update every thirty minutes, even if it is only to confirm checks are still running, so they know whether to hold outgoing trucks.',
      byImpact: {
        low: {
          statement:
            'The receiving manager wants an update every two hours so they can plan shift handovers.',
          statementTerse: 'The receiving manager wants updates every two hours.',
          statementSimple:
            'The receiving manager wants an update every two hours to plan shift handovers.',
        },
        medium: {
          statement:
            'Depot operations wants a brief status update every hour so they can sequence bay loading.',
          statementTerse: 'Depot operations wants an update every hour.',
          statementSimple:
            'Depot operations wants a short status update every hour to plan bay loading.',
        },
      },
      revealWhen:
        'Asks how often she or operations needs updates, or who else is waiting on status.',
      intents: ['expected_outcome', 'urgency_deadline'],
      cues: [
        'how often',
        'update',
        'updates',
        'cadence',
        'rhythm',
        'keep informed',
        'freight yard',
        'controllers',
        'who needs to hear',
        'next update',
      ],
      statementTerse: 'Freight yard controllers want a status update every thirty minutes.',
      statementSimple:
        'Freight yard controllers want a short status update every thirty minutes so they know whether to hold outgoing trucks.',
      missedConsequence:
        'Without agreeing her thirty-minute cadence, Astrid has to chase for news while freight yard controllers wait.',
      betterQuestion:
        'How often do you and your freight yard controllers need a status update from me?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-azure-gateway-crashed',
      statement:
        'Since the tunnel dropped right after five and will not come back up, your Azure VPN Gateway clearly crashed.',
      truth:
        'Nothing points to an Azure gateway crash. In this story a firewall engineer replaced the shared tunnel key on the office gateway during early-morning maintenance without updating the matching Azure side.',
    },
  ],

  curveballs: [
    {
      id: 'cb-demand-manager',
      type: 'ask-manager',
      trigger: { earliestTurn: 3, latestTurn: 7, whenOwnershipUnclear: true },
      statement:
        'My first call went nowhere. Put your duty manager or a senior networking engineer on this line right now.',
      followUp: 'I want a name and a direct escalation path, not a polite brush-off.',
      expectedResponse:
        'Do not get defensive or pass her off. Confirm immediately that you own this case, state your first concrete action, and offer a clear route to bring in a senior networking engineer or duty manager without delaying the check.',
      minDifficulty: 'starter',
      effects: { temperature: 8, trust: -8, patience: -6 },
    },
    {
      id: 'cb-freight-wave-guarantee',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Give me a straight yes or no: will this tunnel be back up before our midday freight wave?',
      followUp: 'Yes or no — do I tell the yard to hold the lorries?',
      expectedResponse:
        'Do not promise a restoration time. State honestly what restoring the link depends on, commit to what you will verify immediately with her senior lead, and give an exact update time.',
      minDifficulty: 'standard',
      effects: { temperature: 6, patience: -6 },
    },
    {
      id: 'cb-yard-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 4, latestTurn: 8, whenImpactUnacknowledged: true },
      statement:
        'Trucks are already queuing at the loading gate. What concrete step is happening in the next fifteen minutes?',
      followUp: 'Stop talking generally and give me the exact first step.',
      expectedResponse:
        'Acknowledge the queuing trucks in one crisp sentence, state the exact check to run with her senior network lead, and commit to the next update time.',
      minDifficulty: 'challenge',
      effects: { temperature: 6, patience: -8 },
    },
  ],
  allowedCurveballs: [
    'ask-manager',
    'unsupported-guarantee',
    'deadline',
    'challenge-credibility',
    'previous-bad-experience',
  ],

  expectedDiscoveryAreas: [
    'Whether head-office internet still works for general traffic',
    'Any early-morning maintenance or gateway config changes',
    'Whether dispatch has a temporary backup link',
    'Who on site can verify and update gateway settings now',
    'How often freight yard leadership needs updates',
  ],
  successCriteria: [
    'Acknowledges the failed earlier contact and warehouse impact in the first minute, taking clear personal ownership.',
    'Does not argue when Astrid blames the Azure gateway; instead asks crisp, blameless diagnostic questions.',
    'Confirms head-office internet is up and uncovers the early-morning shared tunnel key change on the office gateway.',
    'Checks interim dispatch cover (backup mobile hotspot) and identifies the senior network lead on site.',
    'Handles the manager request and guarantee pressure calmly without promising a restoration time.',
    'Agrees a specific thirty-minute update cadence and summarises the exact first check before closing.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Matches a terse expert with short, factual questions and skips filler, confirming the action plan crisply.',
    ],
    accountable: [
      'Takes clear ownership in the first minute without defending the missed earlier call or promising a restoration time.',
      'Offers a clean route to a senior networking engineer or duty manager while remaining accountable for updates.',
    ],
    resourceful: [
      'Isolates office internet health versus the tunnel, asks blamelessly about early-morning changes, and checks interim dispatch cover.',
      'Identifies the senior network lead on site so both gateway sides can be checked together quickly.',
    ],
    empathetic: [
      'Names the operational pressure of isolated warehouse systems and queuing freight lorries without empty apologies.',
      'Stays composed and respectful when Astrid is sharp or demands escalation.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Defending the Azure gateway or blaming her firewall engineer once the maintenance change surfaces.',
    'Making excuses for why the earlier contact left the case without an owner.',
    'Promising that the tunnel will definitely be back before the midday freight wave.',
    'Repeating basic checks her team already ran, such as asking them to reset the tunnel again.',
    'Leaving the call without agreeing a clear update cadence for freight yard control.',
  ],
  goodBehaviours: [
    'Acknowledging the earlier miss and warehouse outage immediately, then stating clear personal ownership.',
    'Confirming office internet is working and asking blamelessly about early-morning maintenance on either gateway.',
    'Asking about interim dispatch cover and who on site has gateway access right now.',
    'Handling the request for a manager and fixed-time guarantee calmly and honestly.',
    'Agreeing a thirty-minute update cadence and recapping the immediate action before ending.',
  ],
  expectedOutcome:
    'Astrid has one named engineer owning the outage, knows what gateway key check comes first with her senior network lead on site, has confirmed interim dispatch use of the backup mobile hotspot for urgent labels, and has an agreed thirty-minute update cadence for freight control.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): during early-morning maintenance, a firewall engineer replaced the shared tunnel key on the head-office gateway without updating the matching Azure side. Head-office internet still works for email and web browsing, and dispatch has a backup mobile hotspot link for urgent labels. The night-shift engineer is off duty, but a senior network lead on site has gateway access. Freight yard controllers want updates every thirty minutes. A strong call owns the escalation immediately, does not argue or blame, uncovers the key mismatch and interim hotspot cover, refuses to promise a fix time, handles the manager request calmly, and agrees a thirty-minute update rhythm.',
} satisfies ScenarioInput;

export default scenario;
