import { useMemo, useState } from 'react';
import type { CoachingReport } from '#shared/domain/report.ts';
import { Badge, Disclosure, Icon, VisuallyHidden, useReveal } from '../../design/index.ts';
import { useEvidence } from './evidence.tsx';
import {
  OUTCOME_ID,
  MISSING_TITLE,
  outcomeView,
  type CriterionView,
  type OutcomeGroupView,
} from './outcome-model.ts';
import { Quote, Section, TurnQuote } from './parts.tsx';
import { usePrinting } from './print.tsx';
import { stagger } from './reveal.ts';
import './outcome.css';

/**
 * One step of a checklist: what it is, whether it is done in words and an icon, what the evaluator
 * says about it and, behind "Show details", the words that show it: the trainee's own, only where the
 * transcript says them, and the customer's reply, whole. On paper the details are open.
 */
function Criterion({ step }: { step: CriterionView }) {
  const [open, setOpen] = useState(false);
  const printing = usePrinting();
  const expanded = open || printing;
  return (
    <li className={step.met ? 'rp-crit rp-crit--met' : 'rp-crit'}>
      <div className="rp-crit__line">
        <span className="rp-crit__label">{step.label}</span>
        <Badge
          tone={step.met ? 'success' : 'neutral'}
          icon={step.met ? 'check-circle' : 'minus'}
          size="small"
        >
          {step.word}
        </Badge>
      </div>
      {step.note ? <p className="rp-crit__note">{step.note}</p> : null}
      {step.hasDetails ? (
        <Disclosure
          appearance="inline"
          className="rp-crit__toggle"
          open={expanded}
          onOpenChange={() => setOpen(!open)}
          summary={
            <>
              {expanded ? 'Hide details' : 'Show details'}{' '}
              <VisuallyHidden>for {step.label}</VisuallyHidden>
            </>
          }
        >
          <div className="rp-crit__proof">
            {step.quotes.map((quote) => (
              <Quote
                key={`${quote.turnIndex}-${quote.quote}`}
                quote={quote.quote}
                turnIndex={quote.turnIndex}
              />
            ))}
            {step.reply ? <TurnQuote turn={step.reply} /> : null}
          </div>
        </Disclosure>
      ) : null}
    </li>
  );
}

/** A checklist with its title and how many of its steps are done, in words. */
function Checklist({ group, place }: { group: OutcomeGroupView; place: number }) {
  const [box, reveal] = useReveal<HTMLDivElement>();
  return (
    <div className="rp-outcome__group" ref={box} {...reveal} style={stagger(place)}>
      <div className="rp-outcome__titles">
        <h3 className="rp-subtitle">{group.title}</h3>
        <p className="rp-outcome__count">
          {group.met} of {group.criteria.length} done
        </p>
      </div>
      <ul className="rp-crits" role="list" aria-label={group.title}>
        {group.criteria.map((step) => (
          <Criterion key={step.id} step={step} />
        ))}
      </ul>
    </div>
  );
}

/**
 * How the call ended, in one calm block: the outcome as a badge (an icon and its words, in a tone
 * that is never a warning), the evaluator's sentence, and two short checklists, what it takes to
 * resolve the issue and what it takes to agree a next step, each step with the words that show it.
 * Being on the right track is not a fix, and a call that is not resolved says so, once. What stood
 * in the way is a plain list. A report saved before outcomes were read from the call has none of
 * this, and the part is left out of the page and of its navigation. It is coaching, not a grade.
 */
export function OutcomeSection({ report }: { report: CoachingReport }) {
  const { turns } = useEvidence();
  const outcome = report.outcome;
  const view = useMemo(() => (outcome ? outcomeView(outcome, turns) : null), [outcome, turns]);
  const [head, revealHead] = useReveal<HTMLDivElement>();
  const [missing, revealMissing] = useReveal<HTMLDivElement>();
  if (!view) return null;
  const { badge } = view;
  return (
    <Section id={OUTCOME_ID} title="Outcome">
      <div className="rp-outcome__head" ref={head} {...revealHead} style={stagger(1)}>
        <Badge tone={badge.tone} icon={badge.icon}>
          {badge.label}
        </Badge>
        <p className="rp-outcome__summary t-reading">{view.summary}</p>
        {view.reminder ? (
          <p className="rp-outcome__reminder">
            <Icon name="info" size={16} />
            <span>{view.reminder}</span>
          </p>
        ) : null}
      </div>
      {view.groups.length > 0 ? (
        <div className="rp-outcome__groups">
          {view.groups.map((group, index) => (
            <Checklist key={group.id} group={group} place={index + 2} />
          ))}
        </div>
      ) : null}
      {view.missing.length > 0 ? (
        <div className="rp-outcome__missing" ref={missing} {...revealMissing} style={stagger(4)}>
          <h3 className="rp-subtitle">{MISSING_TITLE}</h3>
          <ul className="rp-outcome__missing-list">
            {view.missing.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
