import { useEffect } from 'react';
import { cx, Icon, useAnnouncer } from '../../design/index.ts';
import { OUTCOME_CUE_LINE, type OutcomeCue as Cue } from './call-model.ts';
import './outcome.css';

/**
 * The cue of Guided practice once the call has an outcome: a calm line above the tips saying what was
 * reached and that the trainee may wrap up or keep going. It is not a live region, takes no focus and
 * asks for nothing; the polite announcer says it once, when it first appears (and again only if the
 * outcome changes). It is never red and never a score.
 */
export function OutcomeCue({ cue }: { cue: Cue }) {
  const announce = useAnnouncer();
  useEffect(() => {
    announce(`${cue.title}. ${OUTCOME_CUE_LINE}`);
  }, [announce, cue.title]);
  return (
    <div className={cx('cw-outcome', 'u-enter')} data-outcome={cue.outcome}>
      <Icon name="check-circle" size={20} className="cw-outcome__icon" />
      <div className="cw-outcome__copy">
        <p className="cw-outcome__title">{cue.title}</p>
        <p className="cw-outcome__line">{OUTCOME_CUE_LINE}</p>
      </div>
    </div>
  );
}
