export const SITE_CDN = 'https://cdn.shopify.com/s/files/1/0949/7814/6604/files/';

export const V7 = (name: string) => `/assets/img/v7/${name}.jpg`;
export const V8 = (name: string) => `/assets/img/v7/${name}.webp`;

export const LOGO_IMG = '/assets/img/montone-logo.png';

export const BRAND_LOGOS: Record<string, string> = {
  montone: '/assets/img/montone-logo.png',
  milklab: '/assets/img/milklab.png',
  maidubai: '/assets/img/maidubai.png',
  rubicon: '/assets/img/rubicon.png',
};

export interface CategoryConfig {
  key: string;
  name: string;
  intro: string;
  image: string;
  /** Shopify collection handle(s) or ID(s) (e.g. 'sweet-creams' or 'gid://shopify/Collection/123456') */
  shopifyCollections: string[];
  defaultDose: number;
  defaultDoseUnit: string;
  defaultPackNoun: string;
}

export const CATEGORIES: CategoryConfig[] = [
  { key: 'syrups', name: 'Syrups', intro: '1 L bottles for coffee, mocktails, milkshakes and desserts.', image: V8('syrups'), shopifyCollections: ['syrups'], defaultDose: 30, defaultDoseUnit: 'ml', defaultPackNoun: 'bottles' },
  { key: 'pulps', name: 'Fruit Pulps', intro: '1.25 kg bottles of fruit pulp for drinks and desserts.', image: V8('fruit-pulps'), shopifyCollections: ['pulps'], defaultDose: 40, defaultDoseUnit: 'g', defaultPackNoun: 'bottles' },
  { key: 'creams', name: 'Sweet Creams', intro: 'Pistachio, hazelnut and more for pastry and fillings.', image: V8('sweet-creams'), shopifyCollections: ['sweet-creams'], defaultDose: 20, defaultDoseUnit: 'g', defaultPackNoun: 'tubs' },
  { key: 'toppings', name: 'Sauces and Toppings', intro: 'Sauces and toppings for desserts, shakes and bowls.', image: V8('sauces-and-toppings'), shopifyCollections: ['toppings'], defaultDose: 20, defaultDoseUnit: 'g', defaultPackNoun: 'bottles' },
  { key: 'acai', name: 'Açai', intro: 'Brazilian açai with guaraná for bowls and smoothies.', image: V8('acai'), shopifyCollections: ['acai-range'], defaultDose: 100, defaultDoseUnit: 'g', defaultPackNoun: 'tubs' },
  { key: 'milk', name: 'Plant-Based Milks', intro: 'MilkLab barista milks: oat, almond, soy, coconut and macadamia, made for steaming.', image: V8('plant-based-milks'), shopifyCollections: ['milk-range'], defaultDose: 200, defaultDoseUnit: 'ml', defaultPackNoun: 'cartons' },
  { key: 'coffee', name: 'Coffee Beans', intro: 'Single-origin whole beans.', image: V8('coffee-beans'), shopifyCollections: ['coffee-beans'], defaultDose: 18, defaultDoseUnit: 'g', defaultPackNoun: 'bags' },
  { key: 'blends', name: 'Speciality Blends', intro: 'Colour-rich powders for lattes and baking.', image: V8('speciality-blends'), shopifyCollections: ['speciality-blends'], defaultDose: 5, defaultDoseUnit: 'g', defaultPackNoun: 'pouches' },
  { key: 'softserve', name: 'Soft Serve', intro: 'Powder mixes for soft-serve machines.', image: V8('soft-serve'), shopifyCollections: ['ice-cream-powdes'], defaultDose: 100, defaultDoseUnit: 'ml', defaultPackNoun: 'bags' },
  { key: 'choc', name: 'Chocolate', intro: 'Chocolate powder and callets for drinks and baking.', image: V8('chocolate'), shopifyCollections: ['chocolate-powder', 'chocolate-callets'], defaultDose: 25, defaultDoseUnit: 'g', defaultPackNoun: 'bags' },
  { key: 'granola', name: 'Granola', intro: 'Crunchy granola for bowls and breakfast.', image: V8('granola'), shopifyCollections: ['granola'], defaultDose: 40, defaultDoseUnit: 'g', defaultPackNoun: 'pouches' },
  { key: 'water', name: 'Water', intro: 'Still and sparkling water in glass, plus coconut water.', image: V8('water'), shopifyCollections: ['water'], defaultDose: 330, defaultDoseUnit: 'ml', defaultPackNoun: 'bottles' },
];

