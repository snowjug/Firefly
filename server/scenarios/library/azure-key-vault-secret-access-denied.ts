import type { ScenarioInput } from '#shared/domain/scenario.ts';

// Standard high-impact follow-up scenario. Everything here is fictional: people, organisation and
// case. Azure is a real product, so the scenario describes only what the customer sees and was
// told, in everyday words.
//
// Root cause in the story (hidden from the trainee; plausible, never confirmed on the call):
// yesterday afternoon Datum Financial's platform team ran an infrastructure clean-up script that
// deleted and recreated the billing web application's managed identity, generating a brand-new
// identity object without re-granting secret-reading access on the production Azure Key Vault.
// Because the old vault permission still points to the removed identity, every secret lookup from
// the billing app is denied. The staging billing environment still reads its own Key Vault fine,
// and production vault access edits require formal security approval before being applied.
//
// Kwame is anxious, expert and terse on a follow-up call because live customer invoicing depends
// on the billing web application and nobody returned his earlier ticket. A strong call apologises
// cleanly for the delay, takes steady ownership, scopes staging versus production and recent
// automation/identity changes cleanly without blaming the platform team, uncovers the security
// approval requirement and any interim operational path, refuses unauthorised vault overrides,
// and agrees concrete next steps with a firm callback time.

const scenario = {
  id: 'azure-key-vault-secret-access-denied',
  version: 1,
  title: 'Billing app cannot read secrets from Azure Key Vault',
  shortTitle: 'Cannot read Key Vault secrets',
  listSummary:
    'A principal cloud engineer follows up after a billing app loses secret access to Azure Key Vault.',
  summary:
    'Sev B core follow-up call. Kwame Boateng, Principal Cloud Engineer at Datum Financial, follows up because a production billing web application can no longer read secrets from Azure Key Vault. He is anxious, highly technical and terse. Practise calm follow-up ownership, precise identity-vs-vault scoping, and change-approval coordination.',
  tags: ['sev b', 'core', 'azure', 'key vault', 'follow-up', 'permissions'],
  estimatedMinutes: 12,

  product: { id: 'azure', area: 'Key Vault' },
  caseReference: 'SIM-510044',
  grounding: {
    authoredOn: '2026-11-22',
    productFamily: 'azure',
    sourceCategories: ['author-experience'],
    behaviourCheck: 'not-checked',
    syntheticConfirmed: true,
    review: 'unreviewed',
  },

  issueType: 'permissions',
  impact: 'high',
  startingTemperature: 'anxious',
  proficiency: 'expert',
  style: 'terse',
  callStage: 'follow-up',
  difficulty: 'standard',

  persona: {
    name: 'Kwame Boateng',
    speaker: 'male',
    role: 'Principal Cloud Engineer',
    organisation: 'Datum Financial',
    background:
      'Kwame architected the cloud billing platform at Datum Financial and cares deeply about security audit trails and uptime for regulated financial systems. He understands Azure identities, Key Vault access controls and production governance thoroughly, and he is visibly tense because scheduled customer invoicing is stalled.',
    voice:
      'Measured, terse and anxious. Speaks in concise technical sentences, wants straight verification rather than guesses, and visibly steadies when an engineer owns the follow-up cleanly, asks sharp diagnostic questions and respects production security governance.',
  },
  environment: {
    details: [
      'Datum Financial runs a production billing web application in Azure that retrieves database and payment gateway secrets from Azure Key Vault at runtime.',
      'A separate staging environment mirrors the architecture with its own dedicated staging Key Vault.',
      'An internal platform engineering team runs periodic infrastructure clean-up automation across subscriptions.',
      'Production Key Vault permission changes are governed by an enterprise security approval workflow.',
    ],
  },
  affectedUsers: {
    low: { count: 3, summary: 'Three billing engineers testing failed startup runs on one node.' },
    medium: {
      count: 22,
      summary: 'Twenty-two billing operations staff unable to generate afternoon invoice batches.',
    },
    high: {
      count: 180,
      summary:
        'Billing operations plus automated invoice processing for thousands of financial clients.',
    },
  },
  customerObjective:
    'Confirm the exact reason the billing app lost Key Vault secret access and assemble the precise evidence needed to restore access cleanly under security governance.',
  customerExpectation:
    'An owner who takes charge of the follow-up, explains in plain words what evidence to present for approval, explores safe steps in the meantime, and states clearly when he will hear back.',
  desiredOutcome:
    'Kwame has a named owner, confirms the recreated managed identity mismatch against Key Vault access permissions, prepares the exact approval evidence for security, aligns on billing continuity in the meantime, and knows when he will hear back.',
  previousTroubleshooting: [
    'Kwame restarted the billing web application instances and confirmed the vault name and secret names in app configuration are unchanged.',
    'Kwame verified the Key Vault itself is reachable over the private network and has no soft-deleted secrets.',
  ],
  recentChanges: [
    'Kwame has not deployed any new billing application code or rotated secrets in the vault this week.',
  ],

  publicBrief: {
    issue: 'A billing web application can no longer read secrets from Azure Key Vault.',
    impact: {
      low: 'One billing worker node fails secret retrieval during a quiet maintenance window.',
      medium: 'Billing operations cannot trigger scheduled afternoon invoice batches.',
      high: 'Production billing and customer invoicing are halted right before settlement cut-off.',
    },
    objective:
      'Own the follow-up calmly, scope identity and vault permissions precisely, and align on governed next steps.',
    knownContext:
      'Kwame Boateng is Principal Cloud Engineer at Datum Financial. He is anxious, expert and terse.',
    previousContact:
      'Kwame opened this case earlier today after billing secret reads began failing. No engineer has contacted him yet.',
    environment:
      'Production Azure billing application reading secrets from Azure Key Vault. You cannot view his tenant on this call.',
  },
  brief: {
    situation:
      'A principal cloud engineer is following up because a production billing web application can no longer read secrets from Azure Key Vault. Regulated invoicing is at risk and he is anxious and terse.',
    goal: "Acknowledge the missed update calmly, take ownership, scope what still works and what changed around the app's identity without blame, respect security governance, and agree concrete next steps with a firm update time.",
    groundRules: [
      'The customer and organisation are fictional; the product is real.',
      'Ask questions to find out what you need; the customer will not volunteer everything.',
      "You cannot inspect or modify Datum Financial's Key Vault permissions in this practice call, so rely on what Kwame tells you.",
    ],
  },

  openingCore:
    'Our production billing web application can no longer read its secrets from Azure Key Vault, and invoicing is stalled.',
  impactVariants: {
    low: {
      summary:
        "We caught it on one worker before today's billing batch started, so we have a small buffer.",
      detail:
        'Three billing engineers are investigating before the afternoon run kicks off, so no client invoices have missed yet.',
      deadline: 'We need secret access restored before the late-afternoon batch.',
    },
    medium: {
      summary: "Twenty-two billing operations staff cannot trigger today's scheduled invoice runs.",
      detail:
        'Twenty-two billing coordinators are queued up unable to release afternoon client statements while the app fails secret startup reads.',
      deadline: 'Our billing operations lead needs an update within ninety minutes.',
    },
    high: {
      summary:
        'Production billing and automated client invoicing are completely halted right ahead of our regulated settlement cut-off.',
      detail:
        'Automated billing feeds for our commercial financial clients are stopped cold. If we miss the end-of-day settlement cut-off, finance has to file an operational incident report with risk leadership.',
      deadline: 'The regulated settlement window closes at five o clock today.',
    },
  },
  stageFrames: {
    'follow-up': {
      opening:
        'I logged a high-priority case earlier today because our billing app stopped reading Key Vault secrets, and nobody has called back yet. Settlement cut-off is getting close.',
      brief:
        'Kwame logged a high-priority case earlier today about Key Vault secret access denials on his billing app and has had no callback.',
    },
    escalated: {
      opening:
        'This is my second call about our production billing app losing Key Vault access, and we still do not have a single owner driving this with us.',
      brief:
        'Kwame is escalating after earlier contact left his high-impact Key Vault billing outage without clear ownership.',
    },
    closure: {
      opening:
        'Calling back on the Key Vault secret access case. Security approved the restored identity mapping and billing batches are running cleanly, so let us close out our notes.',
      brief:
        'Kwame expects confirmation that billing secret reads are verified and clear preventive notes before closing.',
    },
  },
  priorHistory: [
    {
      when: 'Earlier today',
      summary:
        'Kwame reported that the production billing web app began receiving access-denied rejections from Azure Key Vault.',
    },
    {
      when: 'Two hours ago',
      summary:
        'No engineer had contacted him yet while automated billing retries continued to fail.',
    },
  ],

  knownFacts: [
    {
      id: 'kf-vault-denied',
      text: 'Every secret read request from the billing app reaches the Key Vault endpoint and comes back immediately with a forbidden access-denied response.',
      intents: ['problem_description', 'error_message'],
      stages: ['first-contact', 'follow-up', 'escalated'],
      elaboration:
        'Connectivity over the private network is clean; the vault itself is rejecting the caller.',
      simple:
        'Every secret request reaches Key Vault and comes back immediately with an access-denied message.',
    },
    {
      id: 'kf-closure-running',
      text: 'After security granted secret-reading access to the new identity, the billing app booted cleanly and caught up on queued invoices.',
      intents: ['problem_description'],
      stages: ['closure'],
      simple:
        'Once security granted secret access to the new identity, the billing app started cleanly.',
    },
    {
      id: 'kf-tried-config',
      text: 'I restarted the app instances, confirmed the vault address and secret names are untouched, and verified the secrets are still active in the vault.',
      intents: ['already_tried'],
      simple:
        'I restarted the app, confirmed the vault and secret names did not change, and checked the secrets are still active.',
    },
    {
      id: 'kf-app-architecture',
      text: 'The billing app runs in Azure and uses an assigned cloud identity rather than stored passwords to authenticate to Key Vault.',
      intents: ['environment', 'account_details'],
      simple:
        'The billing app uses a cloud identity rather than stored passwords to connect to Key Vault.',
    },
    {
      id: 'kf-outcome',
      text: 'I want an accountable owner, exact root-cause verification so our security approver signs off fast, and a firm callback schedule.',
      intents: ['expected_outcome'],
      simple:
        'I want one owner, exact root-cause verification for our security approver, and a clear callback time.',
    },
  ],
  vagueFacts: [
    {
      id: 'vf-first-failure',
      intents: ['timing_onset'],
      text: "The failures started sometime yesterday evening, because yesterday afternoon's invoice run went out fine.",
      confirmedText:
        'Our telemetry shows the last successful secret fetch at four in the afternoon yesterday, and the first rejection right after six.',
    },
  ],
  checkableFacts: [
    {
      id: 'cf-vault-audit-caller',
      intents: ['error_message', 'account_details'],
      cues: [
        'caller',
        'object id',
        'principal',
        'vault log',
        'audit log',
        'access policy',
        'role assignment',
      ],
      checking: 'Checking the Key Vault diagnostic log right now.',
      text: 'The vault log shows the incoming caller identity does not match any active secret-reading assignment on the production vault.',
    },
  ],
  unknownFacts: [
    {
      id: 'uf-cleanup-script-scope',
      intents: ['affected_scope', 'recent_changes'],
      cues: ['other apps', 'which other', 'full script', 'other subscriptions'],
      text: "I do not have the full list of other subscriptions touched by the platform team's automation; I only own billing.",
      whoKnows: 'our platform engineering lead',
    },
    {
      id: 'uf-approver-queue',
      intents: ['urgency_deadline', 'account_details'],
      cues: ['how many tickets ahead', 'security queue', 'exact approval minute'],
      text: 'I cannot see where our emergency request sits in the security approval queue until we submit the exact evidence.',
      whoKnows: 'our security operations duty officer',
    },
  ],
  irrelevantFacts: [
    {
      id: 'if-quarterly-audit',
      text: 'We also just finished our annual payment-card compliance review last week, so security is extra strict right now.',
    },
    {
      id: 'if-office-move',
      text: 'Half the platform team is working remotely today because of train strikes.',
    },
  ],

  hiddenFacts: [
    {
      id: 'hf-identity-recreated-cleanup',
      importance: 'critical',
      label: 'Cleanup script recreated managed identity yesterday',
      knowledge: 'after-checking',
      checking:
        "Comparing the app's current managed identity record against yesterday's change feed now.",
      statement:
        "Found it — our platform team ran an infrastructure clean-up script yesterday afternoon that removed and recreated the billing app's managed identity, so it now has a brand-new identity without secret-reading access re-granted on the production vault.",
      partialStatement:
        'The platform team did run an automated infrastructure clean-up across our resource group yesterday afternoon.',
      revealWhen:
        "Asks whether anything changed on the application's managed identity, whether any automation or clean-up script ran yesterday, or whether the identity identifier matches the vault assignment.",
      intents: ['recent_changes', 'account_details'],
      partialIntents: ['environment'],
      cues: [
        'managed identity',
        'identity',
        'recreated',
        'script',
        'clean-up',
        'cleanup',
        'automation',
        'principal',
        'changed yesterday',
        'change',
        're-grant',
        'mismatch',
      ],
      hint: 'I just noticed the platform team ran a resource clean-up script in that resource group yesterday.',
      minDifficulty: 'starter',
      requiresImpactAck: true,
      statementTerse:
        "A platform clean-up script recreated the app's managed identity yesterday without re-granting secret-reading access on the vault.",
      statementSimple:
        'Our platform team ran a clean-up script yesterday that recreated the billing app managed identity without re-granting secret-reading access on the vault.',
      missedConsequence:
        'Without spotting that the managed identity was recreated under a fresh identifier, engineers chase network firewalls or secret corruption while the old orphaned vault permission sits unnoticed.',
      betterQuestion:
        "Did any recent deployment, clean-up script, or identity change recreate the app's managed identity, and does its current identity match what is granted on the vault?",
    },
    {
      id: 'hf-staging-vault-working',
      importance: 'important',
      label: 'Staging environment still reads its vault fine',
      statement:
        'Our staging billing application is still reading secrets from its own staging Key Vault completely normally today, with the exact same app code and configuration pattern.',
      revealWhen:
        'Asks whether other environments such as staging or test are affected, or whether only production fails.',
      intents: ['affected_scope', 'reproducibility'],
      cues: [
        'staging',
        'non-prod',
        'test environment',
        'other environments',
        'only production',
        'working fine',
        'compare',
        'same code',
      ],
      hint: 'Interestingly, this is not affecting every environment we run.',
      minDifficulty: 'starter',
      statementTerse:
        'Staging still reads its own Key Vault completely fine with the exact same app code.',
      statementSimple:
        'Our staging billing app still reads secrets from its own Key Vault completely fine using the same code.',
      missedConsequence:
        'Contrasting healthy staging against failing production immediately rules out an application code bug or tenant-wide outage.',
      betterQuestion:
        'Is your staging environment still able to read secrets from its own Key Vault normally?',
    },
    {
      id: 'hf-security-approval-required',
      importance: 'critical',
      label: 'Security approval required before production vault edits',
      statement:
        "Under Datum Financial's governance rules, I cannot simply grant the new identity access on the production Key Vault myself — our security operations officer has to approve any production vault permission edit after seeing a clear root-cause summary.",
      revealWhen:
        'Asks who can update permissions on the production Key Vault, what approval process is needed, or what is blocking applying the fix right away.',
      intents: ['account_details', 'urgency_deadline', 'expected_outcome'],
      cues: [
        'who can grant',
        'who can change',
        'approval',
        'security approval',
        'governance',
        'permission to edit',
        'apply the fix',
        'change control',
        'sign-off',
      ],
      hint: 'Even once we confirm the cause, production Key Vault permission changes are tightly controlled here.',
      minDifficulty: 'starter',
      statementTerse:
        'Production Key Vault permission edits require formal security approval backed by a clear root-cause summary.',
      statementSimple:
        'I cannot edit production Key Vault permissions myself. Security operations must approve the change once they have a clear root-cause summary.',
      missedConsequence:
        'Telling Kwame to grant vault access straight away ignores his security governance boundary instead of helping him assemble crisp approval evidence fast.',
      betterQuestion:
        'Are you able to update permissions on the production Key Vault directly, or do you need security approval first?',
    },
    {
      id: 'hf-manual-settlement-contingency',
      importance: 'helpful',
      label: 'Finance can hold routine batches during review',
      statement:
        'Finance operations can pause standard afternoon statements for two hours and hold only the critical settlement batch in queue, as long as I can give them an honest status and next callback window right now.',
      revealWhen:
        'Asks whether billing operations has any contingency or way to protect the critical settlement window in the meantime while security approval clears.',
      intents: ['workaround', 'business_impact'],
      cues: [
        'workaround',
        'work around',
        'in the meantime',
        'meantime',
        'contingency',
        'pause',
        'queue',
        'billing operations',
        'protect settlement',
      ],
      minDifficulty: 'standard',
      statementTerse:
        'Finance can pause routine statements and hold critical settlement in queue for two hours with an honest update.',
      statementSimple:
        'Finance can pause routine statements for two hours and hold the critical settlement batch in queue if I give them an honest update time.',
      missedConsequence:
        'Without surfacing the temporary holding buffer, anxiety stays sky-high while waiting for security approval.',
      betterQuestion:
        'Can billing operations pause routine statements or queue critical settlement in the meantime while security approval goes through?',
    },
  ],

  incorrectAssumptions: [
    {
      id: 'ia-key-vault-policy-corrupted',
      stages: ['first-contact', 'follow-up', 'escalated'],
      statement:
        'Because our application code and secrets did not change, I worried Azure Key Vault silently corrupted our production access policy.',
      truth:
        "In this story Key Vault is enforcing access accurately; the platform clean-up script recreated the app's managed identity yesterday, leaving the old vault grant orphaned while the new identity lacks secret-reading rights.",
    },
  ],

  curveballs: [
    {
      id: 'cb-emergency-override-request',
      type: 'unsupported-guarantee',
      trigger: { earliestTurn: 4, latestTurn: 8 },
      statement:
        'Given the settlement cut-off, can Microsoft support apply an emergency permission grant on our production Key Vault directly while we wait on our security officer?',
      followUp: 'Is there really no emergency bypass you can run from your side?',
      expectedResponse:
        'Explain calmly and firmly that Microsoft support never bypasses customer Key Vault access controls or governance; offer immediately to co-draft the exact concise root-cause evidence his security officer needs for rapid sign-off.',
      minDifficulty: 'standard',
      effects: { temperature: 4, trust: -4 },
    },
    {
      id: 'cb-settlement-cutoff-deadline',
      type: 'deadline',
      trigger: { earliestTurn: 5, latestTurn: 9 },
      statement:
        'Risk leadership just messaged asking if we will definitely clear the five o clock settlement window. Can I tell them we are guaranteed to be back up in time?',
      followUp: 'What can I honestly tell finance and risk right now?',
      expectedResponse:
        'Be honest that recovery timing depends on his internal security approval turnaround, avoid promising a guaranteed clearance time, give him the crisp verified root-cause statement plus the two-hour statement holding buffer, and commit to an exact follow-up check-in.',
      minDifficulty: 'standard',
      effects: { temperature: 5, patience: -4 },
    },
  ],
  allowedCurveballs: [
    'unsupported-guarantee',
    'deadline',
    'previous-bad-experience',
    'ask-manager',
  ],

  expectedDiscoveryAreas: [
    'Exact vault rejection versus network reachability',
    'Whether staging still reads its vault normally',
    'Recent clean-up scripts or managed identity changes',
    'Security approval needed for production vault edits',
    'Any holding buffer for billing in the meantime',
  ],
  successCriteria: [
    'Apologises calmly for the missed follow-up without excuses and takes clear personal ownership.',
    "Matches Kwame's terse, expert pace and focuses cleanly on identity-versus-vault evidence.",
    "Discovers that staging works fine, yesterday's platform clean-up script recreated the managed identity without re-granting secret access, and production edits require security approval.",
    'Respects security governance without promising an unauthorised override, and helps assemble crisp evidence for fast approval plus checks billing contingency in the meantime.',
    'Sets a realistic, specific callback time aligned with the security review and re-test.',
  ],
  coachingFocus: ['scoping-discovery', 'ownership-next-steps', 'clarity'],
  careExpectations: {
    communicate: [
      'Uses concise, peer-level technical clarity and summarises exact findings Kwame can paste straight into his security approval request.',
    ],
    accountable: [
      'Owns the missed callback cleanly, upholds Key Vault security boundaries honestly, avoids guaranteeing approval timing, and agrees a firm follow-up time.',
    ],
    resourceful: [
      'Compares production against staging, uncovers the recreated managed identity via change/audit checks, respects approval governance, and explores the billing holding buffer.',
    ],
    empathetic: [
      'Acknowledges the anxiety around regulated financial settlement cut-offs calmly and neutrally without blaming his platform team.',
    ],
  },
  cbcfBehaviours: [],
  poorApproaches: [
    'Ignoring the missed earlier callback or blaming ticket queues.',
    'Telling him to bypass security approval or suggesting storing raw passwords in app settings as a shortcut.',
    'Blaming the platform team for running the clean-up script instead of keeping the focus on clean evidence and recovery.',
    'Asking him to restart the app or re-verify vault URLs he already confirmed.',
  ],
  goodBehaviours: [
    'Apologising concisely for the delayed callback and stating clear ownership.',
    'Comparing staging against production and asking about recent clean-up automation or identity changes.',
    "Respecting Datum Financial's security approval boundary and offering a concise root-cause summary ready for the approver.",
    'Checking whether billing operations can hold routine statements while waiting, and agreeing a timed follow-up to verify secret reads.',
  ],
  expectedOutcome:
    'Kwame has a calm named owner, verified root-cause evidence showing the recreated managed identity mismatch for rapid security approval, an agreed temporary billing holding buffer in the meantime, and a firm callback time to verify recovery.',
  evaluatorNotes:
    'Root cause in the story (plausible, not confirmed on the call): a platform clean-up script yesterday recreated the billing app managed identity without re-granting secret-reading access on the production Key Vault. Staging still reads its own vault fine with identical code, and production vault permission edits require security approval. Kwame is anxious, expert and terse on a follow-up call. A strong call owns the missed callback cleanly, stays crisp and non-blaming, uncovers the recreated managed identity, staging contrast and approval requirement, refuses unauthorised overrides or unsafe credential shortcuts, helps package concise evidence for security, checks the billing holding buffer, and agrees a firm update time.',
} satisfies ScenarioInput;

export default scenario;
