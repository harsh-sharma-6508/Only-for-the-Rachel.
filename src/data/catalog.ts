import {
  BagItem,
  BotanicalIngredient,
  CuratedSet,
  DepartmentCard,
  MuseTestimonial,
  Product,
} from '../types/elavera';

export const HERO_EDITORIAL_IMAGE =
  '/src/assets/images/hero_elavera_atelier_1796730327974.jpg';

export const EDITORIAL_ATELIER_BANNER =
  '/src/assets/images/editorial_atelier_ritual_1796729883720.jpg';

const IMG_CAT_MAKEUP =
  'https://lh3.googleusercontent.com/aida/ALJJyrBFKCWmMt16mP2pr_uUeFaqYy1EFOmyGbISaLXTLn9loDef6z1lPCLhO3Kx1bS6NZ0hN2eNA9DVh1Nx3VuuCBs4jcOqP6yTVyEgPWmOlRSNp5pQi-tUqQGZcI17MbR4sOxMqQZe384mAXSCSuNq-EebGxqqf77l84_cy2G73QgJr7PUPhXQZuhJWztyf0sLOg9NJLGCJHmaM0A257eLWMpwhUO1wFs_UBV3rIP3_vvT01IOMxk';
const IMG_CAT_SKINCARE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBZCX9f5TqkNnC93CAFR4KQATZMXfsfmE7ZLbqGcqnUNANpU9mZCCN2RLmtO0KuY2K973orYQY9VVkPKuJDX-kLdCpDXwrGv6nvJX69BmornFcwwRs7dMYh87pPAIslTGp4fU9KudzWrC3ciBRNCbIG4Zt8hSh-5INIE1blN8Glr7AV0F-GwcbKMRwNMg0hZAaxNCSDp5XtLttIK66amN2gqQ4bpthfxIuI6QTARNnrsGUFu39Ozw';
const IMG_CAT_HAIRCARE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCruZ-oKKML8peJDcn0eawcvTNxWjFXdi2jRDEewAX99SKm5KnBbNaDg5Ja0eQ_6AHHITxticRHD7a_t-L6kP6TcUR_XBJGWq2RLNabAWdBfdMgg7xkp4U0M9f7vC7TKFBilxLhmeogCxp2JYNoLm_veMTIniyiJ43pHzOr2OKSNRbDrdY26RCwSRgy8L310PL9bD1zL7lLNRFpcDGgXrEUJSDkXOXokt-P6IdU3JEjnr_ow_Uu0g';
const IMG_CAT_ACCESSORIES =
  'https://lh3.googleusercontent.com/aida/ALJJyrAhYaVnjf31erovqC-7biVwGh-hMSqEgOlBDh8X6GDDW5BhG-kKH9prVLYe4mF_NxXLqqH1miZgMw6q-37W68QKNhZ7B8N2Hr9PDKUvle83pAoEF7_NW5uMwT2-eyVUVD0tFrcINCaOTeJD8MIPm-GqQWz7SaAaaXx-dgsZr50jBRwnb1AzyN4bsGwqrEZ9Vv8e0UH9tm5xhXdMbTiq7M5BKUzzdYyfEVqoRekTQOeAWcHHZ8iLZWZqntQgXf4dfg';

export const DEPARTMENTS: DepartmentCard[] = [
  {
    category: 'Makeup',
    title: 'Makeup',
    mobileTitle: 'Makeup',
    subtitle: 'Velvet lips, kajal & glow drops',
    countLabel: '5 Creations',
    image: IMG_CAT_MAKEUP,
    alt: 'ELAVÉRA Luxury Makeup Collection',
  },
  {
    category: 'Skincare',
    title: 'Skincare',
    mobileTitle: 'Skincare',
    subtitle: 'Saffron serums & rose mists',
    countLabel: '5 Creations',
    image: IMG_CAT_SKINCARE,
    alt: 'ELAVÉRA Ayurvedic-Modern Skincare',
  },
  {
    category: 'Haircare',
    title: 'Haircare',
    mobileTitle: 'Haircare',
    subtitle: 'Botanical elixirs & silk masks',
    countLabel: '5 Creations',
    image: IMG_CAT_HAIRCARE,
    alt: 'ELAVÉRA Botanical Haircare',
  },
  {
    category: 'Hair Accessories',
    title: 'Hair Accessories',
    mobileTitle: 'Accessories',
    subtitle: 'Mulberry silk & brass claws',
    countLabel: '5 Creations',
    image: IMG_CAT_ACCESSORIES,
    alt: 'ELAVÉRA Silk Scrunchies & Pearl Hair Pins',
  },
];