export const CATEGORY_MAP: Record<string, CategoryConfig> = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
);

export const CAT_ORDER = CATEGORIES.map((c) => c.key);

/** Exact match (no string heuristics) from Shopify collection handle or ID/GID to configured category keys */
export function matchCategoryKeysFromShopifyCollections(
  collections: Array<{ id?: string; handle?: string }>,
): string[] {
  const handles = new Set<string>();
  const ids = new Set<string>();
  for (const col of collections) {
    if (col.handle) handles.add(col.handle.trim());
    if (col.id) {
      const rawId = col.id.trim();
      ids.add(rawId);
      const numeric = rawId.match(/Collection\/(\d+)$/)?.[1];
      if (numeric) ids.add(numeric);
    }
  }

  return CATEGORIES.filter((cat) =>
    cat.shopifyCollections.some((ref) => {
      const r = ref.trim();
      if (!r) return false;
      if (ids.has(r)) return true;
      if (/^\d+$/.test(r) && ids.has(`gid://shopify/Collection/${r}`)) return true;
      return handles.has(r);
    }),
  ).map((cat) => cat.key);
}

export const BRANDS: Record<string, { name: string; description: string; logo: string }> = {
  montone: { name: 'Montone', description: 'Syrups, pulps, creams and more', logo: BRAND_LOGOS.montone },
  milklab: { name: 'MilkLab', description: 'Plant-based barista milks', logo: BRAND_LOGOS.milklab },
  maidubai: { name: 'Mai Dubai', description: 'Still and sparkling, in glass', logo: BRAND_LOGOS.maidubai },
  rubicon: { name: 'Rubicon', description: 'Coconut water', logo: BRAND_LOGOS.rubicon },
};

export interface PurposeConfig {
  key: string;
  name: string;
  description: string;
  handles: string[];
  image: string;
}

export const PURPOSES: PurposeConfig[] = [
  { key: 'coffee', name: 'Coffee at Home', description: 'Syrups, barista milk and beans', image: V7('purpose-coffee'), handles: ['montone-vanilla-syrup', 'montone-caramel-syrup', 'montone-raspberry-syrup', 'milklab-oat-milk', 'milklab-almond-milk', 'montone-coffee-beans-colombia-supremo', 'montone-italian-chocolate-powder-for-sweet-preparation'] },
  { key: 'mocktail', name: 'Mocktails and Iced Drinks', description: 'Bright syrups and sparkling water', image: V7('purpose-mocktail'), handles: ['montone-mojito-syrup', 'montone-passion-fruit-syrup', 'montone-blue-curacao-syrup', 'montone-rose-syrup', 'montone-lime-syrup', 'montone-raspberry-syrup', 'montone-strawberry-syrup', 'mai-dubai-glass-bottle-sparkling-water'] },
  { key: 'bowls', name: 'Smoothies and Açai Bowls', description: 'Açai, fruit pulps and granola', image: V7('purpose-bowls'), handles: ['montone-acai-with-guarana', 'montone-mango-pulp', 'montone-strawberry-pulp', 'montone-passion-fruit-pulp-with-seed', 'granola', 'coconut-water'] },
  { key: 'bake', name: 'Baking and Desserts', description: 'Pistachio, hazelnut and chocolate', image: V7('purpose-bake'), handles: ['montone-pistachio-cream-30', 'montonecrunchy-pistachio-cream-30', 'montone-hazelnut-cream', 'dark-chocolate', 'montone-italian-chocolate-powder-for-sweet-preparation'] },
  { key: 'dairyfree', name: 'Dairy-Free Drinks', description: 'Plant milks and coconut water', image: V7('purpose-dairyfree'), handles: ['milklab-oat-milk', 'milklab-almond-milk', 'coconut-water'] },
  { key: 'kids', name: 'Shakes and Kids’ Treats', description: 'Fun flavours and soft serve', image: V7('purpose-kids'), handles: ['montone-bubble-gum-syrup', 'montone-strawberry-syrup', 'vanilla-soft-ice-cream-powder', 'matcha-soft-ice-cream-powder', 'montone-italian-chocolate-powder-for-sweet-preparation'] },
];

