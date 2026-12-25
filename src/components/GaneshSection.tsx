import { asset } from '../data/inviteData';
import { SmartImage } from './Skeletons';
import { ScrollChevron } from './SvgSymbols';

export function GaneshSection() {
  return (
    <section className="ganesh rv" aria-label="Blessings">
      <div className="g-art" data-art="ganesh">
        <SmartImage
          src={asset('art/ganesh.webp')}
          alt="Lord Ganesha on a decorated altar"
          aspectRatio="520 / 379"
          priority="high"
        />
      </div>
      <div className="panel">
        <p className="mantra" lang="hi">
          ॥ श्री गणेशाय नमः{' '}
          <span className="mantra-end">॥</span>
        </p>
        <svg className="divider" aria-hidden="true">
          <use href="#div" />
        </svg>
        <p className="lead blessing-line">
          With the blessings of Lord Ganesha and the elders,
        </p>
      </div>
      <div className="cue ganesh-cue">
        <span>Scroll</span>
        <ScrollChevron />
      </div>
    </section>
  );
}
