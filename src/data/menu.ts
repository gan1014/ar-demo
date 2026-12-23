export type MenuCategoryId =
  | "biryani"
  | "grills"
  | "chinese"
  | "ghee-rice"
  | "parotta"
  | "sides";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  priceInr: number;
  description: string;
  tag?: string;
  isVeg?: boolean;
}

export interface SignatureDish {
  number: string;
  title: string;
  italicAccent: string;
  priceInr: number;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: "tall" | "wide" | "arch";
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "biryani",
    label: "Dum Biryani",
    subtitle: "Wood-fired copper deg biryani served with brinjal thokku & onion raita",
  },
  {
    id: "grills",
    label: "Charcoal Grills",
    subtitle: "Live ember-roasted kebabs, whole al-faham & smoky tikkas",
  },
  {
    id: "chinese",
    label: "Wok Chinese",
    subtitle: "High-flame street-style noodles, fried rice & crisp starters",
  },
  {
    id: "ghee-rice",
    label: "Ghee Rice",
    subtitle: "Fragrant clarified-butter rice paired with rich pepper gravies",
  },
  {
    id: "parotta",
    label: "Parotta",
    subtitle: "Hand-tossed flaky Madurai & Ceylon parottas off the iron tawa",
  },
  {
    id: "sides",
    label: "Sides & Beverages",
    subtitle: "Cooling classics, traditional gravies & sweet finishes",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Biryani
  {
    id: "mutton-dum-biryani",
    category: "biryani",
    name: "AR Minar Mutton Dum Biryani",
    priceInr: 340,
    description:
      "Tender bone-in goat cuts slow-cooked with saffron-infused basmati, caramelised onions, mint & whole spices.",
    tag: "House Signature",
  },
  {
    id: "chicken-dum-biryani",
    category: "biryani",
    name: "Royal Chicken Dum Biryani",
    priceInr: 250,
    description:
      "Succulent marinated chicken layered beneath fragrant long-grain rice, finished with pure ghee.",
    tag: "Bestseller",
  },
  {
    id: "chicken-65-biryani",
    category: "biryani",
    name: "Chicken 65 Biryani",
    priceInr: 280,
    description:
      "Aromatic kuska dum rice crowned with crisp, curry-leaf tossed Chennai-style Chicken 65.",
  },
  {
    id: "prawn-biryani",
    category: "biryani",
    name: "Coastal Prawn Dum Biryani",
    priceInr: 360,
    description:
      "Juicy tiger prawns simmered in coastal masala and sealed with fluffy aged basmati.",
  },
  {
    id: "egg-dum-biryani",
    category: "biryani",
    name: "Masala Egg Dum Biryani",
    priceInr: 200,
    description:
      "Roasted spiced farm eggs nestled in richly seasoned dum rice with raita and salna.",
  },
  {
    id: "veg-subz-biryani",
    category: "biryani",
    name: "Subz Hyderabadi Dum Biryani",
    priceInr: 210,
    description:
      "Seasonal vegetables, paneer cubes & fried cashews steamed gently with saffron and rose water.",
    isVeg: true,
  },

  // Grills
  {
    id: "full-alfaham",
    category: "grills",
    name: "Charcoal Al-Faham Chicken (Half / Full)",
    priceInr: 460,
    description:
      "Arabian-spiced chicken flame-grilled over live coconut-shell charcoal, served with garlic toum & kuboos.",
    tag: "Live Ember",
  },
  {
    id: "pepper-grill-chicken",
    category: "grills",
    name: "Black Pepper Grill Chicken (Half)",
    priceInr: 260,
    description:
      "Rotisserie-roasted chicken glazed with freshly cracked Tellicherry pepper and herb butter.",
  },
  {
    id: "chicken-tikka",
    category: "grills",
    name: "Smoky Chicken Tikka",
    priceInr: 270,
    description:
      "Boneless thigh fillets marinated in hung curd and Kashmiri chilli, charred to tender perfection.",
  },
  {
    id: "hariyali-kebab",
    category: "grills",
    name: "Mint & Coriander Hariyali Kebab",
    priceInr: 280,
    description:
      "Vibrant green herb-marinated skewers finished with chaat masala and lime.",
  },
  {
    id: "paneer-tikka",
    category: "grills",
    name: "Charred Paneer Tikka",
    priceInr: 240,
    description:
      "Thick cottage cheese slabs grilled with bell peppers and red onions in ajwain-yoghurt marinade.",
    isVeg: true,
  },

  // Chinese
  {
    id: "schezwan-chicken-rice",
    category: "chinese",
    name: "Schezwan Chicken Fried Rice",
    priceInr: 220,
    description:
      "High-flame wok-tossed rice with roasted garlic, house red chilli paste & charred chicken strips.",
    tag: "Late Night Favourite",
  },
  {
    id: "chicken-hakka-noodles",
    category: "chinese",
    name: "Wok-Charred Chicken Noodles",
    priceInr: 220,
    description:
      "Springy noodles tossed with crunchy cabbage, spring onions, soy & white pepper.",
  },
  {
    id: "chilli-chicken-dry",
    category: "chinese",
    name: "Crisp Chilli Chicken (Dry)",
    priceInr: 240,
    description:
      "Velveted chicken tossed in fiery green chillies, ginger, garlic & dark soy glaze.",
  },
  {
    id: "dragon-paneer",
    category: "chinese",
    name: "Dragon Paneer",
    priceInr: 230,
    description:
      "Crispy paneer batons glazed in sweet-spicy chilli sauce with toasted cashews.",
    isVeg: true,
  },

  // Ghee Rice
  {
    id: "classic-neychoru",
    category: "ghee-rice",
    name: "Aromatic Malabar Ghee Rice",
    priceInr: 180,
    description:
      "Short-grain jeerakasala rice cooked in pure cow ghee with cloves, cardamom, raisins & fried cashews.",
    isVeg: true,
  },
  {
    id: "ghee-rice-mutton-chukka",
    category: "ghee-rice",
    name: "Ghee Rice & Mutton Pepper Roast",
    priceInr: 360,
    description:
      "Our signature pairing: fragrant ghee rice alongside slow-roasted black pepper mutton.",
    tag: "Chef Pairing",
  },
  {
    id: "ghee-rice-chicken-curry",
    category: "ghee-rice",
    name: "Ghee Rice & Pallikaranai Chicken Masala",
    priceInr: 280,
    description:
      "Silky ghee rice paired with homestyle roasted-coconut chicken gravy.",
  },

  // Parotta
  {
    id: "flaky-bun-parotta",
    category: "parotta",
    name: "Madurai Bun Parotta (2 Pcs)",
    priceInr: 90,
    description:
      "Thick, cloud-soft layered parotta crisped on cast iron and served with rich Madurai salna.",
    tag: "Must Try",
    isVeg: true,
  },
  {
    id: "kothu-chicken-parotta",
    category: "parotta",
    name: "Chicken Kothu Parotta",
    priceInr: 220,
    description:
      "Shredded flaky parotta minced on the hot tawa with eggs, spiced chicken, curry leaves & salna.",
  },
  {
    id: "ceylon-egg-parotta",
    category: "parotta",
    name: "Ceylon Egg Stuffed Parotta",
    priceInr: 140,
    description:
      "Thinly stretched dough folded around seasoned beaten egg and pan-toasted golden.",
  },
  {
    id: "nool-parotta",
    category: "parotta",
    name: "Nool (Thread) Parotta (2 Pcs)",
    priceInr: 110,
    description:
      "Delicate hand-spun strands coiled and crisped to shatter at the touch of your fingers.",
    isVeg: true,
  },

  // Sides & Beverages
  {
    id: "chicken-65-starter",
    category: "sides",
    name: "Chennai Chicken 65 (Boneless)",
    priceInr: 230,
    description:
      "Crisp-fried ginger-garlic marinated morsels tempered with green chillies and curry leaves.",
  },
  {
    id: "bread-halwa",
    category: "sides",
    name: "Shahi Bread Halwa",
    priceInr: 110,
    description:
      "Slow-caramelised ghee bread pudding steeped in cardamom syrup and roasted cashews.",
    isVeg: true,
  },
  {
    id: "nannari-sarbath",
    category: "sides",
    name: "Chilled Nannari Mint Cooler",
    priceInr: 70,
    description:
      "Traditional sarsaparilla root syrup shaken with fresh lemon juice, sabja seeds & mint.",
    isVeg: true,
  },
  {
    id: "rose-milk",
    category: "sides",
    name: "Madurai Badam Rose Milk",
    priceInr: 90,
    description:
      "Velvety chilled milk infused with Damascus rose essence and crushed almonds.",
    isVeg: true,
  },
];