export const PURPOSE_MAP: Record<string, PurposeConfig> = Object.fromEntries(PURPOSES.map((p) => [p.key, p]));

export interface VenueConfig {
  key: string;
  name: string;
  description: string;
  image: string;
  handles: string[];
  orders: number;
  unit: 'orders' | 'covers' | 'drinks';
  mix: Record<string, number>;
}

export const VENUES: VenueConfig[] = [
  { key: 'cafe', name: 'Speciality Cafés', description: 'Flavoured lattes, iced drinks and plant milk', image: V7('venue-cafe'), handles: ['montone-vanilla-syrup', 'montone-caramel-syrup', 'montone-raspberry-syrup', 'milklab-oat-milk', 'milklab-almond-milk', 'montone-coffee-beans-colombia-supremo', 'montonecrunchy-pistachio-cream-30', 'montone-italian-chocolate-powder-for-sweet-preparation'], orders: 150, unit: 'orders', mix: { coffee: 30, mocktail: 8, smoothie: 8, acai: 3, milk: 22, dessert: 10 } },
  { key: 'restaurant', name: 'Restaurants', description: 'Mocktails, desserts and table water', image: V7('venue-restaurant'), handles: ['montone-mojito-syrup', 'montone-passion-fruit-syrup', 'montone-blue-curacao-syrup', 'montone-rose-syrup', 'montone-mango-pulp', 'mai-dubai-glass-bottle-still-water', 'mai-dubai-glass-bottle-sparkling-water', 'montone-pistachio-cream-30'], orders: 120, unit: 'covers', mix: { coffee: 8, mocktail: 25, smoothie: 8, acai: 0, milk: 4, dessert: 15 } },
  { key: 'hotel', name: 'Hotels and Banquets', description: 'Breakfast buffets, lounges and in-room', image: V7('venue-hotel'), handles: ['mai-dubai-glass-bottle-still-water', 'mai-dubai-glass-bottle-sparkling-water', 'granola', 'montone-acai-with-guarana', 'montone-mango-pulp', 'milklab-oat-milk', 'montone-coffee-beans-colombia-supremo', 'montone-vanilla-syrup'], orders: 300, unit: 'covers', mix: { coffee: 12, mocktail: 12, smoothie: 10, acai: 5, milk: 8, dessert: 10 } },
  { key: 'juice', name: 'Juice and Smoothie Bars', description: 'Pulps, açai and coconut water', image: V7('venue-juice'), handles: ['montone-mango-pulp', 'montone-strawberry-pulp', 'montone-passion-fruit-pulp-with-seed', 'montone-acai-with-guarana', 'coconut-water', 'granola', 'montone-mojito-syrup', 'montone-lime-syrup'], orders: 200, unit: 'orders', mix: { coffee: 0, mocktail: 22, smoothie: 45, acai: 15, milk: 4, dessert: 0 } },
  { key: 'dessert', name: 'Dessert and Gelato Shops', description: 'Creams, chocolate and soft serve', image: V7('venue-dessert'), handles: ['montone-pistachio-cream-30', 'montonecrunchy-pistachio-cream-30', 'montone-hazelnut-cream', 'dark-chocolate', 'vanilla-soft-ice-cream-powder', 'matcha-soft-ice-cream-powder', 'montone-italian-chocolate-powder-for-sweet-preparation', 'montone-strawberry-syrup'], orders: 150, unit: 'orders', mix: { coffee: 8, mocktail: 4, smoothie: 8, acai: 8, milk: 4, dessert: 45 } },
  { key: 'bakery', name: 'Bakeries', description: 'Fillings, chocolate and coffee', image: V7('venue-bakery'), handles: ['montone-pistachio-cream-30', 'montonecrunchy-pistachio-cream-30', 'montone-hazelnut-cream', 'dark-chocolate', 'montone-italian-chocolate-powder-for-sweet-preparation', 'montone-vanilla-syrup', 'montone-caramel-syrup', 'milklab-oat-milk'], orders: 180, unit: 'orders', mix: { coffee: 18, mocktail: 2, smoothie: 2, acai: 0, milk: 10, dessert: 35 } },
  { key: 'cloud', name: 'Cloud Kitchens', description: 'Delivery-friendly drinks and desserts', image: V7('venue-cloud'), handles: ['montone-mojito-syrup', 'montone-passion-fruit-syrup', 'montone-mango-pulp', 'montone-acai-with-guarana', 'montonecrunchy-pistachio-cream-30', 'montone-hazelnut-cream', 'granola', 'coconut-water'], orders: 100, unit: 'orders', mix: { coffee: 4, mocktail: 20, smoothie: 15, acai: 10, milk: 2, dessert: 15 } },
  { key: 'office', name: 'Office Pantries', description: 'Coffee, plant milk and water', image: V7('venue-office'), handles: ['montone-coffee-beans-colombia-supremo', 'milklab-oat-milk', 'milklab-almond-milk', 'montone-vanilla-syrup', 'montone-caramel-syrup', 'mai-dubai-glass-bottle-still-water', 'mai-dubai-glass-bottle-sparkling-water', 'coconut-water'], orders: 80, unit: 'drinks', mix: { coffee: 20, mocktail: 0, smoothie: 0, acai: 0, milk: 30, dessert: 0 } },
];

