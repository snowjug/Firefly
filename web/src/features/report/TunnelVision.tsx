import { useMemo, type ReactNode } from 'react';
import type { CoachingReport } from '#shared/domain/report.ts';
import { Icon, Tag, VisuallyHidden, useReveal } from '../../design/index.ts';
import { WORDING_ABOUT } from './copy.ts';
import { useEvidence } from './evidence.tsx';
import { Field, InsufficientEvidence, Quote, Section, TurnQuote } from './parts.tsx';
import { stagger } from './reveal.ts';
import {
  KEPT_LABEL,
  SETTLED_LABEL,
  TUNNEL_FOOTNOTE,
  TUNNEL_PARTS,
  TUNNEL_VISION_ID,
  tunnelVisionView,
} from './tunnel-vision-model.ts';
import './tunnel.css';

/** A titled part of the section, with a sub-heading a screen reader can move between. */
function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rp-tunnel__part">
      <h3 className="rp-subtitle">{title}</h3>
      {children}
    </div>
  );
}

/**
 * When the trainee kept to one explanation after the call had given them reason to doubt it: the one
 * they chose, in their own words, where they settled on it and kept to it; why it did not hold (the
 * customer's replies that pointed the other way, or the plain fact that nothing in the call backed
 * it); the relevant alternatives they never explored; the check that would tell them apart; and a
 * better question for next time. It is told calmly, as coaching, and only drawn when the report found
 * the pattern: a short investigation that reaches decisive evidence is good practice, and nothing is
 * shown for it. Every quote of theirs is only shown where the transcript says it.
 */
export function TunnelVisionSection({ report }: { report: CoachingReport }) {
  const { turns } = useEvidence();
  const found = report.tunnelVision ?? null;
  const view = useMemo(() => (found ? tunnelVisionView(found, turns) : null), [found, turns]);
  const [body, reveal] = useReveal<HTMLDivElement>();
  if (!view) return null;
  return (
    <Section id={TUNNEL_VISION_ID} title="Tunnel vision" lead={view.lead}>
      <div className="rp-tunnel" ref={body} {...reveal} style={stagger(2)}>
        <Part title={TUNNEL_PARTS.chosen}>
          <Field label={SETTLED_LABEL}>
            {view.settled ? (
              <Quote quote={view.settled.quote} turnIndex={view.settled.turnIndex} />
            ) : (
              <InsufficientEvidence />
            )}
          </Field>
          {view.kept.length > 0 ? (
            <Field label={KEPT_LABEL}>
              <div className="rp-quotes">
                {view.kept.map((evidence) => (
                  <Quote
                    key={`${evidence.turnIndex}-${evidence.quote}`}
                    quote={evidence.quote}
                    turnIndex={evidence.turnIndex}
                  />
                ))}
              </div>
            </Field>
          ) : null}
        </Part>

        <Part title={TUNNEL_PARTS.why}>
          <p className="t-reading">{view.why.sentence}</p>
          {view.why.replies.length > 0 ? (
            <div className="rp-quotes">
              {view.why.replies.map((reply) => (
                <TurnQuote key={reply.index} turn={reply} />
              ))}
            </div>
          ) : null}
        </Part>

        <Part title={TUNNEL_PARTS.alternatives}>
          <ul className="rp-tunnel__alts" role="list">
            {view.alternatives.map((alternative) => (
              <li className="rp-tunnel__alt" key={alternative.factId}>
                <span className="rp-tunnel__alt-label">{alternative.label}</span>
                <Tag size="small">
                  <VisuallyHidden>Importance: </VisuallyHidden>
                  {alternative.word}
                </Tag>
              </li>
            ))}
          </ul>
        </Part>

        <Part title={TUNNEL_PARTS.check}>
          <p className="t-reading">{view.check}</p>
        </Part>

        <Part title={TUNNEL_PARTS.question}>
          <figure className="rp-tunnel__ask">
            <blockquote className="rp-tunnel__ask-text">
              <p className="t-quote">{`\u201c${view.betterQuestion}\u201d`}</p>
            </blockquote>
            <figcaption className="rp-tunnel__ask-note">{WORDING_ABOUT}</figcaption>
          </figure>
        </Part>
      </div>
      <p className="rp-tunnel__note">
        <Icon name="info" size={16} />
        <span>{TUNNEL_FOOTNOTE}</span>
      </p>
    </Section>
  );
}