export const SIGNATURE_SHOWCASE: SignatureDish[] = [
  {
    number: "01",
    title: "Mutton Dum",
    italicAccent: "Biryani",
    priceInr: 340,
    category: "Copper Deg Classic",
    description:
      "Saffron-kissed long-grain rice, tender bone-in mutton, fried shallots & mint sealed under dough.",
    image: "/images/dish-biryani.jpg",
    imageAlt: "AR Minar Mutton Dum Biryani plated on dark stone",
  },
  {
    number: "02",
    title: "Charcoal",
    italicAccent: "Al-Faham",
    priceInr: 460,
    category: "Live Ember Grill",
    description:
      "Smoky Arabian-spiced chicken blistered over coconut-shell embers, served with whipped garlic toum.",
    image: "/images/dish-grill.jpg",
    imageAlt: "Charcoal grilled chicken and kebabs",
  },
  {
    number: "03",
    title: "Wok Schezwan",
    italicAccent: "Noodles",
    priceInr: 220,
    category: "High-Flame Chinese",
    description:
      "Smoky iron-wok noodles tossed with crisp scallions, roasted garlic & house chilli oil.",
    image: "/images/dish-chinese.jpg",
    imageAlt: "High-flame wok Chinese noodles and starters",
  },
  {
    number: "04",
    title: "Malabar",
    italicAccent: "Ghee Rice",
    priceInr: 180,
    category: "Pure Cow Ghee",
    description:
      "Golden jeerakasala rice studded with fried cashews and raisins, made for rich pepper roasts.",
    image: "/images/dish-ghee-rice.jpg",
    imageAlt: "Fragrant Malabar ghee rice with cashews",
  },
  {
    number: "05",
    title: "Madurai Bun",
    italicAccent: "Parotta",
    priceInr: 90,
    category: "Tawa Craft",
    description:
      "Hand-tossed, hundred-layer flaky parotta crisped in ghee and paired with slow-simmered salna.",
    image: "/images/dish-parotta.jpg",
    imageAlt: "Flaky layered Madurai parotta with salna",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Midnight Copper Deg",
    category: "Dum Kitchen",
    caption: "Fresh handi unsealed at 10:30 PM for late-evening family diners.",
    image: "/images/craft-dum.jpg",
    imageAlt: "Copper dum biryani pot with aromatic steam",
    aspect: "arch",
  },
  {
    id: "gal-2",
    title: "Chiaroscuro Royal Platter",
    category: "Signature Biryani",
    caption: "Plated with roasted eggs, crispy shallots, mint & house brinjal thokku.",
    image: "/images/hero-biryani.jpg",
    imageAlt: "Royal biryani platter on dark pedestal",
    aspect: "tall",
  },
  {
    id: "gal-3",
    title: "Embers & Charcoal Skewers",
    category: "Grill Station",
    caption: "Live charcoal grilling from dusk until 1:00 AM.",
    image: "/images/dish-grill.jpg",
    imageAlt: "Charcoal grill skewers over glowing embers",
    aspect: "wide",
  },
  {
    id: "gal-4",
    title: "The Pallikaranai Dining Room",
    category: "Atmosphere",
    caption: "Warm, unhurried tables designed for families and late-night conversations.",
    image: "/images/room-ambience.jpg",
    imageAlt: "Warm ambient dining room interior",
    aspect: "wide",
  },
  {
    id: "gal-5",
    title: "Golden Ghee & Cashew Roast",
    category: "Ghee Rice",
    caption: "Pure ghee, whole cardamom & crisp golden shallots.",
    image: "/images/dish-ghee-rice.jpg",
    imageAlt: "Ghee rice garnished with cashews and fried onions",
    aspect: "tall",
  },
  {
    id: "gal-6",
    title: "Tawa Layers & Salna",
    category: "Parotta Craft",
    caption: "Hand-flung dough folded and crisped to order.",
    image: "/images/dish-parotta.jpg",
    imageAlt: "Layered parotta served with spiced salna",
    aspect: "arch",
  },
];
