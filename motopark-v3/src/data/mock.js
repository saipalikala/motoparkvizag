/* Placeholder data used while backend is offline.
   Real pages will swap these for calls against VITE_API_URL.
   Images live in motopark-v3/public and are reached via absolute paths like /products/foo.png */

export const categories = [
  {
    slug: 'helmets',
    title: 'Helmets',
    tagline: 'Head first, always.',
    description:
      'Full-face, modular and open-face lids from Axor, SMK, Vega and more — the one piece of gear you never cheap out on.',
    image: '/products/4.5helmet.1.png',
  },
  {
    slug: 'riding-gear',
    title: 'Riding gear',
    tagline: 'Protection you forget you\u2019re wearing.',
    description:
      'Textile and mesh jackets, abrasion-rated denim, waterproof outer shells — built for Indian weather, not European catalogues.',
    image: '/products/jacket.jpg',
  },
  {
    slug: 'luggage',
    title: 'Luggage',
    tagline: 'Pack like you planned it.',
    description:
      'SHAD top boxes, Viaterra tail bags, tank bags, saddle stays. For the weekend run and the thousand-kilometre chase.',
    image: '/products/topbox.jpg',
  },
];

export const featuredProduct = {
  id: 'axor-sonic-gp',
  brand: 'Axor',
  name: 'Sonic GP',
  tagline: 'Precision-engineered full-face lid built for high-speed aerodynamic protection.',
  price: 12499,
  priceStrike: 14999,
  image: '/products/4.5helmet.1.png',
  badges: ['NEW DROP', 'ISI'],
};

/* tone: 'dark' marks logos whose artwork is light-on-dark (or has a dark
   baked-in background), so their card gets a dark backdrop. The rest sit on
   a light card. Keeps the logo wall uniform on the light theme. */
export const brands = [
  { slug: 'axor', name: 'Axor', logo: '/brands/Axor.png', tone: 'dark' },
  { slug: 'smk', name: 'SMK', logo: '/brands/SMK.png', tone: 'light' },
  { slug: 'viaterra', name: 'Viaterra', logo: '/brands/VIATERRA.png', tone: 'dark' },
  { slug: 'shad', name: 'SHAD', logo: '/brands/shad.png', tone: 'dark' },
  { slug: 'mototorque', name: 'MotoTorque', logo: '/brands/MotoTorque.png', tone: 'light' },
  { slug: 'red-rooster', name: 'Red Rooster', logo: '/brands/REDROOSTER.jpg', tone: 'light' },
  { slug: 'ngk', name: 'NGK', logo: '/brands/NGK.png', tone: 'light' },
  { slug: 'kodra', name: 'Kodra', logo: '/brands/Kodra.png', tone: 'dark' },
];

export const products = [
  {
    id: 'axor-sonic-gp',
    brand: 'Axor',
    brandSlug: 'axor',
    category: 'helmets',
    name: 'Sonic GP',
    subtitle: 'Full-face racing lid',
    price: 12499,
    priceStrike: 14999,
    image: '/products/4.5helmet.1.png',
    badges: ['NEW'],
  },
  {
    id: 'axor-apex-lightning',
    brand: 'Axor',
    brandSlug: 'axor',
    category: 'helmets',
    name: 'Apex Lightning',
    subtitle: 'Full-face sport helmet',
    price: 4799,
    image: '/products/helmet.1.png',
  },
  {
    id: 'smk-stellar',
    brand: 'SMK',
    brandSlug: 'smk',
    category: 'helmets',
    name: 'Stellar',
    subtitle: 'Modular touring helmet',
    price: 5499,
    image: '/products/helmet.2.png',
  },
  {
    id: 'axor-street-xcvr',
    brand: 'Axor',
    brandSlug: 'axor',
    category: 'helmets',
    name: 'Street X',
    subtitle: 'Urban full-face',
    price: 3299,
    image: '/products/helmet.3.png',
  },
  {
    id: 'smk-typhoon',
    brand: 'SMK',
    brandSlug: 'smk',
    category: 'helmets',
    name: 'Typhoon',
    subtitle: 'Entry-level full-face',
    price: 2199,
    image: '/products/helmet.4.png',
  },
  {
    id: 'viaterra-fly-jacket',
    brand: 'Viaterra',
    brandSlug: 'viaterra',
    category: 'riding-gear',
    name: 'Fly Street Mesh',
    subtitle: 'Summer mesh riding jacket',
    price: 7999,
    priceStrike: 8999,
    image: '/products/jacket.jpg',
    badges: ['SUMMER'],
  },
  {
    id: 'shad-sh48',
    brand: 'SHAD',
    brandSlug: 'shad',
    category: 'luggage',
    name: 'SH48',
    subtitle: '48L top box',
    price: 11299,
    image: '/products/topbox.jpg',
  },
  {
    id: 'viaterra-claw-tank',
    brand: 'Viaterra',
    brandSlug: 'viaterra',
    category: 'luggage',
    name: 'Claw Tank Bag',
    subtitle: 'Magnetic tank bag',
    price: 4299,
    image: '/products/tankbag.jpg',
  },
];