export const PRODUCTS: Product[] = [
  // MAKEUP (5)
  {
    id: 'velvet-vera-lipstick',
    name: 'Velvet Véra Matte Lipstick',
    shortName: 'Velvet Véra Lipstick',
    category: 'Makeup',
    subtitle: 'Shade 01 · Royal Burgundy',
    checkoutDetail: 'Shade 01 · Royal Burgundy',
    price: 1450,
    rating: '4.9',
    reviewsCount: 184,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBCb8Xm4YBEAzz2F19p3uhrvbdE-tM8SQnp6db2C52yeuDqfF2GcmNwuHGmE4qnFcwVl2c5RDuC_F_KlFU3soJL453eOsjTw8Trap8XMTx26nH3HWv81eWQlqnsGJFAsQ1S409B4ppW_57Bx5mJkXpiyA5AJsG6vCrriKCBYrBwFfvV7gXTeKVfPbvgXJW6pwu7a8uIOLWSTjohu_31XNpotZHyPeFP9biUL3cuiO_JcDWIdi7w_Z7P',
    alt: 'Velvet Véra Matte Lipstick',
    story:
      'Weightless couture matte pigment infused with cold-pressed rosehip and kokum butter, calibrated for warm-to-deep Indian undertones without feathering.',
    ritualNotes: [
      'Kokum butter comfort cushion',
      '12-hour velvet wear',
      '100% vegan & paraben-free',
    ],
    shadesOrSizes: ['01 Royal Burgundy', '04 Terracotta Rose', '09 Spiced Chai'],
    swatches: ['#6A1B29', '#A85852', '#7D4F43'],
    badge: 'Bestseller',
  },
  {
    id: 'surma-kajal-kohl',
    name: 'Surma Obsidian Kajal Kohl',
    shortName: 'Surma Kajal Kohl',
    category: 'Makeup',
    subtitle: 'Smudge-proof almond oil kohl',
    checkoutDetail: '01 Deepest Obsidian · 1.4 g',
    price: 1150,
    rating: '4.9',
    reviewsCount: 241,
    image: '/src/assets/images/prod_kajal_kohl_1796729880186.jpg',
    alt: 'Surma Obsidian Kajal Kohl pencil beside velvet eye compact',
    story:
      'Inspired by traditional Indian surma rituals, milled with sweet almond oil and camphor for a cooling glide that stays waterline-true through humidity.',
    ritualNotes: [
      'Waterproof & tear-resistant',
      'Sweet almond & chamomile soothing',
      'Includes precision smudger brush',
    ],
    shadesOrSizes: ['01 Deepest Obsidian', '02 Roasted Espresso'],
    swatches: ['#1A1918', '#443228'],
  },
  {
    id: 'kamala-silk-tint',
    name: 'Kamala Rosewood Silk Tint',
    shortName: 'Kamala Silk Tint',
    category: 'Makeup',
    subtitle: 'Weightless cheek & lip serum stain',
    checkoutDetail: '15 ml · Rosewood Flush',
    price: 1680,
    rating: '4.8',
    reviewsCount: 162,
    image: '/src/assets/images/prod_silk_tint_1796729882010.jpg',
    alt: 'Kamala Rosewood Cheek and Lip Silk Tint frosted glass bottle',
    story:
      'A breathable watercolour flush infused with lotus extract and squalane that melts seamlessly onto bare skin or over foundation.',
    ritualNotes: [
      'Buildable second-skin flush',
      'Squalane & lotus petal hydration',
      'Zero-streaking serum texture',
    ],
    shadesOrSizes: ['Rosewood', 'Pomegranate Dew', 'Warm Terracotta'],
    swatches: ['#A75B56', '#8E3843', '#B86A50'],
    badge: 'New Edit',
  },
  {
    id: 'surya-champagne-glow-drops',
    name: 'Surya Champagne Glow Drops',
    shortName: 'Champagne Glow Drops',
    category: 'Makeup',
    subtitle: 'Fine golden pearl liquid illuminator',
    checkoutDetail: '15 ml · Champagne Gold',
    price: 1850,
    rating: '4.9',
    reviewsCount: 138,
    image: '/src/assets/images/prod_glow_drops_1796730941841.jpg',
    alt: 'Champagne gold liquid illuminator dropper bottle on travertine stone',
    story:
      'Micro-milled warm champagne pearls suspended in lotus water for a lit-from-within sheen with zero chunky glitter.',
    ritualNotes: [
      'Blends into cheekbones or serum',
      'True warm-gold undertone radiance',
      'Non-comedogenic botanical base',
    ],
    shadesOrSizes: ['01 Champagne Gold', '02 Burnished Bronze'],
    swatches: ['#D7B176', '#B27C4A'],
  },
  {
    id: 'noor-warm-earth-quad',
    name: 'Noor Warm Earth Eye Quad',
    shortName: 'Warm Earth Eye Quad',
    category: 'Makeup',
    subtitle: '4 matte & silk-foil bronze shades',
    checkoutDetail: '6 g · Compact Mirror Palette',
    price: 2250,
    rating: '5.0',
    reviewsCount: 121,
    image: '/src/assets/images/prod_eye_quad_1796730942048.jpg',
    alt: 'Four-pan matte espresso and brushed brass warm bronze eyeshadow palette',
    story:
      'Four universally flattering Indian neutral tones—terracotta matte, rosewood suede, warm bronze, and champagne foil—for effortless day-to-festive eyes.',
    ritualNotes: [
      'One-swipe velvet pigment payoff',
      'Crease-resistant in tropical humidity',
      'Refillable brass-trimmed compact',
    ],
    shadesOrSizes: ['01 Warm Earth & Bronze'],
    swatches: ['#B47F52', '#8B422E', '#74484B', '#DFC5AC'],
    badge: 'Atelier Pick',
  },

  // SKINCARE (5)
  {
    id: 'kumkumadi-saffron-serum',
    name: 'Kumkumadi Saffron Serum',
    shortName: 'Kumkumadi Serum',
    category: 'Skincare',
    subtitle: 'Kashmiri saffron & 24k glow',
    checkoutDetail: '30 ml · Kashmiri Saffron',
    price: 2850,
    rating: '5.0',
    reviewsCount: 312,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBe6r3DTr8RHejHh76lcEoRSKHRCxIF3jyBjjzWdKYHslBWewL3vufzeJEg__9tM6pBTS3wlCj3BvGwK35Rku_3eOHZ_aWtbdbmBC5nJww8nVjZ57HHhvjjJ8xHGbu13XUM3AhDn2X67IsiQtHHyEGgALVxlUuZ05Of18ioWspeqz3KnNaAM7h8mqc0QKufUldDy41ySslf7JJC-Os7YyuvgWSIQ6wwuARhf4Rapxyq-pb868M',
    alt: 'Kumkumadi Saffron Radiance Serum',
    story:
      'Slow-steeped Pampore saffron stigmas blended with lotus stamen and squalane to brighten dullness and restore luminous bounce overnight.',
    ritualNotes: [
      'Grade-A Pampore saffron',
      'Non-comedogenic humidity-light finish',
      'Dermatologist tested in India',
    ],
    shadesOrSizes: ['30 ml Atelier Bottle', '50 ml Keepsake Flacon'],
    badge: 'Cult Classic',
  },
  {
    id: 'kannauj-rose-mist',
    name: 'Kannauj Damask Rose Mist',
    shortName: 'Damask Rose Mist',
    category: 'Skincare',
    subtitle: 'First-steam hydrosol & niacinamide',
    checkoutDetail: '100 ml · Steam-Distilled Hydrosol',
    price: 1390,
    rating: '4.9',
    reviewsCount: 228,
    image: '/src/assets/images/prod_rose_mist_1796729881815.jpg',
    alt: 'Kannauj Damask Rose Facial Mist frosted bottle with rose petals',
    story:
      'Harvested at dawn in Kannauj and copper-pot steam distilled into a cloud-fine toning mist that calms redness and primes skin for serums.',
    ritualNotes: [
      'Pure dawn-picked Kannauj Rosa Damascena',
      'Alcohol-free fine brass atomizer',
      'Instant cooling midday refresh',
    ],
    shadesOrSizes: ['100 ml Brass Atomizer', '50 ml Travel Mist'],
  },
  {
    id: 'saffron-sandalwood-balm',
    name: 'Saffron & Sandalwood Night Balm',
    shortName: 'Saffron Night Balm',
    category: 'Skincare',
    subtitle: 'Mysore sandalwood barrier soufflé',
    checkoutDetail: '50 g · Porcelain Keepsake Jar',
    price: 2490,
    rating: '4.9',
    reviewsCount: 174,
    image: '/src/assets/images/prod_saffron_balm_1796729881102.jpg',
    alt: 'Saffron & Sandalwood Night Balm porcelain jar with saffron strands',
    story:
      'A whipped botanical night soufflé combining Mysore sandalwood, ceramides, and saffron oil to cocoon parched skin while you sleep.',
    ritualNotes: [
      'Plant ceramides + bakuchiol',
      'Velvet non-greasy absorption',
      'Refillable porcelain vessel',
    ],
    shadesOrSizes: ['50 g Porcelain Jar'],
  },
  {
    id: 'jasmine-moringa-cleansing-oil',
    name: 'Jasmine & Moringa Cleansing Oil',
    shortName: 'Jasmine Cleansing Oil',
    category: 'Skincare',
    subtitle: 'Silk-emulsifying waterproof melt',
    checkoutDetail: '100 ml · Amber Glass Pump',
    price: 1750,
    rating: '4.8',
    reviewsCount: 154,
    image: '/src/assets/images/prod_cleansing_oil_1796730942085.jpg',
    alt: 'Frosted amber glass Jasmine & Moringa facial cleansing oil beside white jasmine blossoms',
    story:
      'Cold-pressed moringa and sweet almond oils infused with night-blooming jasmine that effortlessly dissolve matte lipstick and SPF without stripping.',
    ritualNotes: [
      'Rinses clean as a milky emulsion',
      'Zero mineral oil or synthetic fragrance',
      'Calms and softens sensitive skin',
    ],
    shadesOrSizes: ['100 ml Amber Pump'],
    badge: 'New Edit',
  },
  {
    id: 'kashmiri-saffron-eye-roller',
    name: 'Kashmiri Saffron Eye Roller',
    shortName: 'Saffron Eye Roller',
    category: 'Skincare',
    subtitle: 'Cooling brass peptide brightening wand',
    checkoutDetail: '15 ml · Ceramic & Brass Wand',
    price: 1990,
    rating: '4.9',
    reviewsCount: 116,
    image: '/src/assets/images/prod_eye_roller_1796730942836.jpg',
    alt: 'Ivory ceramic and brushed brass under-eye peptide roller tube with saffron strands',
    story:
      'A chilled brass rollerball delivering saffron extract, caffeine, and tripeptides to visibly awaken tired under-eyes and smooth fine lines.',
    ritualNotes: [
      'Instant de-puffing brass applicator',
      'Targets dark circles & dehydration',
      'Sits seamlessly under concealer',
    ],
    shadesOrSizes: ['15 ml Cooling Wand'],
  },

  // HAIRCARE (5)
  {
    id: 'hibiscus-silk-hair-elixir',
    name: 'Hibiscus Silk Hair Elixir',
    shortName: 'Hibiscus Hair Elixir',
    category: 'Haircare',
    subtitle: 'Weightless shine & root strength',
    checkoutDetail: '50 ml · Hibiscus & Bhringraj',
    price: 1650,
    rating: '4.8',
    reviewsCount: 149,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDiTzQdqCbo7hl9oLJgVho-oBv0UuqkhvNpiiBCrVVuAcRbJgzhhtaJRtGbxv5LgjlFW7hFve8yAlKd7-JnaR7eCkL7YfT0LGDX3IuK4KNuN6_pKZkhuEDDFSSL1oW8xb4Oqoo03mwEbNSomuMzGaKCGQ2hXJZ2GW3WczuOyX4npiYnzf9GxBlN9JIe_iVeizcbQHAt2lurMzG-zPkDTT-peVdhdifu8cgQWcOdnEc-kFxbqEzy9L1sZiQx',
    alt: 'Hibiscus & Bhringraj Hair Elixir',
    story:
      'Cold-infusion of crimson hibiscus petals, wild bhringraj, and moringa seed oil that tames monsoon frizz and leaves lengths glossy without residue.',
    ritualNotes: [
      'Monsoon frizz shield',
      'Silicone-free mirror gloss',
      'Pre-wash or finishing serum',
    ],
    shadesOrSizes: ['50 ml Amber Glass', '100 ml Atelier Flacon'],
  },
  {
    id: 'hibiscus-argan-hair-mask',
    name: 'Hibiscus & Argan Silk Mask',
    shortName: 'Hibiscus Silk Mask',
    category: 'Haircare',
    subtitle: 'Deep repair & monsoon frizz control',
    checkoutDetail: '250 ml · Amber Glass Jar',
    price: 1950,
    rating: '4.9',
    reviewsCount: 192,
    image: '/src/assets/images/prod_hair_mask_1796729881390.jpg',
    alt: 'Nourishing Hibiscus & Argan Hair Mask jar with hibiscus flower',
    story:
      'Rich botanical conditioning masque with red hibiscus flower mucilage, cold-pressed argan, and silk amino peptides for weightless bounce.',
    ritualNotes: [
      '5-minute weekly spa ritual',
      'Restores elasticity to textured & wavy hair',
      'Sulfate & silicone free',
    ],
    shadesOrSizes: ['250 ml Amber Jar'],
    badge: 'Monsoon Essential',
  },
  {
    id: 'bhringraj-root-tonic',
    name: 'Bhringraj & Amla Scalp Tonic',
    shortName: 'Bhringraj Scalp Tonic',
    category: 'Haircare',
    subtitle: 'Peptide & Ayurvedic root vitality',
    checkoutDetail: '60 ml · Precision Dropper',
    price: 1520,
    rating: '4.8',
    reviewsCount: 136,
    image: IMG_CAT_HAIRCARE,
    alt: 'ELAVÉRA Bhringraj & Amla Botanical Scalp Tonic',
    story:
      'Water-light leave-in scalp serum combining heritage bhringraj and vitamin-C rich Indian gooseberry with rosemary peptides.',
    ritualNotes: [
      'Zero-oil non-greasy absorption',
      'Calms scalp & supports fuller density',
      'Safe for colour-treated hair',
    ],
    shadesOrSizes: ['60 ml Glass Dropper'],
  },
  {
    id: 'vetiver-aloe-silk-cleanser',
    name: 'Vetiver & Aloe Silk Cleanser',
    shortName: 'Vetiver Silk Cleanser',
    category: 'Haircare',
    subtitle: 'Sulfate-free botanical cloud wash',
    checkoutDetail: '250 ml · Amber Apothecary Bottle',
    price: 1420,
    rating: '4.9',
    reviewsCount: 112,
    image: IMG_CAT_SKINCARE,
    alt: 'Vetiver and Aloe botanical hair cleanser in amber apothecary bottles',
    story:
      'Gentle amino-acid lather steeped with cooling vetiver root and aloe vera juice to purify scalp build-up while preserving natural hair oils.',
    ritualNotes: [
      'Zero sulfates, silicones, or parabens',
      'pH-balanced for soft, bouncy waves',
      'Earthy khus vetiver spa aroma',
    ],
    shadesOrSizes: ['250 ml Bottle'],
  },
  {
    id: 'saffron-jasmine-hair-perfume',
    name: 'Jasmine & Silk Hair Perfume',
    shortName: 'Jasmine Hair Perfume',
    category: 'Haircare',
    subtitle: 'Alcohol-free UV & veil mist',
    checkoutDetail: '50 ml · Vanity Atelier Mist',
    price: 1790,
    rating: '5.0',
    reviewsCount: 94,
    image: EDITORIAL_ATELIER_BANNER,
    alt: 'ELAVÉRA Jasmine and Silk Hair Perfume in the luxury vanity atelier',
    story:
      'A lingering floral veil of Madurai mogra jasmine, white tea, and silk proteins that leaves hair delicately scented and humidity-shielded.',
    ritualNotes: [
      'Alcohol-free so strands never dry',
      'UV & pollution veil protection',
      'All-day mogra & saffron trail',
    ],
    shadesOrSizes: ['50 ml Travel Veil'],
    badge: 'Limited Edit',
  },

  // HAIR ACCESSORIES (5)
  {
    id: 'noor-pearl-silk-duo',
    name: 'Noor Pearl & Silk Duo',
    shortName: 'Noor Pearl & Silk Duo',
    category: 'Hair Accessories',
    subtitle: '22-momme mulberry silk & brass',
    checkoutDetail: '22-momme mulberry silk',
    price: 1290,
    rating: '4.9',
    reviewsCount: 205,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAW5CHGUrKW6C1z9jw7rhxp6VE72OLGU3RsmzFjLuXo1eYLnL6XwdP6MQXhrpLmzFhbVIQipbktFICq4Ndi7F2A8wpKOWyCRV6hJWb49USoMwlHMaC52lZWt--5EFdRcFwl1O_PHY9_lZD2MJG8TsE9sSA5KK3exWgPTkG61Wgfx5ASCH7L16pU2SjZMHtptzvz-k0TzY0MMG2dBIJ0zNu0vBKQgYiNB_DLKYQpmTu5eVFYvb1JDyW_',
    alt: 'Noor Pearl Claw & Mulberry Silk Scrunchie Set',
    story:
      'Hand-finished freshwater pearl hair claw paired with a crease-free 22-momme mulberry silk scrunchie dyed in warm champagne ivory.',
    ritualNotes: [
      'Zero-crease 22-momme silk',
      'Hand-set brass & pearl pin',
      'Comes in linen keepsake pouch',
    ],
    shadesOrSizes: ['Champagne Ivory', 'Deep Espresso Silk'],
    badge: 'Atelier Favourite',
  },
  {
    id: 'mulberry-scrunchie-trio',
    name: 'Mulberry Silk Scrunchie Trio',
    shortName: 'Silk Scrunchie Trio',
    category: 'Hair Accessories',
    subtitle: 'Ivory, champagne & rosewood silk',
    checkoutDetail: 'Set of 3 · 22-Momme Mulberry Silk',
    price: 1490,
    rating: '5.0',
    reviewsCount: 178,
    image: IMG_CAT_ACCESSORIES,
    alt: 'Champagne Mulberry Silk Scrunchie Trio and pearl pins',
    story:
      'Three hand-stitched 6A-grade mulberry silk scrunchies that glide over strands without snagging, pulling, or leaving afternoon kinks.',
    ritualNotes: [
      'Prevents breakage & split ends',
      'Skinny, classic & oversized trio',
      'Packaged in keepsake linen dustbag',
    ],
    shadesOrSizes: ['Champagne Edit', 'Evening Noir Edit'],
  },
  {
    id: 'zari-pearl-hair-pin',
    name: 'Zari & Pearl Bridal Hair Pin',
    shortName: 'Zari Pearl Hair Pin',
    category: 'Hair Accessories',
    subtitle: 'Hand-wired freshwater pearl comb',
    checkoutDetail: '24k Gold-Plated Brass · Freshwater Pearl',
    price: 1890,
    rating: '4.9',
    reviewsCount: 118,
    image: IMG_CAT_MAKEUP,
    alt: 'Zari & Freshwater Pearl Hair Pin beside velvet beauty pieces',
    story:
      'Crafted by Jaipur artisans using delicate hand-wired freshwater pearls on matte-gold brass, designed to anchor low chignons and soft waves.',
    ritualNotes: [
      'Handcrafted by Jaipur metalwork artisans',
      'Tarnish-resistant satin gold finish',
      'Featherlight comfort for all-evening wear',
    ],
    shadesOrSizes: ['Antique Champagne Gold'],
  },
  {
    id: 'champagne-crescent-brass-claw',
    name: 'Crescent Brass Claw & Pearl Pin',
    shortName: 'Crescent Brass Claw',
    category: 'Hair Accessories',
    subtitle: 'Sculptural satin-gold architectural clip',
    checkoutDetail: 'Brushed Brass · Freshwater Pearl',
    price: 1350,
    rating: '4.9',
    reviewsCount: 167,
    image: '/src/assets/images/prod_brass_claw_1796730942735.jpg',
    alt: 'Sculptural champagne gold crescent brass hair claw beside a freshwater pearl hair pin',
    story:
      'Ergonomically curved brushed-brass claw with rounded tension teeth for thick Indian hair, paired with a companion freshwater pearl accent pin.',
    ritualNotes: [
      'Strong-hold spring for thick hair',
      'Smooth edges prevent strand snagging',
      'Includes matching pearl accent pin',
    ],
    shadesOrSizes: ['Brushed Champagne Brass'],
    badge: 'New Edit',
  },
  {
    id: 'mulberry-silk-pillowcase',
    name: '22-Momme Mulberry Silk Pillowcase',
    shortName: 'Mulberry Silk Pillowcase',
    category: 'Hair Accessories',
    subtitle: 'Overnight frizz & sleep-crease shield',
    checkoutDetail: 'Standard Queen · Champagne Ivory',
    price: 3450,
    rating: '5.0',
    reviewsCount: 219,
    image: '/src/assets/images/prod_silk_pillowcase_1796730944210.jpg',
    alt: 'Folded 22-momme champagne ivory mulberry silk pillowcase tied with espresso ribbon',
    story:
      'Woven from pure 6A-grade 22-momme mulberry silk with a hidden envelope closure, keeping curls smooth and skincare on your skin all night.',
    ritualNotes: [
      'OEKO-TEX certified pure mulberry silk',
      'Reduces morning frizz & bedhead',
      'Presented in espresso ribbon wrap',
    ],
    shadesOrSizes: ['Champagne Ivory', 'Warm Espresso'],
    badge: 'Bestseller',
  },
];

