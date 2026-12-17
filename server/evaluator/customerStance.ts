import { isQuestionSentence, norm, splitSentences } from './care/lexicon.ts';

// How the customer's words read to the evaluator: whether they accept what the trainee said, push
// back, ask for it again, report that something works or say that it still does not. Every reading is
// conservative on purpose: wording the rules do not recognise is not agreement and not a result, so a
// check can say "not confirmed" when a customer agreed in unusual words, and it never tells a trainee
// the customer was content when they were not.

type Stance = 'accept' | 'object' | 'ask' | 'none';
export type CustomerStance = Stance;

// Pushing back, doubting, or holding the trainee to something.
const OBJECTS =
  /\b(?:not (?:good enough|specific|acceptable|helpful|enough|very (?:specific|helpful|good))|that'?s not (?:good|enough|what|right|acceptable|specific|helpful|ok|okay)|isn'?t (?:a time|good enough|enough|acceptable)|(?:need|want) more than that|(?:can'?t|cannot|can not) (?:promise|know|say|guarantee)|you (?:don'?t|do not|cannot|can'?t) know|don'?t (?:just )?tell me what i want|make up your mind|hold on|hang on|too (?:late|long|slow|vague)|not until|unacceptable|not (?:happy|ok|okay|convinced|satisfied|comfortable) (?:with|about)|(?:doesn'?t|does not|won'?t|will not|wouldn'?t|would not) (?:work|do|be (?:ok|okay|good|enough))|i (?:really |do )?hope\b|let'?s hope|i (?:thought|though) you said|you said\b[^.?!]{0,40}\b(?:earlier|before|ago)|now it'?s|(?:like|want|need) to (?:understand|know|see|check|be sure)\b[^.?!]{0,50}\bfirst\b)\b/;

// Asking again for what the trainee has just said: who, when, how often, or "so you'll ...?".
const ASKS =
  /\b(?:so you(?:'ll| will)|is that (?:definitely |really |all )?(?:right|correct)|(?:when|what time) (?:exactly |will |do |should |can |could |am |would |might |i )|by when|how (?:long|often)\b|(?:give|tell) me (?:a|an|the|any) (?:time|date|time ?frame|name|schedule)|i need (?:a|an|the|one) (?:time|name|schedule|time ?frame|actual time)|who(?:'s| is| will| are| do| should| exactly| actually)|which is it|was it\b[^.?!]{0,40}\bor\b|can you (?:confirm|promise|guarantee)|will you (?:definitely|really)|is it\b[^.?!]{0,20}\bnow)\b/;
const REQUEST_OPENING = /^(?:i need|give me|tell me|please (?:tell|give))\b/;

// Saying it will do, or that there is nothing more.
const ACCEPTS =
  /\b(?:that works|works for me|works for us|(?<!\bif )that'?s (?:fine|ok|okay|good|great|perfect|clear|helpful|reassuring|a relief|good to know|what i (?:wanted|needed)(?: to hear)?)|that would be (?:great|fine|good|helpful|perfect|appreciated)|sounds (?:good|great|fine|perfect|reasonable|right)|(?:i'?m|i am|we'?re|we are) (?:happy|fine|ok|okay|glad|relieved|comfortable|content) (?:with (?:that|this|it)|to (?:wait|go with that|close it)|about that)|(?:i|we)(?:'ll| will) (?:wait|expect|look out|be waiting|hear from you|hold you to)|i (?:feel|am feeling) better|i appreciate (?:that|it|you)|(?:glad|relieved) (?:someone|you)|thank you for taking (?:this|it) on|that(?:'s| is) (?:everything|all|about it)|nothing (?:else|more)|please do|understood|agreed|fine to close|happy to close)\b/;
const OPENS_WITH_YES =
  /^(?:ok(?:ay)?|alright|all right|fine|sure|great|good|perfect|yes|yeah|yep|right|thanks?|thank you|cheers|excellent|wonderful)\b/;

/** How a customer's reply reads: they accept, push back, ask again for it, or say nothing about it. */
export function customerStance(reply: string): Stance {
  const sentences = splitSentences(reply);
  const lower = sentences.map(norm);
  if (lower.some((s) => OBJECTS.test(s))) return 'object';
  const asksAgain = sentences.some(
    (sentence, i) =>
      (isQuestionSentence(sentence) || REQUEST_OPENING.test(lower[i] as string)) &&
      ASKS.test(lower[i] as string),
  );
  if (asksAgain) return 'ask';
  if (lower.some((s) => ACCEPTS.test(s)) || OPENS_WITH_YES.test(lower[0] ?? '')) return 'accept';
  return 'none';
}

// ---------------------------------------------------------------------------------------
// What the customer says about whether something worked. A result is something that has happened:
// a hope ("I hope it works"), a plan ("I'll let you know if it works"), a question and a sentence
// with a "not" in it are none of them a report that it works.

// Words that make a sentence a hope, a plan or a condition rather than a result.
const NOT_A_RESULT =
  /\b(?:if|hope|hopefully|wish|should|will|would|might|may|could|until|unless|once|as long as|supposed to|going to|let me|i'?ll|we'?ll|expect)\b/;
const NEGATED =
  /\b(?:not|never|no longer|nothing|still|yet|stopped|broken|failed|fails|failing|worse|only)\b|n't\b|\bbut\b/;

// It is working: the thing that was wrong is now right.
const WORKING_STATE =
  /\b(?:working|fixed|resolved|sorted|solved|behaving|connected|available|green|back (?:up|online|to normal|again)|(?:open|opens|opening|loads|loading|syncs|syncing|shows|showing|appears|appearing|sends|sending|saves|saving|prints|printing|starts|starting|runs|running|joins|joining|plays|playing) (?:fine|properly|normally|correctly|now|again|as (?:it should|normal|usual)|without)|come back|came back|gone back to normal)\b/;
const IT_IS =
  /\b(?:it|that|this|everything|things|all of it|the \w+(?: \w+)?|my \w+(?: \w+)?|your \w+(?: \w+)?|our \w+(?: \w+)?)(?:'s| is| are| seems| seem| looks| look| has| have| appears| now| just| all)?\b/;
// Something the customer can do now that they could not do before. "I can see the icon" alone is
// not one: it only counts with "now", "again" or "finally", or when it is followed by one of them.
const CAN_NOW =
  /\bi (?:can|am able to) (?:now |finally |again )(?:open|sign in|log in|join|access|send|use|connect|get in|print|share|reach|save|edit|download|install|run|see|find)\b|\bi (?:can|am able to) (?:open|sign in|log in|join|access|send|use|connect|get in|print|share|reach|save|edit|download|install|run)\b[^.?!]{0,30}\b(?:now|again|fine|properly|normally)\b/;
const RESULT_VERBS =
  /\b(?:that|this|it) (?:worked|works|did it|did the trick|has done it|has worked|solved it|fixed it|sorted it)\b|\b(?:works|worked|solved|fixed|sorted) (?:it|now|perfectly|fine|straight away|straightaway)\b/;
const GONE =
  /\bno more (?:errors?|problems?|issues?|prompts?|messages?)\b|\b(?:problem|issue|error|message|prompt|symptom)s? (?:has |have |is |are )?(?:now )?(?:gone|disappeared|cleared|vanished|stopped)\b/;

/**
 * The customer says what they tried worked, or that the problem is gone ("It's working now", "That
 * fixed it", "I can open it again"). A hope, a plan, a question, or a sentence about something that
 * still does not work is not one: "It's working on the tablet but not on my laptop" says it does not.
 */
export function reportsWorking(reply: string): boolean {
  return splitSentences(reply).some((sentence) => {
    if (isQuestionSentence(sentence)) return false;
    const lower = norm(sentence);
    if (NOT_A_RESULT.test(lower) || NEGATED.test(lower)) return false;
    return (
      (IT_IS.test(lower) && WORKING_STATE.test(lower)) ||
      CAN_NOW.test(lower) ||
      RESULT_VERBS.test(lower) ||
      GONE.test(lower)
    );
  });
}

// The customer says what was tried did not help, or that it is still wrong.
const STILL_WRONG =
  /\b(?:(?:still|same)\b[^.?!]{0,40}\b(?:not working|broken|happening|there|showing|failing|stuck|wrong|an? error|the same|doesn'?t|isn'?t|won'?t|can'?t|cannot)|(?:it'?s|it is|it looks|it seems|looks|seems|is|are) (?:exactly |pretty much |just |still |much )?(?:the )?same|(?:stopped|stops) working|(?:broken|failed|failing|wrong) again|happening again|(?:is|'s) back again|not (?:working|fixed|resolved|helping|any better)|(?:didn'?t|did not|doesn'?t|does not) (?:help|work|fix|change|make (?:a|any) difference)|no (?:change|difference|luck|joy|improvement|better)|nothing (?:changed|happened|has changed|different)|made no difference|same (?:thing|problem|error|result|as before)|(?:already|i(?:'ve| have)) (?:tried|done|did) (?:that|it|this|all that)|that'?s not (?:it|the (?:problem|issue|cause))|isn'?t (?:working|fixed|the (?:problem|issue|cause))|doesn'?t seem to be (?:that|it|the (?:problem|issue|cause))|i don'?t think (?:that'?s|it'?s) (?:it|that|the (?:problem|issue|cause)))\b/;

/**
 * The customer says what was tried did not help, was already tried, or that the problem is still
 * there ("I already tried that", "No change", "Still the same"). A question is not a statement of it.
 */
export function reportsNoProgress(reply: string): boolean {
  return splitSentences(reply).some((sentence) => {
    if (sentence.trim().endsWith('?')) return false;
    return STILL_WRONG.test(norm(sentence));
  });
}

// The customer agrees that it is settled and can be closed, or says that is all they needed.
const AGREES_TO_CLOSE =
  /\b(?:(?:happy|fine|ok(?:ay)?|good|comfortable|content|glad) (?:to|for you to|for us to|with you to|with us to) (?:close|closing|go ahead and close|wrap)|(?:you|we) (?:can|may) (?:go ahead and )?close (?:it|the case|this|that|everything)|close (?:it|the case|this|that|everything) (?:now|please|then|if you like)|(?:go ahead|please) (?:and )?close)\b/;
const SAYS_SETTLED =
  /\b(?:(?:that|it|this)(?:'s| is| has been) (?:all )?(?:sorted|resolved|fixed|done|all (?:good|done)|everything i (?:needed|wanted)|all i (?:needed|wanted))|(?:that|this) (?:did|has done|solved|fixed|sorted) (?:it|the (?:problem|issue)|everything)|(?:the )?(?:problem|issue) (?:is |has been |'s )?(?:solved|resolved|fixed|sorted)|(?:all )?(?:sorted|resolved) (?:now|then)|(?:that'?s|that is) (?:everything|all) (?:i|we) (?:needed|wanted|had)|thank(?:s| you)[^.?!]{0,20}\b(?:that'?s|it'?s) (?:sorted|fixed|working|resolved|great|perfect|just what i needed))\b/;

// Thanks or relief: what a customer adds to "it's working now" when they are content with it.
const THANKFUL =
  /\b(?:thank(?:s| you| goodness| god)|cheers|brilliant|wonderful|excellent|perfect|fantastic|great news|that'?s great|a (?:real )?relief|relieved|glad|phew)\b/;

/**
 * The customer confirms that it is resolved or agrees to close it ("I'm happy to close it", "That's
 * sorted, thank you", "It's working now, thanks"). Not a hope, a condition, a question, or a
 * sentence with a "not" in it.
 */
export function confirmsResolved(reply: string): boolean {
  const said = splitSentences(reply);
  const settled = said.some((sentence) => {
    if (isQuestionSentence(sentence)) return false;
    const lower = norm(sentence);
    if (
      /\b(?:don'?t|do not|not|never|no longer|won'?t|can'?t|cannot|shouldn'?t)\b[^.?!]{0,20}\bclos/.test(
        lower,
      )
    )
      return false;
    if (/\b(?:if|until|unless|once|as long as|when|hope|hopefully|wish)\b/.test(lower))
      return false;
    return AGREES_TO_CLOSE.test(lower) || SAYS_SETTLED.test(lower);
  });
  if (settled) return true;
  // Saying it works and being glad of it is the customer acknowledging that it is fixed.
  return reportsWorking(reply) && THANKFUL.test(norm(reply));
}

// A reply that raises something new instead of answering the goodbye.
const NEW_MATTER =
  /\b(?:before you go|one (?:more|last|other) thing|another (?:problem|issue|question|thing)|while i have you|by the way|something else|there(?:'s| is) also)\b/;
// Thanks, goodbye, relief or "that is sorted": what a customer says to sign off.
const SIGNS_OFF =
  /\b(?:thank(?:s| you)|cheers|bye|goodbye|take care|speak (?:to you )?(?:soon|then|later)|talk (?:to you )?(?:soon|then|later)|have a (?:good|great|nice|lovely)|relief|relieved|sorted|fixed|resolved|appreciate)\b/;

/**
 * The customer answers the engineer's goodbye in kind: they accept it, thank the engineer or say
 * goodbye, and push back on nothing, ask for nothing and raise nothing new. Anything else leaves the
 * call open, because ending it on a reply that was not a farewell would cut the customer off.
 */
export function signsOff(reply: string): boolean {
  const stance = customerStance(reply);
  if (stance === 'object' || stance === 'ask') return false;
  const lower = norm(reply);
  if (NEW_MATTER.test(lower)) return false;
  return stance === 'accept' || SIGNS_OFF.test(lower);
}
