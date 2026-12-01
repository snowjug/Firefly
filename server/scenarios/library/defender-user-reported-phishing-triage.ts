import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Starter scenario (first contact). Everything here is fictional: people, organisation and case.
// Defender for Office 365 is a real product, so the scenario describes only what the customer sees
// and was told, never how threat hunting or quarantine internals work.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call): Gemma
// did not click the link, download anything, or reply to the email; she stopped and called straight
// away. She noticed that while the display name showed her finance director, the sender address had
// a slightly misspelled company name. One newer colleague on the payroll desk already forwarded the
// message to another clerk asking whether it was genuine, though Gemma is not sure if anyone
// clicked the link yet. Gemma still has the email sitting in her inbox and has not used the
// report-message button because she worried about deleting evidence.
//
// Gemma is anxious, talkative and not technical. A strong call calms her warmly, praises her good
// instinct for stopping and calling, asks plain single-topic questions to check whether she clicked
// anything, what looked off about the sender, and whether colleagues received or forwarded it,
// gives simple immediate safety guidance in plain words, and agrees clear next steps with a time
// for when she will hear back.

const scenario = {
  id: 'defender-user-reported-phishing-triage',
  version: 1,
  title: 'Suspicious payroll email reported by finance staff',
  shortTitle: 'Suspicious payroll email reported',
  listSummary:
    'A payroll clerk reports a suspicious payroll-update email pretending to be from her finance director.',
  summary:
    "Gemma Aldridge is a payroll clerk at Munson's Pickles and Preserves calling on a Sev C case. She reports a suspicious payroll-update email pretending to be from her finance director and worries colleagues opened it. She is anxious and talkative. Practise calm reassurance, clear triage questions and plain next steps.",
  tags: ['phishing', 'defender', 'talkative customer', 'sev c', 'foundation', 'security triage'],
  estimatedMinutes: 9,

  product: { id: 'defender-office-365', area: 'Phishing and threat reporting' },
  caseReference: 'SIM-510033',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'microsoft-365',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },
  issueType: 'policy-security',
  impact: 'medium',
  startingTemperature: 'anxious',
  proficiency: 'novice',
  style: 'talkative',
  callStage: 'first-contact',
  difficulty: 'starter',

  persona: {
    name: 'Gemma Aldridge',
    speaker: 'female',
    role: 'Payroll Clerk',
    organisation: "Munson's Pickles and Preserves",
    background:
      "Gemma runs weekly and monthly wage files in the small finance office at Munson's Pickles and Preserves. She takes handling staff bank details very seriously and gets flustered when anything feels like a security scare. She is warm, chatty and not technical, and wants to make sure she does the exact right thing.",
    voice:
      'Anxious, earnest and talkative. Speaks quickly when worried, fills in background about the payroll desk and checks whether she is in trouble. Calms right down when praised for stopping to call, asked one plain question at a time and given clear, calm instructions.',
  },
  environment: {
    details: [
      "Munson's Pickles and Preserves uses Defender for Office 365 alongside Outlook for staff email.",
      'Gemma works on a four-person payroll desk inside the finance office.',
      'Payroll staff handle sensitive employee wage and bank-change requests every week.',
      'An external IT and security provider helps monitor reported threats for the company.',
    ],
  },
  affectedUsers: {
    low: { count: 1, summary: 'Gemma alone on the payroll desk as far as she knows.' },
    medium: {
      count: 4,
      summary: 'The four-person payroll desk who handle staff bank-change emails.',
    },
    high: {
      count: 22,
      summary: 'Twenty-two finance and HR staff across the head office before pay day.',
    },
  },
  customerObjective:
    'Make sure payroll data is safe, report the suspicious email properly, and warn anyone on her desk who needs to know in plain words.',
  customerExpectation:
    'Someone calm and reassuring who takes charge, explains in plain words what to do with the email in the meantime, and says when she will hear back.',
  desiredOutcome:
    'Gemma feels calm knowing she did the right thing by calling, understands in plain words how to report the message and warn her desk without forwarding it further, and knows when she will hear back.',
  previousTroubleshooting: [
    'Gemma checked with the finance director assistant at the next desk, who confirmed the director is in a factory meeting and sent no such request.',
  ],
  recentChanges: [
    'Gemma opened her morning inbox ten minutes ago and spotted the urgent payroll-update email near the top.',
  ],

  publicBrief: {
    issue:
      'A payroll clerk reports a suspicious payroll-update email pretending to be from her finance director.',
    impact: {
      low: 'One clerk spotted a suspicious payroll email and wants to know what to do safely.',
      medium: 'A four-person payroll desk may have received the suspicious email ahead of pay day.',
      high: 'Twenty-two finance and HR staff may have received the suspicious email right before pay run.',
    },
    objective:
      'Reassure her calmly, triage exposure with plain questions, give safe immediate steps, and agree updates.',
    knownContext:
      "Gemma Aldridge is a payroll clerk at Munson's Pickles and Preserves. She is anxious, talkative and not technical.",
    environment:
      'Outlook protected by Defender for Office 365 for a small food company finance office. You cannot see her mailbox on this call.',
  },
  brief: {
    situation:
      'A payroll clerk is calling in a fluster because she received a suspicious payroll-update email pretending to be from her finance director and worries colleagues may have opened it. She is anxious, talkative and not technical.',
    goal: 'Reassure her warmly, ask one plain triage question at a time to check whether anyone clicked or forwarded it, give clear safe immediate steps, and agree what happens next and when she will hear back.',
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask one simple question at a time; she will share more clearly when guided calmly.',
      'You cannot inspect her mailbox or company threat reports in this call, so rely on what she tells you.',
    ],
  },

  openingCore:
    'I just got a really suspicious email about a payroll bank update pretending to be from our finance director, and I am worried people here have opened it.',
  impactVariants: {
    low: {
      summary: 'I think only I saw it so far, yet I am terrified of doing the wrong thing with it.',
      detail:
        'Only my own inbox seems to have it right now, yet because it mentions staff payroll details my heart is racing.',
      deadline: 'No urgent pay run today, though I want it checked right away.',
    },
    medium: {
      summary: 'Four of us sit on the payroll desk and pay run preparation starts this afternoon.',
      detail:
        'There are four of us on the payroll desk handling bank details, and we are preparing this week pay run right now.',
      deadline: 'We start checking bank changes for payroll at two this afternoon.',
    },
    high: {
      summary:
        'Twenty-two finance and HR staff are in the office on pay day and I worry others got it.',
      detail:
        'Twenty-two people across finance and HR handle employee requests, and today is pay day when urgent finance requests fly around constantly.',
      deadline: 'Our final payroll transfer window closes at three this afternoon.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I rang earlier about that suspicious payroll email pretending to be from our finance director, and I have not heard what security found yet.',
      brief:
        'Gemma reported the suspicious payroll email earlier and is anxiously waiting for an update.',
    },
    escalated: {
      opening:
        'This is my second call about that fake finance director email, and I still have not had a clear update on whether our payroll team is safe.',
      brief:
        'Gemma is calling again because she has had no clear confirmation since reporting the suspicious payroll email.',
    },
    closure: {
      opening:
        'I am calling back about that suspicious payroll email. Security confirmed it was cleaned up, and I wanted to check if there is anything else I should do.',
      brief: 'The phishing report has been handled. Gemma wants reassurance and closure guidance.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier this morning',
      summary:
        'Gemma reported receiving a suspicious payroll-update email pretending to be from her finance director. A case was logged without follow-up.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-urgent-payroll-email',
      text: 'The email looks like it is from our finance director, asking me to open a link and confirm an urgent payroll bank-account update before lunch.',
      intents: ['problem_description', 'error_message'],
      elaboration:
        'It sounded pushy and urgent, which felt wrong straight away because our director never sends links like that.',
      simple:
        'The email pretends to be from our finance director and asks me to click a link for an urgent payroll update.',
    },
    {
      id: 'kf-checked-director-assistant',
      text: 'I leaned over to our finance director assistant and she confirmed the director is down on the factory floor and never sent anything.',
      intents: ['already_tried'],
      simple:
        'I checked with the director assistant, and she confirmed the director did not send it.',
    },
    {
      id: 'kf-arrived-morning',
      text: 'It dropped into my inbox about fifteen minutes ago.',
      intents: ['timing_onset'],
      simple: 'It arrived in my inbox about fifteen minutes ago.',
    },
    {
      id: 'kf-outcome',
      text: 'I want to make sure our payroll desk is safe, handle this email properly, and know when someone will update me.',
      intents: ['expected_outcome'],
      simple:
        'I want to keep payroll safe, handle the email properly, and know when you will call back.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-who-else-received',
      intents: ['affected_scope'],
      cues: ['who else', 'everyone', 'whole company', 'other departments', 'how many got'],
      text: 'I think at least a couple of people near me in finance might have got a similar message, though I have not gone round every desk yet.',
      confirmedText:
        'Two of us on the payroll desk definitely received it; I have not checked with the wider office yet.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-email-headers',
      intents: ['environment', 'error_message'],
      cues: ['headers', 'spf', 'dkim', 'dmarc', 'ip address', 'mail trace', 'message id'],
      text: 'I would not have the foggiest idea how to look at email headers or technical routing details.',
      whoKnows: 'our IT security support team',
    },
    {
      id: 'uf-link-destination',
      intents: ['error_message', 'reproducibility'],
      cues: ['where does the link go', 'url', 'website address', 'destination'],
      text: 'I did not hover over or copy the link address because I was afraid even touching it might open something bad.',
      whoKnows: 'our IT security team once reported',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-chutney-batch',
      text: 'We have a big seasonal chutney run going out to supermarkets this week, so the whole office smells faintly of vinegar today.',
    },
    {
      id: 'if-kettle',
      text: 'The break-room kettle packed in this morning as well, so nobody on the desk has even had a cup of tea yet.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-gemma-did-not-click',
      importance: 'critical',
      label: 'Gemma neither clicked the link nor replied',
      statement:
        'I definitely did not click the link, download anything, enter my password, or reply to it — I just read the preview, got a funny feeling, and rang you straight away.',
      partialStatement: 'I stopped as soon as it looked odd and picked up the phone.',
      revealWhen:
        'Asks whether Gemma clicked any links, opened attachments, entered credentials, or replied to the email.',
      intents: ['already_tried', 'business_impact', 'reproducibility'],
      partialIntents: ['problem_description'],
      cues: [
        'click',
        'clicked',
        'link',
        'reply',
        'replied',
        'attachment',
        'download',
        'password',
        'sign in',
        'open the link',
        'interact',
      ],
      hint: 'I kept my mouse well away from the button inside the message.',
      minDifficulty: 'starter',
      statementTerse: 'I did not click the link, download anything, enter a password, or reply.',
      statementSimple:
        'I did not click the link, open any file, type a password, or reply to the email.',
      missedConsequence:
        'Without confirming whether Gemma clicked or entered credentials, the engineer cannot assess immediate account compromise risk or reassure her.',
      betterQuestion:
        'Did you click the link, open any attachment, enter a password, or reply to that email?',
    },
    {
      id: 'hf-misspelled-sender',
      importance: 'important',
      label: 'Sender address showed a slightly misspelled company domain',
      statement:
        'What really caught my eye was the sender line — the display name looked like our finance director, yet the actual address had our company name slightly misspelled with an extra letter.',
      revealWhen:
        'Asks what made the email look suspicious, or what she noticed about the sender address or wording.',
      intents: ['error_message', 'problem_description'],
      cues: [
        'sender',
        'from address',
        'look suspicious',
        'looked odd',
        'catch your eye',
        'tip you off',
        'spelled',
        'misspelled',
        'display name',
        'address',
        'why suspicious',
      ],
      hint: 'Something in the sender line did not look quite right when I squinted at it.',
      minDifficulty: 'starter',
      statementTerse:
        'The display name matched our director, yet the sender address had our company name slightly misspelled.',
      statementSimple:
        'The name looked like our finance director, yet the sender address had our company name slightly misspelled.',
      missedConsequence:
        'A key lookalike-domain indicator is missed, slowing down security triage and blocking rules.',
      betterQuestion:
        'What stood out about the email or the sender address that made you think it was suspicious?',
    },
    {
      id: 'hf-colleague-forwarded',
      importance: 'important',
      label: 'A newer payroll clerk already forwarded the message',
      statement:
        'One of our newer clerks on the payroll desk got the same email and already forwarded it across to another colleague asking if it was genuine — I do not know yet whether either of them clicked the link.',
      byImpact: {
        low: {
          statement:
            'Actually, our newer clerk on the desk saw it on my screen and asked if she should check her inbox, though she has not forwarded it anywhere yet.',
          statementTerse: 'A newer clerk noticed it too, though nobody has forwarded it.',
          statementSimple:
            'A newer colleague asked about it too, though nobody has forwarded the email.',
        },
        high: {
          statement:
            'One of our newer clerks on the payroll desk already forwarded the message to the wider finance and HR group asking if it was genuine, so several people may be looking at it right now.',
          statementTerse:
            'A newer payroll clerk forwarded the email to the wider finance and HR group asking if it was genuine.',
          statementSimple:
            'A newer payroll clerk forwarded the email to the whole finance and HR group asking if it was real.',
        },
      },
      revealWhen:
        'Asks whether any colleagues received, opened, clicked, or forwarded the suspicious email.',
      intents: ['affected_scope', 'business_impact'],
      cues: [
        'colleague',
        'anyone else',
        'other people',
        'forwarded',
        'forward',
        'opened it',
        'clicked it',
        'team',
        'payroll desk',
        'shared it',
      ],
      minDifficulty: 'starter',
      statementTerse:
        'A newer payroll clerk forwarded the email to another colleague asking if it was genuine, and I do not know if they clicked.',
      statementSimple:
        'A newer colleague on the payroll desk forwarded the email to another clerk to ask if it was real, and I do not know if anyone clicked.',
      missedConsequence:
        'The engineer thinks exposure is limited to Gemma and misses checking the colleague who forwarded the suspicious email.',
      betterQuestion:
        'Has anyone else on your desk received, forwarded, or clicked anything in that email?',
    },
    {
      id: 'hf-report-button-unused',
      importance: 'helpful',
      label: 'Email is still sitting unreported in her inbox',
      statement:
        'The email is still sitting right there in my inbox — I have not clicked the report button or deleted it yet because I did not want to wipe away any clues before speaking to you.',
      revealWhen:
        'Asks where the email is now, or whether she has already reported or deleted it in Outlook.',
      intents: ['already_tried', 'environment'],
      cues: [
        'report',
        'reported',
        'report button',
        'report phishing',
        'deleted',
        'still in your inbox',
        'where is the email',
        'done with the email',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'The email is still in my inbox; I have not used the report button or deleted it yet.',
      statementSimple:
        'The email is still sitting in my inbox because I have not reported or deleted it yet.',
      missedConsequence:
        'Gemma leaves the suspicious message sitting unsubmitted instead of reporting it cleanly for security review.',
      betterQuestion:
        'Is the email still sitting in your inbox, and have you used the report option in Outlook yet?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-preview-infects-pc',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Just opening the email to read it means my computer might already be hacked, does it not? Should I pull the plug out of the wall right now?',
      truth:
        'Reading a plain email without clicking links, opening attachments or entering credentials does not mean she is in trouble, and pulling the plug is unnecessary. Reporting it cleanly and checking whether the colleague who forwarded it clicked anything are the sensible next steps.',
    },
  ],

  curveballs: [
    {
      id: 'cb-worried-in-trouble',
      type: 'go-silent',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement: 'Oh dear... am I going to get into trouble for even opening it?',
      followUp: 'Please just tell me straight what I should do first so nobody gets hurt.',
      expectedResponse:
        'Reassure her warmly that she did the exact right thing by stopping and calling, and give one calm, plain next step.',
      minDifficulty: 'starter',
      effects: { temperature: 2, patience: -2 },
    },
    {
      id: 'cb-payroll-afternoon-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'We have to start checking real payroll bank changes at two o-clock. How do we know it is safe to carry on?',
      followUp: 'Can you promise our inbox is completely clean before two?',
      expectedResponse:
        'Acknowledge the payroll run calmly, avoid guaranteeing every mailbox is clean before security reviews it, give practical safe checks (do not forward or click; confirm urgent bank changes by voice), and agree a firm update time.',
      minDifficulty: 'standard',
      effects: { temperature: 4, patience: -4 },
    },
  ],
  allowedCurveballs: ['go-silent', 'deadline', 'unsupported-guarantee'],

  expectedDiscoveryAreas: [
    'Whether Gemma clicked, downloaded, or replied',
    'What looked unusual about the sender',
    'Whether colleagues received or forwarded it',
    'Whether the message has been reported yet',
    'Safe immediate actions for the payroll desk',
  ],
  successCriteria: [
    'Reassures Gemma warmly and praises her good judgement for stopping and calling instead of clicking.',
    'Confirms clearly that Gemma did not click the link, open attachments, or enter passwords.',
    'Uncovers the misspelled sender clue and the newer colleague who forwarded the message.',
    'Gives clear, plain immediate guidance: report the email via the Outlook report option, do not forward it further, and check gently whether the colleague clicked anything.',
    'Takes ownership of passing the triage details to security and agrees a specific time for the next update without making blanket safety guarantees.',
  ],
  coachingFocus: ['empathy-deescalation', 'scoping-discovery', 'clarity'],
  careExpectations: {
    communicate: [
      'Uses calm, everyday words with no security jargon and summarises the agreed next steps clearly before closing.',
    ],
    accountable: [
      'Takes ownership of logging the triage details for security review and agrees when Gemma will hear back.',
    ],
    resourceful: [
      'Scopes whether Gemma clicked anything and whether colleagues received or forwarded the email.',
    ],
    empathetic: [
      'Acknowledges her worry warmly, stays respectful, and checks whether she has any remaining concerns before closing.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Using intimidating security jargon like "credential harvesting", "lookalike SPF fail" or "lateral phishing" without explaining.',
    'Telling her to yank the power cord out or scolding her colleague for forwarding the email.',
    'Forgetting to check whether Gemma or any colleague clicked the link or entered passwords.',
    'Promising the whole company is completely safe before security investigates.',
    'Ending without telling her how to report the message safely or when she will hear back.',
  ],
  goodBehaviours: [
    'Reassuring her straight away that she did the right thing by stopping and calling.',
    'Asking calmly whether she clicked any links, opened attachments, or typed a password.',
    'Asking what looked off about the sender and whether anyone else received or forwarded it.',
    'Giving plain immediate advice: use the Outlook report button, do not forward it further, and check calmly with the colleague who forwarded it.',
    'Summarising next steps and agreeing an exact time for the next update.',
  ],
  expectedOutcome:
    'Gemma feels reassured and calm, knows in plain words how to report the message safely without forwarding it further, will gently check whether the newer colleague clicked anything, and knows when she will hear back from support.',
  evaluatorNotes:
    'Root cause (plausible, not confirmed on call): Gemma received a phishing email impersonating her finance director with a slightly misspelled sender address. Gemma did not click the link or reply, and left the email unreported in her inbox so she would not delete clues. A newer payroll colleague already forwarded the email asking if it was genuine. Gemma is anxious, talkative and novice. A strong call calms her warmly, praises stopping to call, confirms no click/password entry by Gemma, uncovers the misspelled sender and forwarded colleague, gives plain safe steps (report cleanly, do not forward, check if colleague clicked), avoids sweeping guarantees, and agrees a callback time.',
} satisfies ScenarioInput;

export default scenario;
