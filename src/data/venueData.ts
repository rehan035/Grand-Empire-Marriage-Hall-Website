export const VENUE_INFO = {
  name: 'Grand Empire Marquee',
  altName: 'Grand Empire Hall',
  address: '88/3 Tufail Road, Saddar Roundabout, Saddar Cantt, Lahore',
  neighborhood: 'Old Officers Colony',
  shortLocation: 'Saddar Roundabout, Saddar Cantt, Lahore',
  phoneDisplay: '0321-5555067',
  phoneHref: 'tel:03215555067',
  whatsappNumber: '923215555067',
  mapsUrl: 'https://maps.app.goo.gl/m3y6jjAgw22d9Hb4A',
  googleRating: '4.3 / 5 (1,402 reviews)',
  googleRatingShort: '4.3 ★ · 1,402 Google reviews',
  capacity: '200+ Guests',
  visitingHours: '11 AM – 11 PM',
  visitingHoursFull: 'Daily: 11:00 AM – 11:00 PM',
  slots: '1–4 PM · 7–10 PM',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${VENUE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroAisle: '/src/assets/images/hall_hero_aisle_1797740199846.jpg',
  ceilingChandeliers: '/src/assets/images/hall_ceiling_chandeliers_1797740202923.jpg',
  stageWalima: '/src/assets/images/hall_stage_walima_1797740201438.jpg',
  seatingMarble: '/src/assets/images/hall_seating_marble_1797740202684.jpg',
  baratSetup: '/src/assets/images/hall_barat_setup_1797740204660.jpg',
  mehndiBirthday: '/src/assets/images/hall_mehndi_birthday_1797740203931.jpg',
  foodKarahiQorma: '/src/assets/images/food_karahi_qorma_1797740805684.jpg',
  foodBiryaniKabab: '/src/assets/images/food_biryani_kabab_1797740804500.jpg',
  foodBuffetDesserts: '/src/assets/images/food_buffet_desserts_1797740806937.jpg',
} as const;

export type GalleryCategory = 'all' | 'interiors' | 'stage' | 'details' | 'atmosphere';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'interiors', label: 'Hall' },
  { id: 'stage', label: 'Stage' },
  { id: 'details', label: 'Details' },
  { id: 'atmosphere', label: 'Events' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'main-aisle',
    category: 'interiors',
    categoryLabel: 'Hall',
    title: 'Main Hall & Marble Aisle',
    caption: 'Round-table seating along the central marble aisle.',
    src: IMAGES.heroAisle,
    alt: 'Main hall with crystal chandeliers and marble central aisle',
  },
  {
    id: 'chandelier-ceiling',
    category: 'details',
    categoryLabel: 'Details',
    title: 'Chandelier Ceiling',
    caption: 'Warm golden lighting across the hall.',
    src: IMAGES.ceilingChandeliers,
    alt: 'Crystal chandeliers on coffered ivory ceiling',
  },
  {
    id: 'walima-stage',
    category: 'stage',
    categoryLabel: 'Stage',
    title: 'Walima Stage',
    caption: 'Ivory drapery and floral backdrop.',
    src: IMAGES.stageWalima,
    alt: 'Ivory and champagne Walima floral stage',
  },
  {
    id: 'seating-marble',
    category: 'details',
    categoryLabel: 'Details',
    title: 'Tables & Marble Floor',
    caption: 'Ivory linens, gold chargers, clean marble floor.',
    src: IMAGES.seatingMarble,
    alt: 'Round banquet tables with gold charger plates on marble floor',
  },
  {
    id: 'barat-atmosphere',
    category: 'atmosphere',
    categoryLabel: 'Events',
    title: 'Barat Setup',
    caption: 'Burgundy and gold styling for evening receptions.',
    src: IMAGES.baratSetup,
    alt: 'Barat banquet setup with burgundy and gold accents',
  },
  {
    id: 'mehndi-setup',
    category: 'atmosphere',
    categoryLabel: 'Events',
    title: 'Mehndi & Family Setup',
    caption: 'Marigold florals with open central space.',
    src: IMAGES.mehndiBirthday,
    alt: 'Indoor Mehndi setup with marigold accents',
  },
];

export interface EventOffering {
  id: string;
  eyebrow: string;
  eyebrowTone: 'primary' | 'secondary';
  title: string;
  description: string;
  points: string[];
  ctaLabel: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
  imageRight?: boolean;
}

