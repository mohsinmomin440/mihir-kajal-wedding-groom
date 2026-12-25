import { STORY_PHOTO, STORY_TEXT } from '../data/inviteData';
import { SmartImage } from './Skeletons';

interface StorySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function StorySection({ onOpenLightbox }: StorySectionProps) {
  return (
    <section className="story rv" aria-label="Our story">
      <figure
        className="frame-arch story-photo"
        id="storyPhoto"
        data-photo="story"
        onClick={() => onOpenLightbox(0)}
      >
        <SmartImage
          src={STORY_PHOTO.src}
          alt={STORY_PHOTO.alt}
          style={{ objectPosition: STORY_PHOTO.objectPosition }}
          skeletonRounded="0px"
          priority="low"
        />
      </figure>

      <div className="panel story-note">
        <h2>Our Story</h2>
        <svg className="divider" aria-hidden="true">
          <use href="#div" />
        </svg>
        <p>
          {STORY_TEXT.split(/(ice-cream)/i).map((part, i) =>
            i % 2 === 1 ? (
              <span key={i} className="whitespace-nowrap">
                {part}
              </span>
            ) : (
              part
            )
          )}
        </p>
      </div>
    </section>
  );
}