export const FEATURED_MUSE_ITEM: Product = {
  id: 'velvet-sindoor-pearl-set',
  name: 'Velvet Sindoor & Pearl Pin Set',
  shortName: 'Velvet Sindoor & Pearl Set',
  category: 'Makeup',
  subtitle: 'Featured Muse Edit · Limited Run',
  checkoutDetail: 'Muse Edit Duo · Burgundy & Pearl',
  price: 2650,
  rating: '5.0',
  reviewsCount: 96,
  image: HERO_EDITORIAL_IMAGE,
  alt: 'ELAVÉRA burgundy velvet lipstick, amber saffron serum dropper, champagne ribbon box, and fresh jasmine on warm travertine stone',
  story:
    'Our signature bridal-editorial pairing combining the Velvet Véra Matte Lipstick in Royal Burgundy with a handcrafted freshwater pearl hair pin.',
  ritualNotes: [
    'Curated exclusively for Rachel',
    'Includes velvet & pearl keepsake pair',
    'Gift-wrapped in porcelain ribbon box',
  ],
  shadesOrSizes: ['Royal Burgundy + Ivory Pearl'],
};

export const CURATED_SETS: CuratedSet[] = [
  {
    id: 'evening-muse-trousseau',
    kicker: 'Set 01 · Signature Colour Edit',
    title: 'The Evening Muse Trio',
    description:
      'Velvet Royal Burgundy lips, smudged obsidian surma eyes, and golden champagne glow drops—crafted to complement every festive drape.',
    productIds: [
      'velvet-vera-lipstick',
      'surma-kajal-kohl',
      'surya-champagne-glow-drops',
    ],
    packagingNote: 'Presented in Porcelain & Champagne Ribbon Box',
  },
  {
    id: 'kashmiri-radiance-ritual',
    kicker: 'Set 02 · Luminous Skin Ritual',
    title: 'The Kashmiri Radiance Edit',
    description:
      'Our three-step dawn-to-dusk skin ritual: first-steam Kannauj rose hydrosol, saffron radiance serum, and sandalwood night soufflé.',
    productIds: [
      'kannauj-rose-mist',
      'kumkumadi-saffron-serum',
      'saffron-sandalwood-balm',
    ],
    packagingNote: 'Includes Brass Spatula & Linen Travel Pouch',
  },
  {
    id: 'monsoon-silk-hair-ritual',
    kicker: 'Set 03 · Hair & Silk Atelier',
    title: 'The Monsoon Silk & Pearl Ritual',
    description:
      'Deep hibiscus repair mask, weightless shine elixir, and sculptural crescent brass claw with freshwater pearl pin.',
    productIds: [
      'hibiscus-argan-hair-mask',
      'hibiscus-silk-hair-elixir',
      'champagne-crescent-brass-claw',
    ],
    packagingNote: 'Hand-delivered in Silk Dustbag',
  },
];

