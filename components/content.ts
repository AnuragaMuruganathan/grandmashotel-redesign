export const BOOKING = 'https://www.e1-booking.com/booking/booking-page.php';
export const PROPERTY = 'grandmas-plus-hotel-legian';
export const OFFER_URL = `https://www.e1-booking.com/booking-page.php?id=${PROPERTY}&promo=specialoffer`;
export const WHATSAPP = 'https://wa.me/6287766208000';
export const MAP =
  'https://www.google.com/maps/dir/?api=1&destination=Grandmas+Plus+Hotel+Legian+Jl.+Sriwijaya+No.+368+Legian+Kuta+Bali';

export const NAV = [
  { id: 'stay', label: 'The hotel' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'comforts', label: 'Comforts' },
  { id: 'dining', label: 'Dining' },
  { id: 'spa', label: 'Spa' },
  { id: 'contact', label: 'Offer & contact' },
];

export const ROOMS = [
  {
    key: 'double',
    name: 'Cozy Double',
    size: 15,
    ground: '#8c1720',
    img: '/img/double-1200.webp',
    depth: '/img/double-depth.webp',
    pos: [0.4, 0.5] as [number, number],
    alt: 'Cozy Double Room with a white double bed and a carved red mural of volcanoes and a hot air balloon',
    copy: 'The sublime comfort of our signature Healthy Bed™ in a Cozy Double Room will invite you to recharge body and soul at the end of each day.',
  },
  {
    key: 'twin',
    name: 'Cozy Twin',
    size: 15,
    ground: '#17607d',
    img: '/img/twin-960.webp',
    depth: '/img/twin-depth.webp',
    pos: [0.55, 0.5] as [number, number],
    alt: 'Cozy Twin Room with two single beds and a blue mural of a fisherman on a bicycle',
    copy: 'If you plan to be out and about exploring Bali at your pace, our Cozy Twin Room is where you can lay your head and sleep well at the end of each action-packed day.',
  },
  {
    key: 'triple',
    name: 'Cozy Triple',
    size: 18,
    ground: '#1d5591',
    img: '/img/triple-1200.webp',
    depth: '/img/triple-depth.webp',
    pos: [0.55, 0.5] as [number, number],
    alt: 'Cozy Triple Room with a double bed, a single bed and a bright blue mural',
    copy: 'For a hassle-free accommodation option that sleeps one, two or three, our Cozy Triple Room is the ideal solution that won’t break your holiday budget.',
  },
];

export const COMFORTS: [string, string][] = [
  ['bed', 'Signature Healthy Bed™'],
  ['ac', 'Air conditioner'],
  ['wifi', 'Free WiFi'],
  ['tv', 'TV with international channels'],
  ['shower', 'Bathroom with shower'],
  ['kettle', 'Tea & coffee making facilities'],
  ['fridge', 'Refrigerator'],
  ['safe', 'Safety deposit box'],
  ['desk', 'Work station'],
  ['slippers', 'Slippers'],
  ['checkin', 'Check in 15.00 WITA'],
  ['checkout', 'Check out 12.00 WITA'],
  ['nosmoking', 'Non smoking rooms'],
  ['nobalcony', 'No balcony'],
  ['nopets', 'Pets are not allowed'],
  ['noparking', 'No parking area'],
];

export const HOTELS = [
  { name: 'Seminyak', x: 36.07, y: 11.96, img: 'seminyak', href: 'https://www.grandmashotel.com/new-seminyak' },
  { name: 'Legian', x: 55, y: 15.62, img: 'legian', href: '#top' },
  { name: 'Airport', x: 88.88, y: 12.11, img: 'airport', href: 'https://www.grandmashotel.com/airport' },
];

export const PLATES = [
  { img: 'table', w: 1600, sw: 800, h: 1067, pos: '50% 50%', cap: 'Breakfast for two', alt: 'A couple sharing breakfast at a wooden table, seen from above' },
  { img: 'breakfast', w: 1200, sw: 700, h: 800, pos: '72% 50%', cap: 'With a smile', alt: 'A waitress in a lime green uniform serving drinks in the courtyard' },
  { img: 'dragon', w: 1200, sw: 700, h: 800, pos: '50% 60%', cap: 'Dragon Magic', alt: 'Dragon Magic, a bright pink dragon fruit smoothie bowl with banana, granola and mulberries' },
  { img: 'served', w: 1200, sw: 700, h: 800, pos: '45% 50%', cap: 'Under the vines', alt: 'Guests being served at a long wooden table under hanging vines' },
];
