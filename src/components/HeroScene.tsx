import { useEffect, useRef, useState } from 'react';
import { asset } from '../data/inviteData';
import { HILLS_SVG, PALACE_SVG, TOWN_SVG } from '../data/sceneSvgs';
import { SmartImage } from './Skeletons';
import { ScrollChevron } from './SvgSymbols';

interface HeroSceneProps {
  playing: boolean;
}

/**
 * 195vh sticky parallax Hero scene:
 * layered Udaipur hills, town skyline, backlit palace, left/right chhatris,
 * botanical foregrounds (the marigold toran now hangs at the top of the page, see TopToran),
 * and two-stage animated copy.
 */
export function HeroScene({ playing }: HeroSceneProps) {
  // The hero now follows the Ganesh blessing, so write the names only once it scrolls into view
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -35% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      className={`hero scene${playing && inView ? ' play' : ''}`}
      id="hero"
      aria-label="Mihir and Kajal"
    >
      <div className="stage">
        <div className="mist" aria-hidden="true" />

        <div
          className="ly hills"
          data-art="hills"
          data-y="-3"
          data-s=".04"
          data-m="6"
          dangerouslySetInnerHTML={{ __html: HILLS_SVG }}
        />

        <div
          className="ly town"
          data-art="town"
          data-y="-2"
          data-s=".08"
          data-m="10"
          dangerouslySetInnerHTML={{ __html: TOWN_SVG }}
        />

        <div
          className="ly palace"
          data-art="palace"
          data-y="0"
          data-s=".1"
          data-m="16"
          dangerouslySetInnerHTML={{ __html: PALACE_SVG }}
        />

        <div className="ground" aria-hidden="true" />

        <div className="ly chL" data-art="chhatri" data-x="-26" data-s=".18" data-m="26">
          <SmartImage src={asset('art/chhatri.webp')} alt="" aspectRatio="766 / 997" priority="high" variant="ghost" />
        </div>

        <div className="ly chR" data-art="chhatri" data-x="26" data-s=".18" data-m="26">
          <SmartImage src={asset('art/chhatri.webp')} alt="" aspectRatio="766 / 997" priority="high" variant="ghost" />
        </div>

        <div className="ly fgL" data-art="bananaLotus" data-x="-34" data-s=".3" data-m="40">
          <div className="sway">
            <SmartImage src={asset('art/banana-lotus.webp')} alt="" aspectRatio="269 / 476" priority="high" variant="ghost" />
          </div>
        </div>

        <div className="ly fgR" data-art="birdOfParadise" data-x="34" data-s=".3" data-m="40">
          <SmartImage src={asset('art/bird-of-paradise.webp')} alt="" aspectRatio="244 / 378" priority="high" variant="ghost" />
        </div>

        <div className="txt hero-txt" data-y="-24" data-fade=".16,.36" data-m="8">
          <h1 className="names">
            <span className="w w1">Mihir</span>
            <span className="amp">&amp;</span>
            <span className="w w2">Kajal</span>
          </h1>
          <div className="cue">
            <span>Scroll</span>
            <ScrollChevron />
          </div>
        </div>

        <div className="txt hero-txt2" data-y="-16" data-m="8" style={{ opacity: 0 }}>
          <svg className="flourish" aria-hidden="true">
            <use href="#div" />
          </svg>
          <p className="lead tagline">
            Are getting married under the moon, and the celebration is incomplete without you.
          </p>
        </div>
      </div>
    </section>
  );
}
