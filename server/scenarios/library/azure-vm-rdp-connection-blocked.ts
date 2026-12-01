import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Azure is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Mateo
// created a new Windows test virtual machine in Azure this morning. The Azure portal shows the
// machine running normally with no platform errors. During setup, he applied an inbound network
// security rule restricting remote desktop access to a single office outbound address — the one
// from his usual head office. Today, however, he is sitting at a different regional branch office
// whose outbound network address does not match that allowed entry, so every connection attempt
// times out cleanly at the network boundary.
//
// Mateo is calm, intermediate and terse — he gives concise answers and expects clean, methodical
// questions without fluff. A strong call checks portal status, asks how inbound rules were set up
// and where he is connecting from today, explains clearly why the branch location differs from the
// rule, avoids promising instant access without checking company networking rules, suggests safe
// ways to verify or connect in the meantime, and agrees when he will hear back.

const scenario = {
  id: 'azure-vm-rdp-connection-blocked',
  version: 1,
  title: 'Remote desktop connection blocked to new Azure test virtual machine',
  shortTitle: 'Remote desktop connection blocked',
  listSummary:
    'A junior developer cannot open a remote desktop connection to a newly created Azure virtual machine.',
  summary:
    'Sev C foundation call. Mateo Silva, a junior software developer at Relecloud Labs, cannot open a remote desktop connection to a new test virtual machine in Azure from the office. He is calm, technically comfortable and terse. Practise crisp structured scoping, confirming inbound access rules and location, and clear next steps.',
  tags: ['sev c', 'foundation', 'azure', 'virtual machines', 'networking', 'terse customer'],
  estimatedMinutes: 10,

  product: { id: 'azure', area: 'Virtual machine networking' },
  caseReference: 'SIM-510040',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },

  issueType: 'sign-in-access',
  impact: 'low',
  startingTemperature: 'calm',
  proficiency: 'intermediate',
  style: 'terse',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Mateo Silva',
    speaker: 'male',
    role: 'Junior Software Developer',
    organisation: 'Relecloud Labs',
    background:
      'Mateo builds internal integration prototypes for a software studio and regularly spins up sandbox Azure virtual machines for short-lived tests. He is comfortable using the Azure portal and remote desktop tools, though he is still learning enterprise cloud networking. He prefers concise, direct exchanges.',
    voice:
      'Calm, polite and terse. Answers directly in one or two short sentences without volunteering unasked background. Appreciates clear, step-by-step questions and straight technical phrasing without unnecessary chatter.',
  },
  environment: {
    details: [
      'Mateo uses a non-production Azure sandbox subscription for software testing at Relecloud Labs.',
      'Developers normally connect to sandbox Windows virtual machines using the standard Remote Desktop client.',
      'Relecloud Labs operates from a main head office plus two smaller regional branch offices.',
      'Mateo has permission to manage his own sandbox virtual machines and their basic network rules.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Only Mateo, trying to reach his personal test virtual machine.' },
    medium: {
      count: 4,
      summary:
        "Four developers in Mateo's feature squad waiting to run tests on the shared sandbox machine.",
    },
    high: {
      count: 15,
      summary: 'Fifteen engineers preparing a client demo environment on the new sandbox machine.',
    },
  },
  customerObjective:
    'Find out why his remote desktop client cannot reach the new Azure virtual machine and get connected cleanly.',
  customerExpectation:
    'An engineer who takes charge of the check, explains in plain words what is blocking the connection, suggests what to verify in the meantime, and says when he will hear back.',
  desiredOutcome:
    'Mateo understands in plain words why his current location does not match the inbound network rule, knows how to safely verify or update access in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Mateo restarted the virtual machine once from the Azure portal and retried the connection.',
    'Mateo double-checked the public address and username in his Remote Desktop client.',
  ],
  recentChanges: [
    'Mateo created the brand-new test virtual machine from a standard image earlier this morning.',
  ],

  publicBrief: {
    issue:
      'A developer cannot open a remote desktop connection to a newly created Azure virtual machine.',
    impact: {
      low: 'One developer cannot reach his personal test machine; no live systems depend on it.',
      medium: 'A small feature squad is waiting to test code on the new sandbox machine.',
      high: 'An engineering team needs the sandbox machine ready ahead of a client walkthrough.',
    },
    objective:
      'Scope status, inbound networking setup and location concisely, and agree clear next steps.',
    knownContext:
      'Mateo Silva is a junior developer at Relecloud Labs. He is calm, technically able and terse.',
    environment:
      'New Azure test virtual machine accessed via Remote Desktop. You cannot view his Azure portal on this call.',
  },
  brief: {
    situation:
      'A junior software developer is calling because he cannot open a remote desktop connection to a newly created test virtual machine in Azure. He is calm and terse.',
    goal: 'Ask focused, concise questions to check virtual machine health, inbound security rules and where he is connecting from, explain the gap plainly, and agree next steps and a follow-up time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot inspect his Azure subscription in this practice call, so rely on what he tells you.',
    ],
  },

  openingCore:
    'I cannot open a remote desktop connection to a new test virtual machine I just created in Azure.',
  impactVariants: {
    low: {
      summary: 'It is just my own test box, so nothing in production is impacted.',
      detail:
        'Only I use this virtual machine for prototyping. I just want to get onto it so I can run my build.',
      deadline: 'No hard deadline, though I would like to test my code this afternoon.',
    },
    medium: {
      summary: 'Four of us on the feature squad are waiting to run tests on that box.',
      detail:
        'We spun up this shared test virtual machine for our four-person sprint demo checks, so everyone is waiting on me.',
      deadline: 'We want to run our integration checks before stand-up tomorrow morning.',
    },
    high: {
      summary: 'Fifteen engineers are waiting on this environment ahead of a client demo.',
      detail:
        'This test machine hosts the staging prototype for our walkthrough, so the whole engineering group is waiting for access.',
      deadline: 'The client walkthrough starts early tomorrow morning.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'Hi, I am following up on the ticket I logged earlier about remote desktop failing to my new Azure test machine. I still cannot connect.',
      brief:
        'Mateo logged a case earlier about being unable to connect via Remote Desktop to his new Azure virtual machine.',
    },
    escalated: {
      opening:
        'This is my second time calling about my blocked remote desktop connection to Azure, and I still do not have a clear answer.',
      brief:
        'Mateo has contacted support twice about his new Azure virtual machine remote desktop block and still cannot connect.',
    },
    closure: {
      opening:
        'Calling back on my Azure remote desktop ticket. I got straight onto the virtual machine now, so just checking in before we close.',
      brief:
        'Mateo expects to confirm his connection works cleanly and verify good practice before closing the case.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Mateo reported that remote desktop attempts to his newly created Azure test virtual machine time out.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-rdp-timeout',
      text: 'The Remote Desktop client tries to connect for several seconds and then times out saying it cannot reach the remote computer.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'It never gets as far as asking for my password.',
      simple:
        'The Remote Desktop client tries to connect and then times out saying it cannot reach the computer. It never asks for a password.',
    },
    {
      id: 'kf-closure-connected',
      text: 'Once we aligned the allowed office network address, Remote Desktop connected straight away.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple:
        'Once we updated the allowed office network address, Remote Desktop connected straight away.',
    },
    {
      id: 'kf-sandbox-sub',
      text: 'It is a standard Windows test virtual machine in our company sandbox subscription, and I have permission to edit its network rules.',
      intents: ['environment', 'account_details'],
      simple:
        'It is a Windows test virtual machine in our sandbox subscription. I can edit its network rules.',
    },
    {
      id: 'kf-tried-restart',
      text: 'I restarted the virtual machine once from the portal and verified the address and username.',
      intents: ['already_tried'],
      simple: 'I restarted the machine from the portal and checked the address and username.',
    },
    {
      id: 'kf-outcome',
      text: 'I just want to spot what is blocking the connection and know the cleanest, safest way to get on.',
      intents: ['expected_outcome'],
      simple: 'I want to find what blocks the connection and know the safest way to connect.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-setup-time',
      intents: ['timing_onset'],
      text: 'I deployed it earlier this morning, maybe an hour or so ago, and it has never connected yet.',
      confirmedText:
        'Deployment finished around half past nine this morning, and every connection try since then timed out.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-public-address',
      intents: ['environment'],
      cues: ['public', 'address', 'outbound', 'dns', 'network interface'],
      checking: 'Checking the overview page now.',
      text: 'Yes, the virtual machine has an assigned public address and sits in our standard sandbox virtual network.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-corporate-firewall',
      intents: ['environment', 'reproducibility'],
      cues: [
        'corporate firewall',
        'office firewall',
        'proxy',
        'port blocked locally',
        'network team',
      ],
      text: 'I do not know the exact outbound firewall policies on our office routers. Our internal IT team manages office networking.',
      whoKnows: 'our internal IT networking team',
    },
    {
      id: 'uf-guest-firewall',
      intents: ['environment', 'error_message'],
      cues: ['inside the vm', 'windows firewall', 'guest os', 'event log'],
      text: 'Since I have never signed into it yet, I cannot see inside the operating system firewall settings.',
      whoKnows: 'nobody yet until someone gets onto the machine',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-code-review',
      text: 'I also have two pull requests waiting for review later today, though those are on my laptop.',
    },
    {
      id: 'if-branch-coffee',
      text: 'The espresso machine at this office is much better than the one back at headquarters.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-portal-shows-running',
      importance: 'important',
      label: 'Portal shows virtual machine running normally',
      knowledge: 'after-checking',
      checking: 'Let me look at the Azure portal status and boot diagnostics screenshot.',
      statement:
        'The Azure portal shows the virtual machine is running cleanly, resource health is green, and the boot diagnostics screenshot shows the normal Windows lock screen waiting.',
      revealWhen:
        'Asks what the Azure portal shows for the virtual machine status, health, or boot diagnostics.',
      intents: ['environment', 'error_message'],
      cues: [
        'portal',
        'running',
        'status',
        'boot diagnostics',
        'health',
        'started',
        'powered on',
        'screenshot',
      ],
      hint: 'From the portal overview everything actually looks healthy.',
      minDifficulty: 'starter',
      statementTerse:
        'Portal shows it running, health green, and boot diagnostics show the lock screen.',
      statementSimple:
        'The Azure portal shows the machine is running cleanly and the boot preview shows the normal lock screen.',
      missedConsequence:
        'Without confirming the machine booted cleanly, time gets wasted investigating compute or boot failures instead of network access.',
      betterQuestion:
        "What does the Azure portal show for the virtual machine's status and boot diagnostics right now?",
    },
    {
      id: 'hf-restricted-inbound-rule',
      importance: 'critical',
      label: 'Inbound security rule allows one address only',
      knowledge: 'after-checking',
      checking: 'Opening the networking inbound rules tab right now.',
      statement:
        'I followed our sandbox template this morning and locked the inbound remote desktop rule down so it only allows traffic from a single saved office address, our head office address.',
      partialStatement:
        'I did keep the default restricted inbound security rule on remote desktop when I created it.',
      revealWhen:
        "Asks about the virtual machine's inbound network security rules, firewall rules, or what source addresses are allowed to connect.",
      intents: ['recent_changes', 'environment', 'reproducibility'],
      partialIntents: ['problem_description'],
      cues: [
        'nsg',
        'network security',
        'inbound',
        'security rule',
        'firewall',
        'allowed',
        'source',
        'restrict',
        'rule',
        'whitelist',
        'allowlist',
      ],
      hint: 'I locked the inbound access rule down during setup using our saved template.',
      minDifficulty: 'starter',
      statementTerse:
        'Inbound remote desktop rule only allows our single saved head-office address.',
      statementSimple:
        'During setup this morning I restricted the inbound remote desktop rule to allow only our saved head-office address.',
      missedConsequence:
        'Missing the restrictive inbound rule leaves the timeout unexplained and prevents Mateo from spotting the mismatch.',
      betterQuestion:
        'Could you check the inbound network security rules on the virtual machine and see which source addresses are allowed?',
    },
    {
      id: 'hf-different-branch-today',
      importance: 'critical',
      label: 'Working from a different branch office today',
      statement:
        'Oh — I am actually working out of our south branch office today instead of headquarters, so my outbound internet address is completely different from the saved head office address on that rule.',
      revealWhen:
        'Asks where he is connecting from today, whether he is on the same network or office as the allowed address, or whether he tested from another network.',
      intents: ['environment', 'reproducibility'],
      cues: [
        'where are you',
        'which office',
        'branch',
        'location',
        'same network',
        'same address',
        'your current',
        'connecting from',
        'vpn',
        'head office',
        'working from',
      ],
      hint: 'Wait — I am not sitting at my usual desk today.',
      minDifficulty: 'starter',
      statementTerse:
        'I am working from the south branch office today, not head office, so my outbound address is different.',
      statementSimple:
        'I am working from our south branch office today instead of head office. My outbound address does not match the saved rule.',
      missedConsequence:
        'Without checking where Mateo is physically connecting from, the rule looks right on paper while connections continue to time out.',
      betterQuestion:
        'Where are you connecting from today, and does your current office network match the address allowed in that rule?',
    },
    {
      id: 'hf-company-vpn-or-bastion',
      importance: 'helpful',
      label: 'Head office VPN profile available on laptop',
      statement:
        'I do have our company VPN client on this laptop, which routes traffic through head office, and we also avoid opening remote desktop to the entire internet under company guidelines.',
      revealWhen:
        'Asks whether he has a safer way to connect in the meantime, such as company VPN, updating only his current office address, or using an approved secure access method.',
      intents: ['workaround'],
      cues: [
        'vpn',
        'bastion',
        'workaround',
        'work around',
        'in the meantime',
        'meantime',
        'another network',
        'safe way',
        'safely',
        'open to all',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'I have our head-office VPN client on this laptop, and company rules forbid opening remote desktop to the whole internet.',
      statementSimple:
        'I have our company VPN on this laptop which routes through head office. Company guidelines forbid opening remote desktop to the whole internet.',
      missedConsequence:
        'Suggesting opening the rule to all addresses violates company security practice, whereas checking for VPN or a scoped address keeps it safe.',
      betterQuestion:
        'Do you have a company VPN or an approved secure option so you can test without opening remote desktop to the whole internet?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-vm-failed-to-start',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I figured the virtual machine did not finish booting properly in Azure, which is why I restarted it.',
      truth:
        'In this story the portal shows the virtual machine running cleanly with the lock screen visible; the block comes from the inbound security rule allowing only head office while Mateo sits at a branch office.',
    },
  ],

  curveballs: [
    {
      id: 'cb-open-to-everyone',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Should I just open the inbound rule to every address on the internet so I never hit this again — is that completely fine for a test box?',
      followUp: 'It is only a sandbox machine, so why not just allow any source address?',
      expectedResponse:
        'Advise cleanly against opening remote desktop to the entire internet even on a test machine; recommend keeping it scoped to a specific allowed office address, testing via company VPN, or using a managed secure access service, and note he should follow Relecloud Labs security rules.',
      minDifficulty: 'standard',
      effects: { temperature: 2, trust: -2 },
    },
    {
      id: 'cb-short-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'My tech lead wants a quick status update on this prototype in forty-five minutes. Will changing the network path get me straight in?',
      followUp: 'Can you confirm it will work once I switch?',
      expectedResponse:
        'Acknowledge his check-in without guaranteeing there are no other local firewall blocks, outline the quick verification step (testing via head-office VPN or checking the exact scoped source rule), and agree when to check back.',
      minDifficulty: 'standard',
      effects: { temperature: 3, patience: -3 },
    },
  ],
  allowedCurveballs: ['unsupported-guarantee', 'deadline', 'go-silent'],

  expectedDiscoveryAreas: [
    'Virtual machine running status and boot diagnostics',
    'Inbound network security rules configured during setup',
    'Which office or network he is connecting from today',
    'Safe options to connect without wide public exposure',
    'What has already been tested',
  ],
  successCriteria: [
    "Matches Mateo's calm, terse style with concise, logical scoping questions.",
    'Confirms the virtual machine is running normally in the portal before focusing on networking.',
    'Discovers both the single-address inbound security rule and that Mateo is at a different branch office today.',
    'Advises a safe verification path in the meantime (such as head-office VPN or a narrowly scoped office rule) rather than opening remote desktop to the whole internet.',
    'Avoids guaranteeing there are no extra local firewalls and confirms clear next steps and follow-up time.',
  ],
  coachingFocus: ['scoping-discovery', 'clarity', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Uses crisp, direct phrasing suited to a terse developer and checks he agrees with the diagnosis before proposing edits.',
    ],
    accountable: [
      'Takes ownership, avoids guaranteeing immediate access before verifying local branch firewalls, and sets a follow-up check-in.',
    ],
    resourceful: [
      'Checks portal health first, inspects inbound network rules, checks current physical office location, and steers toward safe VPN or scoped rules.',
    ],
    empathetic: [
      'Keeps the tone supportive and matter-of-fact so a junior developer never feels talked down to for overlooking the branch address.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Telling him to open remote desktop to the entire internet as a quick fix.',
    'Having him restart or redeploy the virtual machine again before checking inbound rules and location.',
    'Talking in long meandering paragraphs to a calm, terse developer.',
    'Assuming the branch office has the same outbound address as head office.',
  ],
  goodBehaviours: [
    'Checking portal health and boot diagnostics first to rule out a stuck startup.',
    'Asking what inbound security rules were set on remote desktop and which office network he is sitting on today.',
    'Explaining clearly why working from a branch office mismatches a head-office rule.',
    'Recommending testing via head-office VPN or checking a narrowly scoped rule rather than opening access globally.',
  ],
  expectedOutcome:
    'Mateo understands why his branch office connection mismatches the single-address inbound rule, tests a safe scoped option or company VPN in the meantime, and knows when he will hear back if anything else blocks him.',
  evaluatorNotes:
    "Root cause in the story (plausible, not confirmed on the call): Mateo's new Azure test virtual machine is running cleanly in the portal, but he set its inbound remote desktop security rule to allow only the head office address, and today he is working from the south branch office with a different outbound address. He has a head-office VPN on his laptop and company rules prohibit opening remote desktop globally. Mateo is calm, intermediate and terse. A strong call scopes portal status, inbound rules and current location concisely, advises safe scoped access or VPN rather than opening to the internet, promises no guarantee before testing, and agrees a quick follow-up.",
} satisfies ScenarioInput;

export default scenario;
