import { asset, COMPLIMENT_GROUPS, mapSearchUrl, VENUE, venueEmbedUrl } from '../data/inviteData';
import { SmartImage } from './Skeletons';

export function VenueSection() {
  return (
    <section className="venue-sec rv" aria-label="Venue">
      <div className="car px" data-art="car" data-x="-46">
        <SmartImage src={asset('art/car.webp')} alt="" aspectRatio="420 / 285" variant="ghost" priority="low" />
      </div>

      <div className="venue panel">
        <p className="eyebrow">Venue</p>
        <div className="place">{VENUE.name}</div>
        <p className="venue-city">{VENUE.city}</p>
        <p className="venue-date">15th &amp; 16th February 2027</p>
        <div className="venue-map">
          <iframe
            title={`Map showing ${VENUE.name}, ${VENUE.city}`}
            src={venueEmbedUrl(VENUE.mapQuery)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a
          className="btn ghost"
          href={mapSearchUrl(VENUE.mapQuery)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Directions
        </a>
      </div>
    </section>
  );
}

export function ComplimentsSection() {
  return (
    <section className="compliments-sec rv" aria-label="With warm regards">
      <div className="sprig" data-art="orangeFlowers">
        <SmartImage src={asset('art/orange-flowers.webp')} alt="" aspectRatio="140 / 221" variant="ghost" priority="low" />
      </div>

      <div className="panel">
        {COMPLIMENT_GROUPS.map((group, i) => (
          <div className="compliment-group" key={group.heading}>
            {i > 0 && (
              <svg className="divider" aria-hidden="true">
                <use href="#div" />
              </svg>
            )}
            <p className="eyebrow">{group.heading}</p>
            <ul className="compliments">
              {group.names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