export const EVENT_OFFERINGS: EventOffering[] = [
  {
    id: 'walima',
    eyebrow: 'Walima',
    eyebrowTone: 'primary',
    title: 'Walima Receptions',
    description:
      'Ivory florals and warm chandelier light for afternoon or evening receptions.',
    points: [
      'Central marble aisle for couple entry',
      'Seated dining for 200+ guests',
      'Separate buffet zone',
    ],
    ctaLabel: 'Book Walima',
    whatsappMessage: 'Assalam-o-Alaikum, I want to check Walima availability at Grand Empire Marquee.',
    image: IMAGES.stageWalima,
    imageAlt: 'Walima stage and ivory floral setup',
  },
  {
    id: 'barat',
    eyebrow: 'Barat & Engagement',
    eyebrowTone: 'secondary',
    title: 'Barat & Engagement',
    description:
      'Burgundy and gold décor with easy Saddar Roundabout access for Baraat arrival.',
    points: [
      'Spacious entry foyer',
      'Natural warm light for bridal photos',
      'Central AC with generator backup',
    ],
    ctaLabel: 'Book Barat / Engagement',
    whatsappMessage: 'Assalam-o-Alaikum, I want to check Barat or Engagement availability at Grand Empire Marquee.',
    image: IMAGES.baratSetup,
    imageAlt: 'Barat banquet setup with burgundy and gold accents',
    imageRight: true,
  },
  {
    id: 'mehndi',
    eyebrow: 'Mehndi & Family',
    eyebrowTone: 'primary',
    title: 'Mehndi, Birthdays & Dinners',
    description:
      'Flexible indoor floor for dholkis, birthdays, and family dawats in any weather.',
    points: [
      'Open central space for performances',
      'Custom stage and seating layout',
      'Dinner or Hi-Tea menu options',
    ],
    ctaLabel: 'Book Mehndi / Event',
    whatsappMessage: 'Assalam-o-Alaikum, I want to check Mehndi or family event availability at Grand Empire Marquee.',
    image: IMAGES.mehndiBirthday,
    imageAlt: 'Mehndi and family celebration hall setup',
  },
];

export interface DishShowcase {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const DISH_SHOWCASES: DishShowcase[] = [
  {
    id: 'qorma-karahi',
    title: 'Mutton Qorma & Chicken Karahi',
    subtitle: 'Main Course',
    description:
      'Badami Mutton Qorma and Chicken Karahi served hot in copper handis.',
    image: IMAGES.foodKarahiQorma,
    alt: 'Mutton Qorma and Chicken Karahi served in copper handis',
  },
  {
    id: 'biryani-kabab',
    title: 'Biryani & Seekh Kabab',
    subtitle: 'Rice & BBQ',
    description:
      'Lahori Biryani, charcoal Seekh Kababs, raita, and live Roghni Naan.',
    image: IMAGES.foodBiryaniKabab,
    alt: 'Chicken Biryani, Seekh Kababs, and Roghni Naan',
  },
  {
    id: 'buffet-desserts',
    title: 'Desserts & Buffet',
    subtitle: 'Sweets',
    description:
      'Hot Gulab Jamun, Shahi Tukray, Kheer, and fruit trifle.',
    image: IMAGES.foodBuffetDesserts,
    alt: 'Wedding buffet spread with traditional desserts',
  },
];

export interface MenuTier {
  id: string;
  selectValue: string;
  label: string;
  priceDisplay: string;
  pricePerHead: number | null;
  featured?: boolean;
  badge?: string;
  items: string[];
  ctaLabel: string;
}

export const MENU_TIERS: MenuTier[] = [
  {
    id: 'classic-chicken',
    selectValue: 'Classic Chicken Menu (From PKR 2,150 / head)',
    label: 'Classic Chicken',
    priceDisplay: 'From PKR 2,150 / head',
    pricePerHead: 2150,
    items: [
      'Chicken Qorma or Karahi',
      'Chicken Biryani & Roghni Naan',
      'Salad, Raita & Cold Drinks',
      'Gulab Jamun or Kheer',
    ],
    ctaLabel: 'Get Chicken Quote',
  },
  {
    id: 'royal-mutton',
    selectValue: 'Royal Mutton Menu (From PKR 2,850 / head)',
    label: 'Royal Mutton',
    priceDisplay: 'From PKR 2,850 / head',
    pricePerHead: 2850,
    featured: true,
    badge: 'Most Booked',
    items: [
      'Mutton Qorma or Karahi',
      'Chicken Biryani & Roghni Naan',
      'Seekh Kabab / Salad Bar',
      'Shahi Tukray or Gulab Jamun',
    ],
    ctaLabel: 'Get Mutton Quote',
  },
  {
    id: 'custom-family',
    selectValue: 'Custom Family & Mehndi',
    label: 'Custom & Mehndi',
    priceDisplay: 'Custom / head',
    pricePerHead: null,
    items: [
      'BBQ, Karahi, or Hi-Tea menu',
      'Custom stage and seating',
      'Mehndi, Birthdays & Dinners',
      'Hall-only option available',
    ],
    ctaLabel: 'Get Custom Quote',
  },
];

export const TOUR_FIRST_OPTION = 'Hall Visit First / Undecided';

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'hamza',
    quote:
      '“Good warm lighting for family photos, and Saddar made it easy for guests coming from Gulberg and DHA.”',
    author: 'Hamza Tariq',
    context: 'Walima · Google Review',
  },
  {
    id: 'sana-bilal',
    quote:
      '“Our photographer liked the chandeliers. Photos on the marble aisle came out bright without heavy flash.”',
    author: 'Sana & Bilal',
    context: 'Walima · Saddar Cantt',
  },
  {
    id: 'ayesha',
    quote:
      '“Clean hall, polite staff, hot food, and AC stayed strong throughout our evening function.”',
    author: 'Ayesha Siddiqui',
    context: 'Barat · Google Review',
  },
  {
    id: 'khalid',
    quote:
      '“Spacious enough for 250 guests with fair pricing right inside Cantt.”',
    author: 'Brig. (R) Khalid Mehmood',
    context: 'Reception · Cantt',
  },
];

export interface SavedInquiry {
  reference: string;
  fullName: string;
  phone: string;
  functionType: string;
  menuTier: string;
  guests: number;
  slot: string;
  notes: string;
  createdAt: string;
  estimatedTotal: number | null;
}
