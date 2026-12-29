/**
 * Central configuration: business facts, contact details, products and media.
 * Unknown business values remain empty until the owner supplies them.
 * Product photos are Pexels-licensed and self-hosted; see ASSET_CREDITS.md.
 * The depot video/poster are business-provided media and still require owner
 * confirmation of publication and any identifiable third-party permissions.
 * All product imagery is illustrative, not a representation of depot stock.
 */

export const business = {
  name: "Hanuman Charcoal Depot",
  established: 1936,
  gstin: "33AAMFH0755P1ZZ",
  owners: ["D. Ganesh Prasad", "D. Santhosh Kumar"],
  tagline: "Since 1936 — Three Generations of Trust & Excellence",
  positioning: "Chennai’s Trusted Name in Charcoal and Industrial Supplies",
  description:
    "Established in 1936, Hanuman Charcoal Depot is a proud third-generation family business with nearly a century of experience in supplying premium-quality charcoal and industrial raw materials. Built on trust, integrity, and reliability, we serve customers across multiple industries throughout Tamil Nadu.",
  distribution:
    "Our multiple manufacturing units support ongoing production activities, helping maintain consistent product availability and meet commercial and industrial requirements.",
};

/**
 * Brand mark, cut out of its white background so it sits straight on the dark
 * site. `mark` is the Hanuman emblem alone — it goes in the top bar next to the
 * name. `full` is the whole logo (name, product line, Since 1936) — it goes in
 * the footer. Lettering is recoloured cream so it reads on espresso.
 */

export const logo = {
  mark: "/hanuman-emblem.png",
  full: "/hanuman-logo-full.png",
  alt: "Hanuman Charcoal Depot logo",
};

export const contact = {
  landline: "044-25354243",
  phone: "9840183050",
  alternatePhone: "9444366806",
  whatsapp: "919840183050",
  email: "hanumancharcoaldepot@gmail.com",
  address: "New No. 64, Old No. 73, Rasappa Chetty Street, Park Town, Chennai – 600003, Tamil Nadu, India",
  hours: ["Monday–Saturday: 9:00 AM–8:00 PM", "Sunday: Closed"],
  siteUrl: (import.meta.env["VITE_SITE_URL"] || "https://www.hanumancharcoaldepot.com")
    .trim()
    .replace(/\/+$/, ""),
};

export const googleReviews = {
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hanuman+Charcoal+Depot+Park+Town+Chennai&query_place_id=ChIJP2dNbgBvUjoRE8J4NLkPnSQ",
  items: [
    {
      title: "BBQ Charcoal",
      segment: "Hotel & Restaurant · Chennai",
      rating: 5,
      text: "Best quality BBQ charcoal in Chennai. Fast delivery.",
    },
    {
      title: "Industrial Supply",
      segment: "Industrial Buyer · Tamil Nadu",
      rating: 5,
      text: "Excellent service and reliable bulk supply of industrial charcoal and salt.",
    },
    {
      title: "Wholesale Charcoal",
      segment: "Wholesale Buyer · Chennai",
      rating: 5,
      text: "Good quality firewood charcoal at fair wholesale prices. Always on time.",
    },
  ],
};

const localImage = (name: string) => (width: number) => `/images/${name}-${width}.webp`;

export const media = {
  // Restored original hero media references.
  heroVideo:
    "https://houseofcharcoal.co.uk/cdn/shop/videos/c/vp/0ebb4b920f144f4e9508c3f267ed6d37/0ebb4b920f144f4e9508c3f267ed6d37.HD-1080p-7.2Mbps-21390205.mp4?v=0",
  heroPoster:
    "https://houseofcharcoal.co.uk/cdn/shop/files/preview_images/0ebb4b920f144f4e9508c3f267ed6d37.thumbnail.0000000000_1600x.jpg?v=1701385795",
  galleryVideo:
    "https://res.cloudinary.com/lzuksfnj/video/upload/WhatsApp_Video_2026-11-17_at_16.26.40.mp4",
  galleryPoster: "/gallery-video-poster.jpg",
  // Responsive WebP product imagery is hosted locally. Source records: ASSET_CREDITS.md.
  charcoalLighting: localImage("burning-charcoal"),
  charredLogs: localImage("logs"),
  charcoalLumps: localImage("charcoal-pile"),
  firewood: localImage("firewood"),
  briquettes: localImage("briquettes"),
  salt: localImage("salt"),
};

export type Product = {
  name: string;
  description: string;
  image: (w: number) => string;
  alt: string;
};

export const products: Product[] = [
  {
    name: "Firewood Charcoal",
    description:
      "Traditional wood charcoal for steady, long-burning heat in kitchens and commercial cooking.",
    image: media.charredLogs,
    alt: "Piled hardwood logs",
  },
  {
    name: "BBQ Charcoal",
    description:
      "Lump charcoal suited to grills, tandoors and barbecue cooking for hotels and restaurants.",
    image: media.charcoalLighting,
    alt: "Burning charcoal and firewood in a grill",
  },
  {
    name: "Industrial Charcoal",
    description:
      "Charcoal supplied in bulk for industrial processes, metal recycling and electrical earthing.",
    image: media.charcoalLumps,
    alt: "A pile of chopped black charcoal pieces",
  },
  {
    name: "Charcoal Briquettes",
    description: "Compressed charcoal briquettes for uniform, consistent burning.",
    image: media.briquettes,
    alt: "Charcoal briquettes glowing red-hot",
  },
  {
    name: "Industrial Salt",
    description:
      "Salt supplied as an industrial raw material, including for electrical earthing applications.",
    image: media.salt,
    alt: "Mounds of salt beside evaporation ponds",
  },
  {
    name: "Firewood",
    description: "Seasoned firewood for commercial kitchens, industries and wholesale buyers.",
    image: media.firewood,
    alt: "A stacked pile of split firewood",
  },
];

export const productOptions = [...products.map((p) => p.name), "Multiple Products"];

export const industries = [
  "Hotels & Restaurants",
  "Leading Star Hotels",
  "Metal Recycling Industry",
  "Electrical Earthing Industry",
  "Lime Industry",
  "Wholesale & Retail Customers",
];

export const nav = [
  { label: "Our Story", href: "#story" },
  { label: "Products", href: "#products" },
  { label: "Industries", href: "#industries" },
  { label: "Gallery", href: "#gallery" },
  { label: "Distribution", href: "#distribution" },
];

export const launchBanner = {
  // Active for the New Year / temple festival shop holiday notice (30 Dec 2026 – 1 Jan 2027 IST)
  startsAt: "2026-12-30T00:00:00+05:30",
  endsAt: "2027-01-01T23:59:59+05:30",
  badge: "Notice",
  items: [
    "Hanuman Charcoal Depot will remain closed on 1st January 2027 (Friday) due to the temple festival. Kindly place your orders by 31st December 2026. Thank you for your understanding!",
  ],
};