export const BOTANICAL_INGREDIENTS: BotanicalIngredient[] = [
  {
    index: '01.',
    name: 'Pampore Kashmiri Saffron',
    origin: 'Pulwama Harvest, Kashmir',
    benefit:
      'Hand-picked crimson stigmas rich in crocin antioxidants to visibly brighten dullness and even warm undertones.',
  },
  {
    index: '02.',
    name: 'Dawn-Picked Kannauj Rose',
    origin: 'Copper-Still Hydrosol, Uttar Pradesh',
    benefit:
      'Distilled before sunrise to capture delicate volatile petals that calm skin reactivity and replenish hydration.',
  },
  {
    index: '03.',
    name: 'Crimson Hibiscus & Bhringraj',
    origin: 'Cold-Pressed Botanicals, Kerala',
    benefit:
      'Natural plant mucilage seals hair cuticles against coastal humidity while strengthening lengths from root to tip.',
  },
  {
    index: '04.',
    name: '6A-Grade 22-Momme Mulberry Silk',
    origin: 'Artisan Weave, Bengaluru',
    benefit:
      'Ultra-smooth protein fibres reduce hair friction by over half, preventing kinks and breakage overnight or on the go.',
  },
];

export const MUSE_TESTIMONIALS: MuseTestimonial[] = [
  {
    quote:
      'Royal Burgundy is the first true wine-matte that never washes out my warm olive undertone or cracks after a six-hour Mumbai dinner.',
    name: 'Ananya Deshmukh',
    city: 'Bandra, Mumbai',
    ritualUsed: 'Velvet Véra Matte Lipstick',
  },
  {
    quote:
      'Two drops of the Kumkumadi Serum under sunscreen replaced my morning illuminator. My skin stays calm and luminous even through Delhi summers.',
    name: 'Meera Kapoor',
    city: 'Khan Market, New Delhi',
    ritualUsed: 'Kumkumadi Saffron Serum',
  },
  {
    quote:
      'The Hibiscus Mask and Mulberry Silk Pillowcase completely tamed my monsoon frizz. Even the keepsake porcelain box felt like opening heirloom jewellery.',
    name: 'Kavya Nair',
    city: 'Indiranagar, Bengaluru',
    ritualUsed: 'Monsoon Silk & Pearl Ritual',
  },
];

export const INITIAL_STOREFRONT_BAG: BagItem[] = [
  {
    productId: PRODUCTS[0].id,
    name: PRODUCTS[0].name,
    shortName: PRODUCTS[0].shortName,
    detail: PRODUCTS[0].checkoutDetail,
    price: PRODUCTS[0].price,
    image: PRODUCTS[0].image,
    qty: 1,
  },
  {
    productId: PRODUCTS[5].id,
    name: PRODUCTS[5].name,
    shortName: PRODUCTS[5].shortName,
    detail: PRODUCTS[5].checkoutDetail,
    price: PRODUCTS[5].price,
    image: PRODUCTS[5].image,
    qty: 1,
  },
];

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}
