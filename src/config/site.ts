/**
 * Central configuration: business facts, contact details, products, media.
 * Unknown values are intentionally empty — UI hides anything not configured.
 *
 * MEDIA SOURCES (developer note): images/video marked "houseofcharcoal.co.uk"
 * were extracted from that reference site and pexels.com. Public availability
 * does not grant reuse permission — replace with owned/licensed media before
 * publishing. Imagery is illustrative only, not Hanuman's facilities.
 */

import emblemAsset from "@/assets/hanuman-emblem.png.asset.json";
import fullLogoAsset from "@/assets/hanuman-logo-full.png.asset.json";

export const business = {
  name: "Hanuman Charcoal Depot",
  established: 1936,
  tagline: "Since 1936 — Three Generations of Trust & Excellence",
  positioning: "Chennai’s Trusted Name in Charcoal and Industrial Supplies",
  description:
    "Established in 1936, Hanuman Charcoal Depot is a proud third-generation family business with nearly a century of experience in supplying premium-quality charcoal and industrial raw materials. Built on trust, integrity, and reliability, we serve customers across multiple industries throughout Tamil Nadu.",
  distribution:
    "With yards strategically located across Tamil Nadu, we support efficient storage, seamless distribution, and timely delivery to meet our customers’ requirements.",
};

/**
 * Brand mark, cut out of its white background so it sits straight on the dark
 * site. `mark` is the Hanuman emblem alone — it goes in the top bar next to the
 * name. `full` is the whole logo (name, product line, Since 1936) — it goes in
 * the footer. Lettering is recoloured cream so it reads on espresso.
 */

export const logo = {
  mark: emblemAsset.url,
  full: fullLogoAsset.url,
  alt: "Hanuman Charcoal Depot logo",
};

export const contact = {
  phone: "", // e.g. "+91 98765 43210"
  whatsapp: "", // digits incl. country code, e.g. "919876543210"
  email: "",
  address: "",
  formEndpoint: "", // POST JSON endpoint; when empty the form offers "Copy Enquiry"
  siteUrl: "", // e.g. "https://hanumancharcoal.in"
};

const HOC = "https://houseofcharcoal.co.uk/cdn/shop";
const PX = "https://images.pexels.com/photos";

export const media = {
  heroVideo: `${HOC}/videos/c/vp/0ebb4b920f144f4e9508c3f267ed6d37/0ebb4b920f144f4e9508c3f267ed6d37.HD-1080p-7.2Mbps-21390205.mp4?v=0`,
  heroPoster: `${HOC}/files/preview_images/0ebb4b920f144f4e9508c3f267ed6d37.thumbnail.0000000000_1600x.jpg?v=1701385795`,
  // Depot walkthrough (owned by Hanuman, hosted on Cloudinary)
  galleryVideo: "https://res.cloudinary.com/lzuksfnj/video/upload/WhatsApp_Video_2026-11-17_at_16.26.40.mp4",
  galleryPoster: "/gallery-video-poster.jpg",
  // Glowing lump charcoal (source: houseofcharcoal.co.uk "HoC_Food-0256")
  charcoalLighting: (w: number) => `${HOC}/files/HoC_Food-0256.jpg?v=1709591929&width=${w}`,
  // Charred split logs (source file "Rawcharcoal")
  charredLogs: (w: number) => `${HOC}/files/Rawcharcoal.jpg?v=1783951798&width=${w}`,
  // Charcoal lumps on white (source file named "Birchwood_Pile" — actually charcoal)
  charcoalLumps: (w: number) =>
    `${HOC}/files/Birchwood_Pile_f0bddee5-ad3f-4493-a521-8cc69f9263a9.jpg?v=1714679522&width=${w}`,
  firewood: (w: number) => `${PX}/1136464/pexels-photo-1136464.jpeg?auto=compress&w=${w}&q=80`,
  briquettes: (w: number) =>
    `${PX}/34547259/pexels-photo-34547259/free-photo-of-close-up-of-glowing-charcoal-briquettes.jpeg?auto=compress&w=${w}&q=80`,
  salt: (w: number) =>
    `${PX}/17241146/pexels-photo-17241146/free-photo-of-salt-evaporation-ponds.jpeg?auto=compress&w=${w}&q=80`,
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
    description: "Traditional wood charcoal for steady, long-burning heat in kitchens and commercial cooking.",
    image: media.charredLogs,
    alt: "Close-up of charred split logs of wood charcoal",
  },
  {
    name: "BBQ Charcoal",
    description: "Lump charcoal suited to grills, tandoors and barbecue cooking for hotels and restaurants.",
    image: media.charcoalLighting,
    alt: "Lumps of charcoal glowing orange in a grill",
  },
  {
    name: "Industrial Charcoal",
    description: "Charcoal supplied in bulk for industrial processes, metal recycling and electrical earthing.",
    image: media.charcoalLumps,
    alt: "A pile of black charcoal lumps",
  },
  {
    name: "Charcoal Briquettes",
    description: "Compressed charcoal briquettes for uniform, consistent burning.",
    image: media.briquettes,
    alt: "Charcoal briquettes glowing red-hot",
  },
  {
    name: "Industrial Salt",
    description: "Salt supplied as an industrial raw material, including for electrical earthing applications.",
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
