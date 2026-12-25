// Artwork, photos & music are served locally from public/media (fast, no external host)
export const ASSET_BASE = `${import.meta.env.BASE_URL}media`;

export const LOGO_URL = `${import.meta.env.BASE_URL}mk-logo.png`;

export const asset = (path: string) => `${ASSET_BASE}/${path}`;

export const MUSIC_URL = asset('music-lite.mp3');

export const TARGET_WEDDING_DATE = new Date('2027-02-16T19:00:00+05:30').getTime();

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
  caption?: string;
}

export const STORY_PHOTO: PhotoItem = {
  id: 'story',
  src: asset('photos/story.jpg'),
  alt: 'Mihir and Kajal',
  objectPosition: '50% 100%',
};

/** Only the story photo opens in the lightbox now that the "Our Moments" gallery is removed */
export const PHOTOS: PhotoItem[] = [STORY_PHOTO];

export const STORY_TEXT =
  "Somewhere between fate and our first ice-cream date, a beautiful story began. A few smiles and simple conversations slowly turned into something special. And now, with our families' love and blessings, we're ready to make it forever.";

export const VENUE = {
  name: 'Club Babylon',
  city: 'Ahmedabad',
  mapQuery: 'Club Babylon, Ahmedabad, Gujarat',
};

export const venueEmbedUrl = (query: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;

export type EventIconType =
  | 'kalash'
  | 'kashi'
  | 'rings'
  | 'mehendi'
  | 'mayra'
  | 'tilak'
  | 'haldi'
  | 'sangeet'
  | 'carnival'
  | 'varmala'
  | 'wedding'
  | 'reception';

export interface WeddingEvent {
  k: number;
  color: string;
  day: string;
  month: string;
  weekday: string;
  title: string;
  /** Leave '' until confirmed: the card shows "Time to be announced" */
  time: string;
  /** Hall or lawn inside the venue; hidden when '' */
  hall: string;
  /** Leave '' until confirmed: the card shows "Venue to be announced" */
  place: string;
  /** Optional dress code; hidden when '' */
  dress: string;
  /** Optional Google Maps link; when '' and a place is set, a search link is generated */
  mapUrl: string;
  artSrc: string;
  artSlot: string;
  artAspect: string;
  icon: EventIconType;
  phaseArcX: number | null;
  phaseSweep: 0 | 1;
}

export const mapSearchUrl = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

export const EVENTS: WeddingEvent[] = [
  {
    k: 0,
    color: '#ff9d5c',
    day: '15',
    month: 'FEB 2027',
    weekday: 'Monday',
    title: 'Ganesh Aavahan & Mandap Muhurat',
    time: '7:00\u00A0AM onwards',
    hall: 'Vegas Hall',
    place: 'Club Babylon',
    dress: '',
    mapUrl: mapSearchUrl(VENUE.mapQuery),
    artSrc: asset('art/ganesh.webp'),
    artSlot: 'fnArtGanesh',
    artAspect: '520 / 379',
    icon: 'kalash',
    phaseArcX: 10.4,
    phaseSweep: 0,
  },
  {
    k: 1,
    color: '#8fd0b0',
    day: '15',
    month: 'FEB 2027',
    weekday: 'Monday',
    title: 'Janoi & Kashi Yatra',
    time: '9:30\u00A0AM onwards',
    hall: 'Vegas Hall',
    place: 'Club Babylon',
    dress: '',
    mapUrl: mapSearchUrl(VENUE.mapQuery),
    artSrc: asset('art/orange-flowers.webp'),
    artSlot: 'fnArtOrange',
    artAspect: '76 / 120',
    icon: 'kashi',
    phaseArcX: 9.8,
    phaseSweep: 0,
  },
  {
    k: 2,
    color: '#f5c933',
    day: '15',
    month: 'FEB 2027',
    weekday: 'Monday',
    title: 'Mayra',
    time: '12:00\u00A0PM',
    hall: 'Manor Hall',
    place: 'Club Babylon',
    dress: '',
    mapUrl: mapSearchUrl(VENUE.mapQuery),
    artSrc: asset('art/urn-flowers.webp'),
    artSlot: 'fnArt3',
    artAspect: '33 / 120',
    icon: 'mayra',
    phaseArcX: 9.2,
    phaseSweep: 0,
  },
  {
    k: 3,
    color: '#c9a7ff',
    day: '15',
    month: 'FEB 2027',
    weekday: 'Monday',
    title: 'The Moonlit Soirée',
    time: 'Tilak / Engagement 6:00\u00A0PM\nSangeet 7:00\u00A0PM',
    hall: 'Florence Lawn',
    place: 'Club Babylon',
    dress: '',
    mapUrl: mapSearchUrl(VENUE.mapQuery),
    artSrc: asset('art/fern.webp'),
    artSlot: 'fnArt4',
    artAspect: '80 / 120',
    icon: 'sangeet',
    phaseArcX: 4,
    phaseSweep: 0,
  },
  {
    k: 4,
    color: '#f0a9bd',
    day: '16',
    month: 'FEB 2027',
    weekday: 'Tuesday',
    title: 'Merry-go-Madness',
    time: 'Carnival 9:30\u00A0AM\nHaldi 11:30\u00A0AM',
    hall: 'Pool Deck',
    place: 'Club Babylon',
    dress: '',
    mapUrl: mapSearchUrl(VENUE.mapQuery),
    artSrc: asset('art/red-flowers.webp'),
    artSlot: 'fnArt1',
    artAspect: '88 / 120',
    icon: 'carnival',
    phaseArcX: 4,
    phaseSweep: 1,
  },
  {
    k: 5,
    color: '#ff8a5c',
    day: '16',
    month: 'FEB 2027',
    weekday: 'Tuesday',
    title: 'The Sacred Vows',
    time: 'Jaan Prasthaan 5:00\u00A0PM\nVarmala and Reception 7:00\u00A0PM\nPheras 10:41\u00A0PM',
    hall: 'Glorious Garden',
    place: 'Club Babylon',
    dress: '',
    mapUrl: mapSearchUrl(VENUE.mapQuery),
    artSrc: asset('art/rose-tree-small.webp'),
    artSlot: 'fnArt5',
    artAspect: '85 / 120',
    icon: 'wedding',
    phaseArcX: null,
    phaseSweep: 0,
  },
];

/** RSVP / contact people for the closing panel */
export interface RsvpContact {
  name: string;
  phone: string;
}

export const RSVP_CONTACTS: RsvpContact[] = [
  { name: 'Manish Rachh', phone: '+91 99981 82980' },
  { name: 'Jignesh Rachh', phone: '+91 99876 00222' },
  { name: 'Hemant Rachh', phone: '+91 95941 11105' },
  { name: 'Sunay Rachh', phone: '+91 90990 40823' },
];

export interface ComplimentGroup {
  heading: string;
  names: string[];
}

/**
 * Groom-side (Rachh) invite.
 */
export const COMPLIMENT_GROUPS: ComplimentGroup[] = [
  {
    heading: 'Warm Regards',
    names: ['Rajeshwari Jignesh Rachh', 'Maitree Hemant Rachh'],
  },
  {
    heading: 'With Love From',
    names: ['Sunay Rachh', 'Samika Rachh', 'Yutika Rachh', 'Panav Rachh'],
  },
  {
    heading: 'Best Compliments',
    names: ['Rachh and Agarwal Family'],
  },
];

export interface FireflyConfig {
  left: string;
  top: string;
  t: string;
  dx: string;
  dy: string;
  delay: string;
}

export const BAND_A_FIREFLIES: FireflyConfig[] = [
  { left: '16%', top: '82%', t: '7.1s', dx: '-20px', dy: '-20px', delay: '-2.7s' },
  { left: '64%', top: '78%', t: '5.3s', dx: '26px', dy: '-28px', delay: '-1.4s' },
  { left: '28%', top: '54%', t: '6.4s', dx: '32px', dy: '-14px', delay: '-3.8s' },
  { left: '78%', top: '62%', t: '4.8s', dx: '-24px', dy: '-18px', delay: '-0.9s' },
  { left: '42%', top: '68%', t: '6.8s', dx: '18px', dy: '-34px', delay: '-4.2s' },
  { left: '12%', top: '44%', t: '5.9s', dx: '22px', dy: '12px', delay: '-2.1s' },
  { left: '84%', top: '48%', t: '7.3s', dx: '-30px', dy: '-10px', delay: '-5.1s' },
  { left: '53%', top: '86%', t: '4.6s', dx: '-14px', dy: '-26px', delay: '-1.7s' },
  { left: '34%', top: '75%', t: '6.1s', dx: '28px', dy: '-12px', delay: '-3.0s' },
  { left: '71%', top: '40%', t: '5.5s', dx: '-18px', dy: '14px', delay: '-4.6s' },
  { left: '22%', top: '65%', t: '7.5s', dx: '16px', dy: '-24px', delay: '-0.5s' },
  { left: '58%', top: '52%', t: '4.9s', dx: '-22px', dy: '-16px', delay: '-2.9s' },
  { left: '46%', top: '42%', t: '6.6s', dx: '14px', dy: '18px', delay: '-3.4s' },
  { left: '88%', top: '72%', t: '5.8s', dx: '-28px', dy: '-22px', delay: '-1.1s' },
];

export const BAND_B_FIREFLIES: FireflyConfig[] = [
  { left: '93%', top: '87%', t: '4.2s', dx: '-33px', dy: '0px', delay: '-4.4s' },
  { left: '66%', top: '52%', t: '6.4s', dx: '9px', dy: '-15px', delay: '-1.0s' },
  { left: '43%', top: '57%', t: '6.9s', dx: '40px', dy: '7px', delay: '-3.3s' },
  { left: '45%', top: '50%', t: '4.1s', dx: '-38px', dy: '-22px', delay: '-1.9s' },
  { left: '39%', top: '84%', t: '6.1s', dx: '5px', dy: '-36px', delay: '-0.1s' },
  { left: '34%', top: '43%', t: '6.0s', dx: '40px', dy: '-10px', delay: '-1.1s' },
  { left: '87%', top: '79%', t: '6.9s', dx: '33px', dy: '-4px', delay: '-4.7s' },
  { left: '36%', top: '89%', t: '7.8s', dx: '-27px', dy: '-5px', delay: '-4.3s' },
  { left: '46%', top: '64%', t: '6.0s', dx: '34px', dy: '-20px', delay: '-5.0s' },
  { left: '36%', top: '84%', t: '7.6s', dx: '-3px', dy: '-16px', delay: '-5.5s' },
  { left: '71%', top: '62%', t: '4.9s', dx: '-14px', dy: '-8px', delay: '-1.0s' },
  { left: '88%', top: '50%', t: '7.6s', dx: '-15px', dy: '7px', delay: '-4.2s' },
  { left: '50%', top: '63%', t: '6.6s', dx: '7px', dy: '-31px', delay: '-1.2s' },
  { left: '51%', top: '86%', t: '6.5s', dx: '-34px', dy: '-1px', delay: '-4.4s' },
];
