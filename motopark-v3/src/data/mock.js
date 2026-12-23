/* Placeholder data used while backend is offline.
   Real pages will swap these for calls against VITE_API_URL. */

export const categories = [
  {
    slug: 'helmets',
    title: 'Helmets',
    tagline: 'Head first, always.',
    description:
      'Full-face, modular and open-face lids from Axor, SMK and more — the one piece of gear you never cheap out on.',
    image:
      'https://images.unsplash.com/photo-1558980664-10e7170b5df9?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'riding-gear',
    title: 'Riding gear',
    tagline: 'Protection you forget you\u2019re wearing.',
    description:
      'Textile and mesh jackets, abrasion-rated denim, waterproof outer shells — built for the Indian climate, not a European one.',
    image:
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'luggage',
    title: 'Luggage',
    tagline: 'Pack like you planned it.',
    description:
      'SHAD top boxes, Viaterra tail bags, tank bags, and saddle stays. For the weekend run and the thousand-kilometre chase.',
    image:
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1600&q=80&auto=format&fit=crop',
  },
];

export const featuredProduct = {
  id: 'sonic-gp',
  brand: 'Axor',
  name: 'Sonic GP',
  tagline: 'Precision engineered for high-speed aerodynamic protection.',
  price: 12499,
  priceStrike: 14999,
  image:
    'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1600&q=80&auto=format&fit=crop',
  badges: ['NEW DROP', 'ISI + DOT'],
};

export const brands = [
  { slug: 'axor', name: 'Axor' },
  { slug: 'smk', name: 'SMK' },
  { slug: 'viaterra', name: 'Viaterra' },
  { slug: 'shad', name: 'SHAD' },
  { slug: 'mototorque', name: 'MotoTorque' },
  { slug: 'red-rooster', name: 'Red Rooster' },
];

export const products = [
  {
    id: 'axor-sonic-gp-black',
    brand: 'Axor',
    brandSlug: 'axor',
    category: 'helmets',
    name: 'Sonic GP',
    subtitle: 'Full-face racing lid',
    price: 12499,
    priceStrike: 14999,
    image:
      'https://images.unsplash.com/photo-1558980664-10e7170b5df9?w=1200&q=80&auto=format&fit=crop',
    badges: ['NEW'],
  },
  {
    id: 'smk-stellar-white',
    brand: 'SMK',
    brandSlug: 'smk',
    category: 'helmets',
    name: 'Stellar',
    subtitle: 'Modular touring helmet',
    price: 5499,
    image:
      'https://images.unsplash.com/photo-1600783486111-9dbd8f0e7f5f?w=1200&q=80&auto=format&fit=crop',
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
    image:
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&q=80&auto=format&fit=crop',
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
    image:
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1200&q=80&auto=format&fit=crop',
  },
  {
    id: 'viaterra-claw-tank',
    brand: 'Viaterra',
    brandSlug: 'viaterra',
    category: 'luggage',
    name: 'Claw Tank Bag',
    subtitle: 'Magnetic tank bag',
    price: 4299,
    image:
      'https://images.unsplash.com/photo-1600783486111-9dbd8f0e7f5f?w=1200&q=80&auto=format&fit=crop',
  },
  {
    id: 'axor-apex-lightning',
    brand: 'Axor',
    brandSlug: 'axor',
    category: 'helmets',
    name: 'Apex Lightning',
    subtitle: 'Full-face sport helmet',
    price: 4799,
    image:
      'https://images.unsplash.com/photo-1558980664-10e7170b5df9?w=1200&q=80&auto=format&fit=crop',
  },
];
