import { useEffect, useState } from 'react';
import { TORAN_SVG } from '../data/sceneSvgs';

/**
 * Marigold toran hung across the very top of the invite, above the Ganesh blessing.
 * One garland on mobile, two side by side on wider screens.
 */
export function TopToran() {
  const [wideToran, setWideToran] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 720px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 720px)');
    const onChange = () => setWideToran(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="toran top-toran" aria-hidden="true">
      <div data-art="toran" dangerouslySetInnerHTML={{ __html: TORAN_SVG }} />
      {wideToran && <div data-art="toran" dangerouslySetInnerHTML={{ __html: TORAN_SVG }} />}
    </div>
  );
}