export const VENUE_MAP: Record<string, VenueConfig> = Object.fromEntries(VENUES.map((v) => [v.key, v]));

export interface PlannerLineConfig {
  key: string;
  name: string;
  hint: string;
  dose: number;
  doseUnit: string;
  size: number;
  handles: string[];
  packNoun: string;
}

export const PLANNER_LINES: PlannerLineConfig[] = [
  { key: 'coffee', name: 'Flavoured Coffees', hint: 'Lattes and iced coffees with a syrup shot', dose: 30, doseUnit: 'ml', size: 1000, handles: ['montone-vanilla-syrup', 'montone-caramel-syrup'], packNoun: 'bottles' },
  { key: 'mocktail', name: 'Mocktails and Iced Teas', hint: 'One syrup pump per drink', dose: 30, doseUnit: 'ml', size: 1000, handles: ['montone-mojito-syrup', 'montone-passion-fruit-syrup', 'montone-blue-curacao-syrup'], packNoun: 'bottles' },
  { key: 'smoothie', name: 'Smoothies and Shakes', hint: 'Fruit pulp as the base', dose: 40, doseUnit: 'g', size: 1250, handles: ['montone-mango-pulp', 'montone-strawberry-pulp', 'montone-passion-fruit-pulp-with-seed'], packNoun: 'bottles' },
  { key: 'acai', name: 'Açai Bowls', hint: 'One scoop per bowl', dose: 100, doseUnit: 'g', size: 3200, handles: ['montone-acai-with-guarana'], packNoun: 'tubs' },
  { key: 'milk', name: 'Plant-Milk Drinks', hint: 'Oat or almond instead of dairy', dose: 200, doseUnit: 'ml', size: 1000, handles: ['milklab-oat-milk', 'milklab-almond-milk'], packNoun: 'cartons' },
  { key: 'dessert', name: 'Desserts and Pastry', hint: 'Filling or topping per portion', dose: 20, doseUnit: 'g', size: 1000, handles: ['montone-pistachio-cream-30', 'montonecrunchy-pistachio-cream-30'], packNoun: 'tubs' },
];

export interface HeroSlide {
  key: string;
  alt: string;
  eyebrow: string;
  headline: string;
  body: string;
  dark?: boolean;
  darkAll?: boolean;
  actions: Array<{
    label: string;
    href?: string;
    action?: 'mode-trade';
    ghost?: boolean;
  }>;
}

export const HERO_HOME: HeroSlide[] = [
  {
    key: 'hero-home-1',
    alt: 'Montone caramel syrup and MilkLab oat milk',
    eyebrow: 'For Home Kitchens',
    headline: 'The Syrups, Pulps, Açai and Creams UAE Cafés Use',
    body: 'Order Montone products. We deliver everywhere in the UAE.',
    actions: [
      { label: 'Shop All Products', href: '/collections/all' },
      { label: 'Shop for Your Café', action: 'mode-trade', ghost: true },
    ],
  },
  {
    key: 'hero-home-2',
    alt: 'Montone açai, mango pulp, syrup and pistachio cream',
    eyebrow: 'Açai, Pulps, Creams and Syrups',
    headline: 'Make Café-Style Açai Bowls and Smoothies at Home',
    body: 'Delivered everywhere in the UAE.',
    actions: [
      { label: 'Shop Açai', href: '/collections/acai' },
      { label: 'Shop Fruit Pulps', href: '/collections/pulps', ghost: true },
    ],
  },
];

