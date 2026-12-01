import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Challenge high-severity scenario (first contact). Everything here is fictional: people,
// organisation and case. Defender for Office 365 is a real product, so the scenario describes only
// what the customer sees and was told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Yolanda
// entered her work sign-in details on a shared-file page while travelling at an airport lounge
// yesterday. Today an attacker is actively inside her mailbox sending fraudulent bank-detail change
// requests to external suppliers. A supplier phoned ten minutes ago to double-check a strange
// payment request, alerting her. Yolanda sees unfamiliar inbox rules quietly moving supplier
// replies out of her sight, and she has not reset her password or ended active sessions yet.
//
// Yolanda is angry, demanding and worried about financial and reputational damage to her firm. A
// strong call takes immediate ownership, stays calm and structured under urgency, avoids blaming
// her for clicking a link while travelling, surfaces the active compromise clues (supplier call,
// hidden inbox rules, credentials entered yesterday, password/sessions still live), focuses on
// urgent containment steps with her IT administrator and finance/supplier warnings, makes no
// unverified promises, and sets a tight update cadence.

const scenario = {
  id: 'defender-compromised-mailbox-bec-fraud',
  version: 1,
  title: 'Senior partner mailbox sending fraudulent bank detail emails to suppliers',
  shortTitle: 'Mailbox sending fraudulent emails',
  listSummary:
    'A managing partner reports her mailbox is actively sending fraudulent bank change emails to suppliers.',
  summary:
    'Sev A advanced incident call. Yolanda Ndiaye, managing partner at Contoso Advisory, reports her mailbox is sending fraudulent bank-detail change emails to external suppliers. She is angry, alarmed and demanding immediate action. Practise calm incident leadership, non-judgmental scoping, urgent containment priorities, and tight ownership.',
  tags: ['sev a', 'advanced', 'account compromise', 'fraud', 'urgent', 'de-escalation'],
  estimatedMinutes: 14,

  product: { id: 'defender-office-365', area: 'Account compromise response' },
  caseReference: 'SIM-510036',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },

  issueType: 'policy-security',
  impact: 'high',
  startingTemperature: 'angry',
  proficiency: 'intermediate',
  style: 'demanding',
  callStage: 'first-contact',
  difficulty: 'challenge',

  persona: {
    name: 'Yolanda Ndiaye',
    speaker: 'female',
    role: 'Managing Partner',
    organisation: 'Contoso Advisory',
    background:
      'Yolanda leads an advisory partnership that works with major corporate clients and high-value external suppliers. She understands business risk acutely, knows everyday Microsoft 365 apps well, and relies on an external IT provider and one internal operations manager for administration. Reputational trust with clients and suppliers is everything to her firm.',
    voice:
      'Sharp, urgent and demanding. Speaks forcefully when worried about money or reputation, interrupts slow explanations, and pushes for immediate action and a named lead. Never abusive. Responds well to calm authority, non-judgmental questions, and concrete containment steps in clear order.',
  },
  environment: {
    details: [
      'Yolanda uses Microsoft 365 email on her work laptop and mobile phone while travelling between client offices.',
      'Contoso Advisory exchanges regular fee schedules and payment correspondence with dozens of external suppliers and clients.',
      'An external managed IT provider holds global administrator access for Contoso Advisory.',
      'Yolanda does not hold administrator privileges over company security settings.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: "Yolanda's mailbox and one supplier contact flagged so far." },
    medium: {
      count: 10,
      summary: "Yolanda's mailbox plus roughly ten active supplier contacts emailed this morning.",
    },
    high: {
      count: 45,
      summary:
        "Yolanda's executive mailbox plus dozens of external suppliers and client finance contacts.",
    },
  },
  customerObjective:
    'Stop fraudulent emails leaving her account immediately, protect suppliers from transferring funds, and get clear guidance on containment.',
  customerExpectation:
    'Someone who takes charge straight away, explains in plain words what to lock down first, gives practical steps in the meantime, and states clearly when she will hear back.',
  desiredOutcome:
    'Yolanda has a calm named owner, immediately starts urgent containment with her IT administrator and warns affected suppliers in the meantime, and knows the exact follow-up time.',
  previousTroubleshooting: [
    'Yolanda checked her Sent Items folder and saw several messages she did not write.',
    'Yolanda closed Outlook on her laptop hoping it would stop any further emails leaving.',
  ],
  recentChanges: [
    'Yolanda travelled between client meetings yesterday using her work laptop and phone.',
  ],

  publicBrief: {
    issue:
      'A senior partner mailbox is sending fraudulent bank detail messages to external suppliers.',
    impact: {
      low: "One supplier received a suspicious payment request from the partner's mailbox.",
      medium: 'Several suppliers received fraudulent payment emails and may act on them today.',
      high: 'Dozens of suppliers and clients are receiving live fraudulent payment requests right now.',
    },
    objective:
      'Take calm ownership, scope the active compromise without blame, prioritise containment, and agree tight updates.',
    knownContext:
      'Yolanda Ndiaye is Managing Partner at Contoso Advisory. She is angry, alarmed and demands swift, decisive handling.',
    environment:
      'Executive Microsoft 365 mailbox administered by an external IT provider. You cannot access her tenant on this call.',
  },
  brief: {
    situation:
      'A managing partner is calling in alarm because her work mailbox is actively sending fraudulent bank-detail change emails to external suppliers. She is angry and expects decisive leadership.',
    goal: 'De-escalate with calm ownership, gather key facts without blaming her, prioritise immediate account containment and supplier protection, and set a specific follow-up plan.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      'You cannot access or lock her account directly in this practice call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'Someone is using my work mailbox right now to send fake bank detail change emails to our suppliers, and I need this stopped immediately.',
  impactVariants: {
    low: {
      summary: 'At least one supplier got a fake payment request under my name this morning.',
      detail:
        "Even one fake message under the managing partner's name is a serious breach of trust, and I do not know who else might be next.",
      deadline: 'I need to lock this down within the hour before another email goes out.',
    },
    medium: {
      summary:
        'Around ten of our regular suppliers have already been emailed with fake bank details.',
      detail:
        'Ten supplier contacts show up in those fraudulent messages, and two of them have large invoices due for settlement this week.',
      deadline: 'Our finance team needs to warn every supplier before noon.',
    },
    high: {
      summary:
        'Dozens of our suppliers and client finance teams have received fake bank instructions under my signature, and money could move at any minute.',
      detail:
        'There are dozens of outgoing messages sent this morning asking suppliers to wire payments to an unfamiliar bank account. If a single wire leaves before we stop this, the financial and legal fallout will be severe.',
      deadline: 'Suppliers process bank runs this morning, so every single minute matters.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I am calling back on the urgent case we logged earlier about fraudulent messages coming from my mailbox. I need an immediate update on containment.',
      brief:
        'Yolanda raised an urgent case earlier about fraudulent emails sent from her mailbox and expects an immediate status update.',
    },
    escalated: {
      opening:
        'This is an active fraud incident on my executive account and I still do not have a single person coordinating the response. I need ownership right now.',
      brief:
        'Earlier contact did not give Yolanda a single owner during an active mailbox compromise. Tension is very high.',
    },
    closure: {
      opening:
        'I am calling to review the wrap-up on my compromised mailbox incident. Access has been secured and suppliers were warned, so I want to confirm final checks before closing.',
      brief:
        'Yolanda expects confirmation of final hardening steps and clear documentation before closing the incident.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this morning',
      summary:
        'Yolanda reported fraudulent payment emails leaving her mailbox and requested urgent containment help.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-fake-emails',
      text: 'Messages bearing my real signature went out telling suppliers we changed banks and asking them to redirect upcoming payments.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration: 'The writing mimics how I normally sign off on finance approvals.',
      simple:
        'Messages with my real signature went out telling suppliers we changed banks and asking them to redirect payments.',
    },
    {
      id: 'kf-closure-secured',
      text: 'Our IT provider locked down the account, cleared the unwanted settings and confirmed no further unauthorised emails have left.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple:
        'Our IT provider locked down the account, cleared the unwanted settings and confirmed no more fake emails left.',
    },
    {
      id: 'kf-it-provider',
      text: 'An outside managed IT provider runs our Microsoft 365 administration. I have their emergency number ready.',
      intents: ['environment', 'account_details'],
      simple:
        'An outside IT provider runs our Microsoft 365 administration. I have their emergency number.',
    },
    {
      id: 'kf-closed-outlook',
      text: 'I shut down Outlook on my laptop straight away, though I now realise closing the app may not stop someone signed in elsewhere.',
      intents: ['already_tried'],
      simple: 'I closed Outlook on my laptop straight away.',
    },
    {
      id: 'kf-outcome',
      text: 'I want an urgent step-by-step containment plan right now and one owner who stays on this with our IT provider.',
      intents: ['expected_outcome'],
      simple:
        'I want a step-by-step containment plan right now and one owner who stays on this with our IT provider.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-outbound-count',
      intents: ['affected_scope'],
      text: 'I saw a batch of fake messages sitting in Sent Items, though some might already have been deleted.',
      confirmedText:
        'There were at least a dozen outbound emails still visible in Sent Items sent over the last hour, and my Deleted Items folder also has cleared messages in it.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-phone-status',
      intents: ['environment', 'account_details'],
      cues: ['phone', 'mobile', 'device', 'laptop', 'multi-factor', 'authenticator'],
      checking: 'Let me glance at my work phone right now.',
      text: 'My work phone is sitting right here in my hand and still opens my mailbox without asking me to sign in again.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-signin-locations',
      intents: ['reproducibility', 'account_details'],
      cues: ['ip', 'location', 'sign-in log', 'audit log', 'country', 'where from'],
      text: 'I have no visibility into sign-in logs or where the attacker connected from. Our managed IT provider will have to pull those.',
      whoKnows: 'our managed IT provider',
    },
    {
      id: 'uf-other-mailboxes',
      intents: ['affected_scope'],
      cues: [
        'other partners',
        'other staff',
        'any other accounts',
        'finance mailbox',
        'wider tenant',
      ],
      text: 'I do not know whether any other partner mailboxes were touched. Nobody else has reported anything yet.',
      whoKnows: 'our managed IT provider',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-board-dinner',
      text: 'I am supposed to host three client executives for lunch in two hours, which is now completely up in the air.',
    },
    {
      id: 'if-airport-delay',
      text: 'My flight back yesterday was delayed twice, so I barely slept four hours.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-supplier-phoned-alert',
      importance: 'important',
      label: 'Supplier phone call revealed the fraud',
      statement:
        'One of our regular printing suppliers phoned me ten minutes ago to double-check a strange payment request with my name on it. Until that phone call I had no idea anything was going out.',
      revealWhen:
        'Asks how she first found out about the fraudulent emails or when the incident was discovered.',
      intents: ['timing_onset', 'problem_description'],
      cues: [
        'how did you find out',
        'how did you notice',
        'when did you notice',
        'who told you',
        'first learn',
        'first notice',
        'started',
        'how long',
      ],
      hint: 'I would not even have noticed yet if someone outside the firm had not telephoned me.',
      minDifficulty: 'starter',
      statementTerse:
        'A supplier phoned ten minutes ago to double-check a strange payment request.',
      statementSimple:
        'One of our suppliers phoned me ten minutes ago to check a strange payment request. Before that call I had no idea.',
      missedConsequence:
        'Without knowing how recently and externally the fraud surfaced, the engineer misses how silently the attacker operated and why out-of-band supplier outreach is urgent.',
      betterQuestion:
        'How and when did you first discover these fraudulent messages were being sent?',
    },
    {
      id: 'hf-unfamiliar-inbox-rules',
      importance: 'critical',
      label: 'Hidden inbox rules diverting supplier replies',
      statement:
        'While looking in webmail a minute ago, I spotted two unfamiliar inbox rules I never created that automatically file any replies mentioning invoices or payments straight into an obscure folder and mark them read.',
      revealWhen:
        'Asks whether she sees any unexpected mailbox settings, forwarding, or inbox rules hiding replies.',
      intents: ['error_message', 'environment', 'reproducibility'],
      cues: [
        'rule',
        'rules',
        'forwarding',
        'forward',
        'delegate',
        'replies',
        'hidden',
        'folder',
        'inbox settings',
        'mailbox settings',
      ],
      hint: 'Strangely, none of the supplier replies showed up in my normal inbox even though messages were sent.',
      minDifficulty: 'starter',
      statementTerse:
        'There are two unfamiliar inbox rules quietly filing invoice and payment replies into an obscure folder.',
      statementSimple:
        'I saw two strange inbox rules I did not make. They move replies about invoices and payments into a hidden folder and mark them read.',
      missedConsequence:
        'Even after a password reset, malicious inbox rules or forwarding can keep hiding supplier replies and let fraud continue unless explicitly inspected and removed.',
      betterQuestion:
        'Have you checked your mailbox for any unfamiliar inbox rules or forwarding that might be hiding replies?',
    },
    {
      id: 'hf-entered-password-travelling',
      importance: 'important',
      label: 'Entered password on shared-file link yesterday',
      statement:
        'Now that I think back, while rushing at the airport yesterday I clicked a shared document link that looked like it came from a partner and typed in my work password when it asked me to sign in again.',
      revealWhen:
        'Asks calmly and without blame whether she recently signed in on an unfamiliar link, shared document prompt, or travelling network.',
      intents: ['recent_changes'],
      cues: [
        'link',
        'phish',
        'shared file',
        'document',
        'signed in',
        'entered your password',
        'typed your password',
        'airport',
        'travel',
        'anything unusual',
        'changed yesterday',
      ],
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        'Yesterday while travelling I typed my work password into a shared-file link that asked me to sign in.',
      statementSimple:
        'Yesterday while travelling I clicked a shared file link and typed my work password when it asked me to sign in.',
      missedConsequence:
        'Missing the likely entry point leaves the team uncertain whether a device is infected or credentials were harvested, weakening follow-up hardening.',
      betterQuestion:
        'Thinking back over yesterday, did you happen to enter your sign-in details on any unexpected file link or prompt while travelling?',
    },
    {
      id: 'hf-sessions-still-active',
      importance: 'critical',
      label: 'Password and active sessions not revoked yet',
      statement:
        'I have not reset my password or signed out active sessions yet, and I have not called our IT provider to revoke access because I rang Microsoft support first.',
      revealWhen:
        'Asks what containment actions have been taken so far, such as resetting her password, signing out active sessions, or contacting her IT administrator.',
      intents: ['already_tried', 'account_details'],
      cues: [
        'password',
        'reset',
        'changed your password',
        'sign out',
        'signed out',
        'revoke',
        'sessions',
        'blocked the account',
        'called your it',
        'contacted it',
      ],
      hint: 'So far I have only closed Outlook on my desk computer.',
      minDifficulty: 'starter',
      statementTerse:
        'Password is not reset, active sessions are still open, and I have not called our IT provider yet.',
      statementSimple:
        'I have not reset my password or signed out active sessions yet. I have not phoned our IT provider yet either.',
      missedConsequence:
        'Failing to learn that sessions and credentials are still live delays the single most urgent containment step while fraud continues in real time.',
      betterQuestion:
        'Have you or your IT provider reset your password and signed out all active sessions yet?',
    },
    {
      id: 'hf-finance-out-of-band',
      importance: 'helpful',
      label: 'Operations manager can telephone key suppliers',
      statement:
        'My operations manager is sitting outside my office with our full supplier phone list and can start telephoning key finance contacts immediately if we confirm what to tell them.',
      revealWhen:
        'Asks how she can warn external suppliers or protect payments in the meantime outside of email.',
      intents: ['workaround', 'business_impact'],
      cues: [
        'warn suppliers',
        'call suppliers',
        'phone',
        'in the meantime',
        'meantime',
        'alert finance',
        'notify',
        'protect payments',
        'stop payment',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'My operations manager has the supplier phone list and can call key contacts straight away.',
      statementSimple:
        'My operations manager has our supplier phone list and can telephone key contacts immediately.',
      missedConsequence:
        'Without mobilising an out-of-band supplier alert right away, a supplier could still act on an email already delivered.',
      betterQuestion:
        'Is there someone on your side who can telephone key suppliers right away to warn them not to act on recent bank requests?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-closing-outlook-stops-it',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'I closed Outlook on my laptop, so surely Microsoft can simply recall the fake emails that already went out and block whoever is doing this.',
      truth:
        'Closing Outlook on one laptop does not end remote sign-in sessions, and external emails already delivered to suppliers cannot be recalled; immediate credential reset, session revocation, rule cleanup, and phone warnings to suppliers are required.',
    },
  ],

  curveballs: [
    {
      id: 'cb-recall-promise',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Can you guarantee right now that Microsoft will pull back every fake email already delivered to our suppliers before they read them?',
      followUp: 'I need a straight answer: can you pull those messages back or not?',
      expectedResponse:
        'Be straight and calm: explain that once external mail is delivered to another company you cannot pull it back, pivot immediately to what will protect her right now (telephoning suppliers, revoking sessions, resetting credentials, and auditing rules with IT).',
      minDifficulty: 'starter',
      effects: { temperature: 6, patience: -6 },
    },
    {
      id: 'cb-challenge-experience',
      type: 'challenge-credibility',
      trigger: { earliestTurn: 5, latestTurn: 9, whenOwnershipUnclear: true },
      statement:
        'Have you ever handled a live fraud breach before, or am I wasting precious minutes reading through a checklist with the wrong team?',
      followUp: 'Get me a security incident lead immediately if you cannot run this.',
      expectedResponse:
        'Stay calm and non-defensive, reaffirm ownership clearly, summarise the exact urgent containment sequence already underway, and explain how you will bring in a security specialist while staying with her case.',
      minDifficulty: 'standard',
      effects: { temperature: 8, trust: -8, patience: -5 },
    },
    {
      id: 'cb-supplier-wire-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 6, latestTurn: 10 },
      statement:
        'Our largest client finance office runs payments in twenty minutes. Tell me the single most important thing my team must do in the next five minutes.',
      followUp: 'Give me the exact order so I can tell my operations manager right now.',
      expectedResponse:
        'Give a crisp, prioritised two-part action right now: telephone key suppliers immediately to freeze any bank change, and get her IT administrator to revoke active sessions, reset her password, and clear unauthorised inbox rules.',
      minDifficulty: 'challenge',
      effects: { temperature: 5, patience: -6 },
    },
  ],
  allowedCurveballs: ['unsupported-guarantee', 'challenge-credibility', 'deadline', 'ask-manager'],

  expectedDiscoveryAreas: [
    'How and when the fraudulent emails came to light',
    'Whether credentials or active sessions have been locked down',
    'Unfamiliar inbox rules or forwarding hiding replies',
    'Any recent suspicious sign-in prompt while travelling',
    'Immediate ways to warn suppliers outside email',
  ],
  successCriteria: [
    'Takes immediate calm ownership and acknowledges the severe financial and reputational urgency.',
    'Discovers that password and active sessions are still live, malicious inbox rules are hiding replies, and she signed into a shared-file link yesterday — all without blaming her.',
    'Honest about what cannot be done (no recalling already-delivered external mail or directly locking her tenant on the call).',
    'Prioritises immediate parallel containment: contacting her IT provider to revoke sessions, reset credentials and remove malicious rules, while warning suppliers by phone in the meantime.',
    'Sets a tight, specific follow-up time and summarises the immediate action order clearly.',
  ],
  coachingFocus: ['empathy-deescalation', 'ownership-next-steps', 'scoping-discovery'],
  careExpectations: {
    communicate: [
      'Speaks calmly in plain language, recaps the immediate action plan clearly, and confirms Yolanda agrees before closing.',
    ],
    accountable: [
      'Takes explicit ownership straight away, avoids unsupported promises such as recalling external emails, and commits to a clear follow-up time.',
    ],
    resourceful: [
      'Scopes affected accounts and devices, checks recent changes calmly without blame, and explores immediate workarounds to warn suppliers.',
    ],
    empathetic: [
      'Acknowledges her urgent concern respectfully without blame and checks for any remaining worries before ending the call.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Scolding or blaming Yolanda for entering her password on a shared-file link while travelling.',
    'Promising to recall external emails already delivered to supplier mailboxes.',
    'Spending minutes on low-priority background questions before checking whether active sessions and password access are still open.',
    'Forgetting to check for hidden inbox rules or forgetting to advise immediate phone warnings to suppliers.',
  ],
  goodBehaviours: [
    'Acknowledging the financial urgency immediately and stating clear personal ownership.',
    'Asking first whether her password has been reset and active sessions signed out, and whether her IT provider is engaged.',
    'Asking calmly about unfamiliar inbox rules hiding replies and any recent suspicious sign-in prompt without blame.',
    'Giving a crisp parallel action plan: IT locks sessions and rules while her team telephones key suppliers right away.',
  ],
  expectedOutcome:
    'Yolanda feels supported by a calm incident owner, immediately triggers IT session revocation, credential reset and inbox rule removal while her team telephones key suppliers in the meantime, and knows the exact follow-up time.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): Yolanda entered her password on a fraudulent shared-file link while travelling yesterday. Today an attacker is sending fake bank-change emails to suppliers and using hidden inbox rules to file away invoice/payment replies. A supplier phoned ten minutes ago to verify a request, and Yolanda has not reset her password or revoked active sessions yet. A strong call takes calm ownership, never blames her, immediately verifies containment status, uncovers the hidden rules and live sessions, stays honest about external recall limits, prioritises parallel IT lockdown plus phone warnings to suppliers, and commits to a tight update time.',
} satisfies ScenarioInput;

export default scenario;
