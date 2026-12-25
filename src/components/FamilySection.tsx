import { asset, LOGO_URL } from '../data/inviteData';
import { SmartImage } from './Skeletons';
import { WedsArrow } from './SvgSymbols';

export function FamilySection() {
  return (
    <section className="family rv" aria-label="The families">
      <div className="perch" data-art="parrot">
        <SmartImage src={asset('art/parrot.webp')} alt="" aspectRatio="74 / 151" variant="ghost" priority="low" />
      </div>
      <div className="peek" data-art="roseSmall">
        <SmartImage src={asset('art/rose-tree-small.webp')} alt="" aspectRatio="150 / 212" variant="ghost" priority="low" />
      </div>
      <div className="peek2" data-art="fern">
        <SmartImage src={asset('art/fern.webp')} alt="" aspectRatio="140 / 210" variant="ghost" priority="low" />
      </div>

      <div className="page">
        <img
          src={LOGO_URL}
          alt="Mihir & Kajal Wedding Crest"
          className="mk-crest-patra"
          width={112}
          height={128}
          loading="lazy"
          decoding="async"
        />
        <p className="patra-blessing patra-blessing-latin">
          || Shree Momai Matay Namah ||
          <br />
          || Shree Kshetrapal Daday Namah ||
          <br />
          || Jai Jalaram ||
        </p>
        <svg className="divider" aria-hidden="true">
          <use href="#div" />
        </svg>

        <p className="lead">
          You are cordially invited to the wedding ceremony of
        </p>

        <div className="person">
          <span className="who">Mihir</span>
          <span className="lineage">
            <span className="rel">G/so</span> Smt. Savitriben and Daulatrai Rachh
          </span>
          <span className="lineage">
            <span className="rel">S/o</span> Smt. Parul and Manish Rachh
          </span>
        </div>

        <div className="weds" aria-hidden="true">
          <WedsArrow />
          <span>&amp;</span>
          <WedsArrow mirrored />
        </div>

        <div className="person">
          <span className="who">Kajal</span>
          <span className="lineage">
            <span className="rel">G/do</span> Smt. Sarla Devi Ji and Shri Sitaram Ji Agarwal
          </span>
          <span className="lineage">
            <span className="rel">D/o</span> Smt. Kavita Ji and Shri Rajeev Ji Agarwal
          </span>
        </div>

        <svg className="divider" aria-hidden="true">
          <use href="#div" />
        </svg>
      </div>
    </section>
  );
}
