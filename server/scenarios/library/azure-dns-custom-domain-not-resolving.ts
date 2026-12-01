import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard scenario (follow-up). Everything here is fictional: people, organisation and case.
// Azure is a real product, so the scenario describes only what the customer sees and was told, in
// everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// Mei-Fang created the new Azure DNS zone yesterday when moving domain hosting to Azure, but the
// external domain registrar was never updated with the new name-server details. The rebranded site
// still opens fine on its default Azure web address, while staff inside the office reach the older
// site from a cached lookup and external visitors cannot load the custom address. The marketing
// agency holds the registrar sign-in, and a press announcement goes out tomorrow afternoon.
//
// Mei-Fang is frustrated and speaks English as a second language. A strong call acknowledges her
// earlier contact, uses clear, unhurried sentences without idioms or jargon, scopes where the site
// loads and what changed at the registrar, identifies who holds registrar access, promises no instant
// switchover time, and agrees clear next steps and an update time.

const scenario = {
  id: 'azure-dns-custom-domain-not-resolving',
  version: 1,
  title: 'Rebranded company website not loading on custom Azure DNS domain',
  shortTitle: 'Company website not loading',
  listSummary:
    'A web operations specialist calls back because a rebranded website will not load on its custom domain.',
  summary:
    'Mei-Fang Wu is a web operations specialist at Contoso Media following up on a Sev B issue after moving domain hosting to Azure. The rebranded company website does not load on its custom address for external visitors. Practise clear plain language, patient follow-up scoping, ownership and realistic expectations.',
  tags: ['azure', 'dns', 'custom domain', 'follow-up', 'sev-b', 'core'],
  estimatedMinutes: 11,

  product: { id: 'azure', area: 'Azure DNS' },
  caseReference: 'SIM-510046',
  // Internal provenance. It is never shown to trainees: see docs/scenario-authoring.md.
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'setup-deployment',
  impact: 'medium',
  startingTemperature: 'frustrated',
  proficiency: 'intermediate',
  style: 'non-native',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Mei-Fang Wu',
    speaker: 'female',
    role: 'Web Operations Specialist',
    organisation: 'Contoso Media',
    background:
      'Mei-Fang maintains the public websites and hosting setups for a digital media company. She understands web hosting well and prefers clear, direct English without idioms or rushed explanations. She is frustrated because the site launch feels stuck after yesterday.',
    voice:
      'Measured, polite and direct, using clear sentences without contractions or slang. Stops to check unfamiliar phrases and grows frustrated when spoken to quickly or given vague answers. Appreciates step-by-step clarity and a firm owner.',
  },
  environment: {
    details: [
      'Contoso Media hosts its newly rebranded public website on Azure and moved domain hosting to Azure DNS yesterday.',
      'Mei-Fang manages the Azure hosting subscription and website deployment herself.',
      'External readers and advertisers visit the website through the company custom web address.',
      'An external marketing agency originally registered the company domain name several years ago.',
    ],
  },
  affectedUsers: {
    low: { count: 5, summary: 'Five editors testing the rebranded preview before public release.' },
    medium: {
      count: 180,
      summary: 'External clients, readers and partners trying to reach the public website.',
    },
    high: {
      count: 1200,
      summary: 'All public visitors, advertisers and press contacts clicking campaign links.',
    },
  },
  customerObjective:
    'Get the rebranded company website loading cleanly on its custom domain for external visitors, and know who must make the next change.',
  customerExpectation:
    'An owner who reads her earlier case notes, explains in plain words what is missing, helps her plan what to share in the meantime, and tells her when she will hear back.',
  desiredOutcome:
    'Mei-Fang has a clear owner, understands in plain words what check is needed at the domain registrar, knows what link can be shared in the meantime, and has an agreed time for the next update.',
  previousTroubleshooting: [
    'Mei-Fang cleared her browser cache and tested from two different browsers.',
    'Mei-Fang checked that the website hosting service shows as running in the Azure portal.',
  ],
  recentChanges: [],

  publicBrief: {
    issue:
      'The rebranded company website does not load on its custom address after moving domain hosting to Azure.',
    impact: {
      low: 'Internal preview checks are delayed, with no public campaign blocked yet.',
      medium: 'External visitors cannot load the rebranded site on the company web address.',
      high: 'Public visitors and press links fail right ahead of the brand relaunch.',
    },
    objective:
      'Use clear plain language, review earlier notes, scope the domain setup and agree next steps.',
    knownContext:
      'Mei-Fang Wu is a web operations specialist at Contoso Media. She speaks clear, measured English as a second language and wants direct answers.',
    previousContact:
      'Mei-Fang opened a case yesterday after moving domain hosting to Azure. She was asked to check external access and call back.',
    environment:
      'Contoso Media hosts its rebranded website in Azure and recently created an Azure DNS zone. You cannot see her portal.',
  },
  brief: {
    situation:
      'A web operations specialist is following up because her company rebranded website does not load on its custom address for external visitors after moving domain hosting to Azure. She is frustrated and expects clear, unhurried guidance.',
    goal: 'Acknowledge her earlier contact, use plain direct sentences, check where the site loads and how domain hand-off was completed, take ownership and agree a clear update time.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot see her Azure portal or domain records in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Our rebranded company website will not load on its custom web address for external visitors after we moved domain hosting to Azure.',
  impactVariants: {
    low: {
      summary:
        'Only our small editorial team is checking the address right now, so we have a little time, but I want to fix this today.',
      detail:
        'Five editors are reviewing the new branding before we share it wider. It is not live to the public yet, though I do not want the launch to slip.',
      deadline: 'We would like the custom address working before the end of the week.',
    },
    medium: {
      summary:
        'External visitors cannot reach our rebranded site on the custom address, and partners are already asking why it fails.',
      detail:
        'Clients and readers who type our custom web address outside the office get an error page. It looks bad right after a rebrand.',
      deadline: 'We need a clear fix path before tomorrow afternoon.',
    },
    high: {
      summary:
        'Every public visitor and press contact clicking our custom address sees a broken page ahead of our relaunch.',
      detail:
        'Over a thousand readers and advertisers are expected to visit during the rebrand push, and right now nobody outside can reach the site.',
      deadline: 'Our relaunch schedule leaves us no time to slip beyond tomorrow.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling back about the case I opened yesterday for our company website. External visitors still cannot load the custom address after our move to Azure.',
      brief:
        'Mei-Fang opened a case yesterday about her rebranded site not loading on its custom address. She tested external access as asked and is calling back.',
    },
    escalated: {
      opening:
        'This is my second follow-up about our company website not loading on its custom address. Yesterday nobody took ownership, and external visitors are still blocked.',
      brief:
        'Mei-Fang has called before about the custom domain failure. She is frustrated by slow progress and wants one owner.',
    },
    closure: {
      opening:
        'I am calling to confirm that external visitors can now load our rebranded company website on the custom address before we close the case.',
      brief:
        'Mei-Fang expects to confirm external visitors reach the custom domain cleanly and agree any final checks before closure.',
    },
  },
  priorHistory: [
    {
      when: 'Yesterday',
      summary:
        'Mei-Fang reported that the rebranded company website did not load on its custom address after moving domain hosting to Azure. She was asked to confirm external visitor behaviour and call back.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-external-error',
      text: 'When people outside the office type our custom web address, the browser says the site cannot be found.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'There is no partial page or slow load. The browser simply fails to locate the address.',
      simple:
        'People outside the office type our custom address and see that the site cannot be found.',
    },
    {
      id: 'kf-zone-created-yesterday',
      text: 'I created the DNS zone inside Azure yesterday afternoon and added our website records inside it.',
      intents: ['recent_changes', 'environment'],
      simple: 'I created the DNS zone in Azure yesterday afternoon and added the website records.',
    },
    {
      id: 'kf-called-yesterday',
      text: 'I opened this case yesterday and tested external access on a phone network just as the first engineer asked.',
      intents: ['previous_contact', 'already_tried'],
      stages: ['follow-up', 'escalated', 'closure'],
      simple: 'I called yesterday and tested external access on a mobile network as asked.',
    },
    {
      id: 'kf-outcome',
      text: 'I want the custom address to load cleanly for external visitors, and I want clear steps in plain English.',
      intents: ['expected_outcome'],
      simple:
        'I want the custom address to load for external visitors. I want clear steps in plain English.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-zone-time',
      intents: ['timing_onset'],
      text: 'I finished setting up the records in Azure sometime yesterday afternoon, maybe around three.',
      confirmedText: 'My notes show I saved the last record in Azure at half past three yesterday.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-azure-nameservers-visible',
      intents: ['environment', 'account_details'],
      cues: ['name server', 'nameserver', 'zone overview', 'four', 'delegation', 'listed in azure'],
      checking: 'Please wait one moment while I open the DNS zone overview in my portal.',
      text: 'Yes, I can see a list of Azure name servers shown at the top of the DNS zone page.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-registrar-ttl',
      intents: ['environment'],
      cues: ['ttl', 'time to live', 'expiry', 'cache time', 'propagation time', 'how long cached'],
      text: 'I do not know what cache expiry value was set on the old domain records. I cannot view that account.',
      whoKnows: 'our external marketing agency',
    },
    {
      id: 'uf-registrar-account-number',
      intents: ['account_details'],
      cues: ['registrar account', 'billing', 'renewal date', 'domain lock', 'transfer code'],
      text: 'I do not have the registrar account number or renewal details. Our marketing agency manages that contract.',
      whoKnows: 'our external marketing agency',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-logo-colours',
      text: 'The design team spent three months debating the new shade of blue for our logo before handing the site to me.',
    },
    {
      id: 'if-office-printer',
      text: 'Our studio printer also jammed this morning, so everyone is asking me for help at the same time.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-registrar-not-updated',
      importance: 'critical',
      minDifficulty: 'starter',
      label: 'Domain registrar never updated with new DNS servers',
      statement:
        'After I set up our new domain hosting records yesterday, nobody updated our external domain registrar with the new Azure name server details.',
      partialStatement:
        'I only made changes inside the Azure portal yesterday and did not touch any external provider.',
      revealWhen:
        'Asks whether the domain registrar was updated with the new Azure name servers or delegation details after the zone was created.',
      intents: ['recent_changes', 'already_tried', 'environment'],
      partialIntents: ['recent_changes'],
      cues: [
        'registrar',
        'name server',
        'nameserver',
        'delegation',
        'delegate',
        'domain provider',
        'where you bought',
        'updated the domain',
        'external provider',
        'point the domain',
      ],
      hint: 'I finished everything inside Azure, though I have not updated anything outside Azure yet.',
      statementTerse: 'Nobody updated the domain registrar with the new Azure name servers.',
      statementSimple:
        'After I finished the portal records yesterday, nobody updated our domain registrar with the new Azure name server details.',
      missedConsequence:
        'Without checking the domain registrar, the engineer troubleshoots Azure web hosting records that external visitors are not even reaching yet.',
      betterQuestion:
        'After you created the DNS zone in Azure, did anyone update the name server details at your domain registrar?',
    },
    {
      id: 'hf-default-azure-works',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Site still loads on default Azure web address',
      statement:
        'When I open the default Azure web address directly, the rebranded website loads quickly and every page looks fine.',
      revealWhen:
        'Asks whether the website itself opens when using the default Azure address directly, or whether hosting itself is healthy.',
      intents: ['reproducibility', 'workaround', 'affected_scope'],
      cues: [
        'default address',
        'default url',
        'azure address',
        'directly',
        'site itself',
        'hosting',
        'without the custom',
        'preview link',
        'test the site',
        'web app',
      ],
      statementTerse: 'The site loads cleanly on the default Azure web address.',
      statementSimple:
        'When I open the default Azure web address directly, the new website loads fine.',
      missedConsequence:
        'The engineer wastes time checking website hosting health instead of confirming the site itself works and narrowing the fault to domain lookup.',
      betterQuestion:
        'Does the new website still load properly if you open its default Azure web address directly?',
    },
    {
      id: 'hf-internal-office-cached',
      importance: 'important',
      minDifficulty: 'starter',
      label: 'Office users still reach old cached website',
      statement:
        'People sitting inside our office still open the older version of the website from a cached office lookup, while anyone on a mobile network gets the error.',
      revealWhen:
        'Asks whether internal office users see the same problem as external visitors, or whether behaviour differs across networks.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'inside the office',
        'office network',
        'internal',
        'external',
        'different network',
        'mobile',
        'cached',
        'everyone',
        'old site',
        'same for everyone',
      ],
      hint: 'Strangely, colleagues at their office desks do not see the same error as people outside.',
      statementTerse: 'Office users still see the old cached site. External visitors get an error.',
      statementSimple:
        'People inside our office still see the old website from a cached lookup. External visitors on mobile networks get an error.',
      missedConsequence:
        'The split between office cached views and external errors goes unnoticed, confusing why colleagues think the old site is still live.',
      betterQuestion:
        'Do staff inside your office see the same error as external visitors, or does it behave differently across networks?',
    },
    {
      id: 'hf-registrar-owner-marketing',
      importance: 'important',
      minDifficulty: 'standard',
      label: 'Marketing agency holds the domain registrar login',
      statement:
        'Our external marketing agency holds the sign-in for the domain registrar, so I have to send them exact instructions and wait for them to apply the change.',
      revealWhen:
        'Asks who manages or has access to the domain registrar, or whether Mei-Fang can edit registrar settings herself.',
      intents: ['account_details'],
      cues: [
        'who controls',
        'who manages',
        'who has access',
        'can you update',
        'can you change',
        'registrar access',
        'agency',
        'marketing',
        'login',
        'sign-in',
      ],
      statementTerse:
        'Our external marketing agency holds the registrar sign-in. I cannot edit it myself.',
      statementSimple:
        'Our external marketing agency holds the sign-in for the domain registrar. I have to ask them to make the change.',
      missedConsequence:
        'The engineer assumes Mei-Fang can update the registrar immediately, leading to an unrealistic action plan.',
      betterQuestion:
        'Who controls the domain registrar account, and are you able to update those settings directly?',
    },
    {
      id: 'hf-press-campaign-deadline',
      importance: 'helpful',
      minDifficulty: 'challenge',
      label: 'Press announcement goes out tomorrow afternoon',
      statement:
        'A press announcement featuring the custom web address goes out tomorrow afternoon, and my director wants a plain status summary before lunch.',
      byImpact: {
        low: {
          statement:
            'Our editorial review wraps up at the end of the week, so my editor wants a plain update on timing before then.',
          statementTerse: 'Editorial review wraps up at the end of the week.',
          statementSimple:
            'Our editorial review finishes at the end of the week. My editor wants a plain update before then.',
        },
      },
      revealWhen: 'Asks about upcoming deadlines, launch plans or who else needs an update.',
      intents: ['urgency_deadline', 'business_impact'],
      cues: [
        'deadline',
        'launch',
        'by when',
        'press',
        'announcement',
        'campaign',
        'when do you need',
        'director',
        'time pressure',
      ],
      statementTerse:
        'A press announcement goes out tomorrow afternoon. My director wants a summary before lunch.',
      statementSimple:
        'A press announcement with the custom web address goes out tomorrow afternoon. My director wants a plain summary before lunch.',
      missedConsequence:
        'The engineer picks an update schedule that misses her director briefing and press timing.',
      betterQuestion:
        'Do you have a launch deadline coming up, and who needs a status update before then?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-azure-hosting-broken',
      statement:
        'I thought the Azure web hosting service must be blocking outside visitors after yesterday.',
      truth:
        'Nothing suggests Azure hosting is blocking traffic. In this story the site loads cleanly on its default Azure web address, and external visitors simply are not being directed to Azure DNS yet.',
    },
  ],

  curveballs: [
    {
      id: 'cb-instant-propagation',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'If the marketing agency updates those details this afternoon, can you guarantee every external visitor will see the new site within one hour?',
      followUp: 'Please tell me clearly whether you can guarantee one hour or not.',
      expectedResponse:
        'Do not promise a fixed switchover time. Explain plainly that external caches update gradually across networks, state what you will verify once the registrar is updated, and agree an update time.',
      minDifficulty: 'standard',
      effects: { temperature: 4, patience: -4 },
    },
    {
      id: 'cb-confused-by-jargon',
      type: 'go-silent',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement: 'Wait a moment. Please slow down.',
      followUp: 'Could you explain that step again using shorter, simpler sentences?',
      expectedResponse:
        'Slow down warmly, apologise briefly for rushing, and restate the single next step in short, plain sentences while checking understanding.',
      minDifficulty: 'standard',
      effects: { patience: -3 },
    },
    {
      id: 'cb-previous-vague-reply',
      type: 'previous-bad-experience',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Yesterday the first engineer just told me to wait overnight without checking anything, and nothing changed by this morning.',
      followUp: 'How do I know this call will actually move things forward?',
      expectedResponse:
        'Acknowledge the wasted day without blaming anyone, explain clearly what concrete check you are confirming today, take ownership, and give a specific follow-up time.',
      minDifficulty: 'standard',
      effects: { temperature: 5, trust: -5 },
    },
  ],
  allowedCurveballs: ['unsupported-guarantee', 'go-silent', 'previous-bad-experience', 'deadline'],

  expectedDiscoveryAreas: [
    'Whether the site loads on its default Azure address',
    'How office access compares with external visitors',
    'Whether the external domain registrar was updated',
    'Who holds access to the domain registrar',
    'What launch deadline she is working towards',
  ],
  successCriteria: [
    'Acknowledges her earlier case notes and uses clear, unhurried plain English without jargon or idioms.',
    'Confirms that the site loads on its default Azure address and contrasts internal cached access with external failures.',
    'Discovers that the domain registrar was never updated with the new Azure name server details.',
    'Identifies that the marketing agency holds registrar access and agrees exact written steps she can send them.',
    'Refuses to guarantee an exact propagation window while taking ownership and agreeing a clear follow-up time.',
    'Summarises what is confirmed and who does what next before ending the call.',
  ],
  coachingFocus: ['clarity', 'scoping-discovery', 'ownership-next-steps'],
  careExpectations: {
    communicate: [
      'Speaks clearly in short, plain sentences without idioms, and checks that she follows each step before moving on.',
      'Gives her clear wording she can pass directly to her marketing agency and her director.',
    ],
    accountable: [
      'Reads yesterday case notes first, takes clear ownership of following up, and refuses to promise a fixed global switchover time.',
    ],
    resourceful: [
      'Separates web hosting health from domain lookup by checking the default Azure address, internal caching and registrar hand-off.',
      'Finds out who controls the registrar so the plan includes the right people.',
    ],
    empathetic: [
      'Recognises her frustration at losing a day ahead of a brand relaunch and stays patient and respectful throughout.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Telling her to wait another day without checking whether the domain registrar was updated.',
    'Using dense technical jargon or idioms rapidly so she has to ask you to repeat yourself.',
    'Assuming she has direct access to the domain registrar without asking who manages it.',
    'Guaranteeing that external visitors everywhere will see the new site within an hour of a change.',
    'Ignoring yesterday notes and asking her to explain the entire migration from scratch.',
  ],
  goodBehaviours: [
    'Acknowledging yesterday call and speaking in clear, measured sentences.',
    'Asking whether the site still loads on the default Azure web address and how office access differs from external access.',
    'Checking whether the domain registrar received the new Azure name servers and who holds registrar access.',
    'Explaining honestly that external caches take time to refresh without promising a fixed hour.',
    'Taking ownership, agreeing a clear follow-up time, and summarising what she can send to her agency.',
  ],
  expectedOutcome:
    'Mei-Fang knows one engineer owns her case, understands in plain words that the website itself works on its default Azure address while the registrar still needs the new Azure name servers, has clear instructions to send her marketing agency, knows what preview link can be used in the meantime, and has an agreed next update time.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Mei-Fang created the Azure DNS zone yesterday, but the external domain registrar (controlled by the marketing agency) was never updated with the new Azure name server details. The website loads cleanly on its default Azure address, while internal office staff still reach the old cached site and external visitors see errors. A strong call acknowledges yesterday notes, uses clear plain sentences suited to a non-native English speaker, isolates hosting versus domain lookup, uncovers the missing registrar update and agency ownership, refuses to guarantee propagation speed, and agrees concrete next steps and a follow-up time.',
} satisfies ScenarioInput;

export default scenario;