export const HERO_TRADE: HeroSlide[] = [
  {
    key: 'hero-cafe-1',
    dark: true,
    alt: 'MilkLab plant milks and Montone syrups',
    eyebrow: 'For Cafés, Restaurants and Hotels',
    headline: 'Ingredients Priced for Your Business',
    body: 'Send your list and Montone replies with your prices on WhatsApp. No account needed.',
    actions: [
      { label: 'Browse the Catalogue', href: '/collections/all?view=trade' },
      { label: 'Plan Quantities', href: '/pages/order-planner', ghost: true },
    ],
  },
  {
    key: 'hero-cafe-2',
    alt: 'Montone açai, syrups and fruit pulps',
    eyebrow: 'Free Delivery and Free Samples',
    headline: 'Get One Quote for Your Whole Menu',
    body: 'Syrups, pulps, açai and plant milks by the case.',
    actions: [
      { label: 'Request a Quote', href: '/pages/request-a-quote' },
      { label: 'Browse the Catalogue', href: '/collections/all?view=trade', ghost: true },
    ],
  },
];

export const PROMO_SLIDES: HeroSlide[] = [
  { key: 'promo-syrups', alt: 'Montone syrups with an iced latte and a mocktail', eyebrow: 'Montone Syrups', headline: 'Flavour Every Latte, Mocktail and Shake', body: 'Vanilla, mango, mint, blue curaçao, passion fruit, blueberry and more.', actions: [{ label: 'Shop Syrups', href: '/collections/syrups' }] },
  { key: 'promo-pulps', darkAll: true, alt: 'Montone fruit purees with mango and strawberry smoothies', eyebrow: 'Montone Fruit Pulps', headline: 'Blend Real Fruit Smoothies in Minutes', body: 'Passion fruit, strawberry and mango, ready to pour.', actions: [{ label: 'Shop Fruit Pulps', href: '/collections/pulps' }] },
  { key: 'promo-creams', alt: 'Montone sweet creams with a croissant, waffle and milkshake', eyebrow: 'Montone Sweet Creams', headline: 'Turn Croissants, Waffles and Shakes into Dessert', body: 'Hazelnut, biscuit, Ke Bueno, coconut crunch and peanut.', actions: [{ label: 'Shop Sweet Creams', href: '/collections/creams' }] },
  { key: 'promo-acai', alt: 'Montone açai puree and classic granola with an açai bowl', eyebrow: 'Montone Açai', headline: 'Make Café-Style Açai Bowls at Home', body: 'Açai puree with guaraná and classic granola.', actions: [{ label: 'Shop Açai', href: '/collections/acai' }] },
  { key: 'promo-blends', alt: 'Montone matcha, beetroot and butterfly pea lattes', eyebrow: 'Montone Speciality Blends', headline: 'Make Matcha, Pink and Blue Lattes at Home', body: 'Matcha, beetroot and butterfly pea powders.', actions: [{ label: 'Shop Speciality Blends', href: '/collections/blends' }] },
  { key: 'promo-milk', dark: true, alt: 'MilkLab almond, macadamia, soy and oat milk with a flat white', eyebrow: 'MilkLab Plant-Based Milks', headline: 'Get Barista-Style Foam Without Dairy', body: 'Almond, macadamia, soy and oat, made for coffee.', actions: [{ label: 'Shop Plant-Based Milks', href: '/collections/milk' }] },
];

export const RECIPE_CATEGORIES: Record<string, string> = {
  'signature-syrups': 'Signature Syrups',
  'signature-pulps': 'Signature Pulps',
  'signature-acai': 'Signature Açai',
  'sweet-creams': 'Sweet Creams',
  'coffee-beans': 'Coffee Recipes',
  'latest-insights': 'For Cafés',
};

