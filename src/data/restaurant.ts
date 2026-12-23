export const RESTAURANT = {
  name: "AR Minar Family Restaurant",
  shortName: "AR Minar",
  tagline: "Slow-simmered Dum Biryani, charcoal grills & late-night family dining.",
  seoDescription:
    "AR Minar Family Restaurant in Pallikaranai, Chennai — serving aromatic wood-fired dum biryani, charcoal grills, crispy parotta, and comforting Indo-Chinese classics daily from 7:00 AM to 1:00 AM.",
  location: {
    neighborhood: "Pallikaranai",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600100",
    addressLine1: "No. 142, Velachery Main Road",
    addressLine2: "Near Kamakshi Hospital, Pallikaranai",
    fullAddress:
      "No. 142, Velachery Main Road, Near Kamakshi Hospital, Pallikaranai, Chennai, Tamil Nadu 600100",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=AR+Minar+Family+Restaurant+Pallikaranai+Chennai",
  },
  hours: {
    display: "7:00 AM – 1:00 AM",
    days: "Monday – Sunday",
    openHourIST: 7,
    closeHourIST: 1, // 1:00 AM next day
    note: "Open daily until 1:00 AM IST for family dinners & late-night cravings.",
  },
  contact: {
    phoneDisplay: "+91 44 2246 0198",
    phoneHref: "tel:+914422460198",
    email: "hello@arminar.in",
  },
  pricingNote: "Demo INR pricing · 0% GST · Dine-in & Takeaway",
};

export interface CraftStage {
  index: string;
  label: string;
  title: string;
  italicWord: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CRAFT_STAGES: CraftStage[] = [
  {
    index: "01",
    label: "THE GRAIN",
    title: "Aged Seeraga Samba &",
    italicWord: "basmati",
    description:
      "Every handi begins with aged long-grain rice washed three times and soaked to exact tenderness, ready to drink in saffron milk and marrow.",
    image: "/images/craft-dum.jpg",
    imageAlt: "Aged aromatic rice and saffron preparation in copper vessel",
  },
  {
    index: "02",
    label: "THE MARINADE",
    title: "Stone-ground spices &",
    italicWord: "yoghurt",
    description:
      "Fresh mint, coriander, browned shallots, and whole Tellicherry spices rest overnight with tender cuts so flavour penetrates to the bone.",
    image: "/images/dish-biryani.jpg",
    imageAlt: "Richly spiced dum biryani platter with herbs",
  },
  {
    index: "03",
    label: "THE SEAL",
    title: "Slow charcoal",
    italicWord: "dum",
    description:
      "Heavy copper degs are sealed tight with wheat dough and rested over glowing embers—trapping rising steam until every grain stands separate.",
    image: "/images/dish-grill.jpg",
    imageAlt: "Charcoal embers and smoky tandoori grill skewers",
  },
  {
    index: "04",
    label: "THE TABLE",
    title: "Served warm until",
    italicWord: "1:00 AM",
    description:
      "From early morning breakfasts to post-midnight family feasts on Velachery Main Road, every plate arrives unhurried and generous.",
    image: "/images/room-ambience.jpg",
    imageAlt: "Warmly lit evening dining room at AR Minar Family Restaurant",
  },
];

export interface HighlightMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const HIGHLIGHTS: HighlightMetric[] = [
  {
    id: "hours",
    value: "18 hrs",
    label: "Daily Kitchen Service",
    detail: "Open 7:00 AM to 1:00 AM every day of the week in Pallikaranai.",
  },
  {
    id: "dum",
    value: "4 hrs",
    label: "Slow Dum & Prep",
    detail: "Fresh handi batches layered continuously for lunch, dinner & late night.",
  },
  {
    id: "gst",
    value: "0% GST",
    label: "Transparent Billing",
    detail: "Honest family pricing in INR with zero hidden service charges.",
  },
  {
    id: "crafts",
    value: "5",
    label: "Signature Kitchens",
    detail: "Dum Biryani, Charcoal Grills, Wok Chinese, Ghee Rice & Flaky Parotta.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What are your opening hours in Pallikaranai?",
    answer:
      "AR Minar Family Restaurant is open daily from 7:00 AM to 1:00 AM IST, including weekends and public holidays, serving breakfast, lunch, family dinners, and late-night takeaway.",
  },
  {
    question: "Do you serve both dine-in and takeaway?",
    answer:
      "Yes. Our family dining hall welcomes groups of all sizes, and every item on our menu—from single biryani plates to family buckets and charcoal grills—is packed fresh for takeaway.",
  },
  {
    question: "Is parking available near the restaurant?",
    answer:
      "Yes, convenient two-wheeler and car parking is available right along Velachery Main Road near Kamakshi Hospital.",
  },
  {
    question: "Are there vegetarian options alongside your signature biryani?",
    answer:
      "Absolutely. Alongside our Mutton and Chicken Dum Biryani and charcoal grills, we prepare Paneer Tikka, Veg Pulao, Ghee Rice, Mushroom Pepper Fry, Parotta with veg kurma, and Indo-Chinese classics.",
  },
  {
    question: "Do you take bulk or family celebration orders?",
    answer:
      "Yes, we prepare custom handi and bucket orders for family gatherings, office lunches, and weekend celebrations. Call us or drop by the counter a few hours ahead.",
  },
];