export const RECIPE_IMAGE_OVERRIDES: Record<string, string> = {
  'Virgin Mojito': V7('recipe-virgin-mojito'),
  'Mango Mania': V7('recipe-mango-mania'),
  'Pistachio Rose': V7('recipe-pistachio-rose'),
  'The Sky': V7('recipe-the-sky'),
  'Red Velvet': V7('recipe-red-velvet'),
  'Açaí Smoothie': V7('recipe-acai-smoothie'),
  'Caramel Coffee': V7('recipe-caramel-coffee'),
  'Virgin Colada': V7('recipe-virgin-colada'),
};

export const FEATURED_RECIPE_TITLES = [
  'Virgin Mojito',
  'Mango Mania',
  'Pistachio Rose',
  'The Sky',
  'Red Velvet',
  'Açaí Smoothie',
  'Caramel Coffee',
  'Virgin Colada',
];

export const REC_HAS_PACK = new Set(['Virgin Mojito', 'Mango Mania', 'Pistachio Rose', 'The Sky', 'Açaí Smoothie', 'Virgin Colada']);
export const REC_NO_BADGE = ['caramel-coffee', 'kinder-coffee', 'speculous-milkshake', 'saffron-milkshake', 'red-velvet-milkshake'];

export const APLUS_MAP: Record<string, { s?: number; w?: number }> = {
  'milklab-soy-milk': { s: 4 },
  'montone-100-pure-green-matcha': { s: 4 },
  'montone-ke-bueno': { s: 3 },
  'perfetta-al-pistacchio': { s: 4 },
  'montone-butterfly-pea-blue-matcha-250g': { s: 4 },
  'montonecrunchy-pistachio-cream-30': { s: 4 },
  'montone-pistachio-cream-30': { s: 4 },
  'montone-coconut-crunchy-cream': { s: 4 },
  'montone-hazelnut-cream': { s: 4 },
  'milklab-almond-milk': { s: 4 },
  'montone-biscuit-cream': { s: 4 },
  'milklab-oat-milk': { s: 4 },
  'montone-beetroot-powder-pink-matcha': { s: 4 },
  'peanut-butter-crunchy': { s: 4 },
  'montone-peanut-butter': { s: 4 },
  'milklab-coconut-milk': { s: 4 },
  'white-chocolate-topping': { w: 5, s: 4 },
  'caramel-topping': { w: 5, s: 4 },
  'coconut-water': { s: 4, w: 5 },
  'montone-coffee-beans-colombia-supremo': { s: 4, w: 5 },
  'montone-coffee-beans-brazil': { s: 4, w: 5 },
};

export const EXTRA_IMAGES = {
  founders: `${SITE_CDN}DSC_9923.jpg`,
  cafe1: `${SITE_CDN}imgi_40_montone-specialty-blends_4c6832fd-47b7-4777-9763-fb91054d2e9e.jpg`,
  cafe2: `${SITE_CDN}imgi_39_montone-milks.jpg`,
  seasonPistachio: V7('season-pistachio'),
};

export const BUNDLES = [
  { name: 'Home Barista Set', handles: ['montone-vanilla-syrup', 'montone-caramel-syrup', 'milklab-oat-milk'] },
  { name: 'Mocktail Trio', handles: ['montone-mojito-syrup', 'montone-passion-fruit-syrup', 'montone-blue-curacao-syrup'] },
  { name: 'Açai Bowl Kit', handles: ['montone-acai-with-guarana', 'granola', 'montone-mango-pulp'] },
];

export const HOME_BEST_HANDLES = [
  'montone-acai-with-guarana',
  'montone-mango-pulp',
  'montonecrunchy-pistachio-cream-30',
  'montone-vanilla-syrup',
  'montone-caramel-syrup',
  'milklab-oat-milk',
  'montone-passion-fruit-pulp-with-seed',
  'montone-pistachio-cream-30',
];

export const TRADE_BEST_HANDLES = [
  'montone-mango-pulp',
  'montone-vanilla-syrup',
  'montone-caramel-syrup',
  'montone-acai-with-guarana',
  'milklab-oat-milk',
  'montone-pistachio-cream-30',
  'montone-passion-fruit-pulp-with-seed',
  'vanilla-soft-ice-cream-powder',
];
