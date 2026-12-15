import jacketOlive from "@/assets/jacket-olive.jpg.asset.json";
import jacketRust from "@/assets/jacket-rust.jpg.asset.json";
import type { Category } from "./collections";

export interface ProductColor {
  name: string;
  hex: string;
  /** Broad colour group used by the shop filter. */
  family: string;
}

export interface ProductSize {
  label: string;
  available: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** Price in INR. */
  price: number;
  description: string;
  /** Empty when photography has not been supplied: a neutral placeholder is shown. */
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  inStock: boolean;
  tags: string[];
  isNew: boolean;
  isFeatured: boolean;
  /** ISO date, used for "Newest". */
  addedOn: string;
  /** True for sample listings awaiting real product details. */
  sample: boolean;
}

const C = {
  ivory: { name: "Ivory", hex: "#EAE5DA", family: "Neutral" },
  taupe: { name: "Taupe", hex: "#A99C84", family: "Neutral" },
  white: { name: "White", hex: "#F7F5F0", family: "White" },
  obsidian: { name: "Obsidian", hex: "#171715", family: "Black" },
  espresso: { name: "Espresso", hex: "#49332F", family: "Brown" },
  rust: { name: "Rust Brown", hex: "#8A4A32", family: "Brown" },
  oxblood: { name: "Oxblood", hex: "#632F37", family: "Burgundy" },
  olive: { name: "Olive Green", hex: "#4A4A35", family: "Green" },
  navy: { name: "Navy", hex: "#1F2A3A", family: "Blue" },
  paleBlue: { name: "Pale Blue", hex: "#BFCBD6", family: "Blue" },
} satisfies Record<string, ProductColor>;

export const COLOR_FAMILIES: { name: string; hex: string }[] = [
  { name: "Neutral", hex: "#C9BFAA" },
  { name: "White", hex: "#F7F5F0" },
  { name: "Black", hex: "#171715" },
  { name: "Brown", hex: "#6B4433" },
  { name: "Burgundy", hex: "#632F37" },
  { name: "Green", hex: "#4A4A35" },
  { name: "Blue", hex: "#1F2A3A" },
];

export const ALL_SIZES = ["S", "M", "L", "XL", "XXL"] as const;

function sizes(unavailable: string[] = []): ProductSize[] {
  return ALL_SIZES.map((label) => ({ label, available: !unavailable.includes(label) }));
}

const SAMPLE_NOTE = "Sample listing. Photography and full product details to follow.";

export const products: Product[] = [
  {
    id: "p-jacket-olive",
    slug: "quilted-jacket-olive-green",
    name: "Quilted Jacket — Olive Green",
    category: "jackets",
    price: 8990,
    description:
      "A diamond-quilted jacket in olive green with a brown contrast collar, gold-toned snap buttons and flap pockets.",
    images: [jacketOlive.url],
    colors: [C.olive],
    sizes: sizes(["XXL"]),
    inStock: true,
    tags: ["quilted", "jacket", "olive", "green", "outerwear", "heritage"],
    isNew: true,
    isFeatured: true,
    addedOn: "2026-12-01",
    sample: false,
  },
  {
    id: "p-jacket-rust",
    slug: "quilted-safari-jacket-rust-brown",
    name: "Quilted Safari Jacket — Rust Brown",
    category: "jackets",
    price: 8990,
    description:
      "A diamond-quilted safari jacket in rust brown with a dark contrast collar, snap front and flap pocket.",
    images: [jacketRust.url],
    colors: [C.rust],
    sizes: sizes(["S"]),
    inStock: true,
    tags: ["quilted", "safari", "jacket", "rust", "brown", "outerwear"],
    isNew: true,
    isFeatured: true,
    addedOn: "2026-11-13",
    sample: false,
  },
  {
    id: "p-jacket-harrington",
    slug: "harrington-jacket",
    name: "Harrington Jacket",
    category: "jackets",
    price: 7490,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.navy, C.taupe],
    sizes: sizes(),
    inStock: false,
    tags: ["jacket", "outerwear", "harrington"],
    isNew: false,
    isFeatured: false,
    addedOn: "2026-08-20",
    sample: true,
  },
  {
    id: "p-tee-crew",
    slug: "essential-crew-t-shirt",
    name: "Essential Crew T-shirt",
    category: "t-shirts",
    price: 1490,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.ivory, C.obsidian, C.taupe],
    sizes: sizes(),
    inStock: true,
    tags: ["tee", "crew", "essential", "everyday"],
    isNew: false,
    isFeatured: true,
    addedOn: "2026-09-02",
    sample: true,
  },
  {
    id: "p-tee-pocket",
    slug: "relaxed-pocket-t-shirt",
    name: "Relaxed Pocket T-shirt",
    category: "t-shirts",
    price: 1790,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.white, C.espresso],
    sizes: sizes(["S"]),
    inStock: true,
    tags: ["tee", "pocket", "relaxed"],
    isNew: false,
    isFeatured: false,
    addedOn: "2026-09-18",
    sample: true,
  },
  {
    id: "p-tee-mock",
    slug: "mock-neck-t-shirt",
    name: "Mock Neck T-shirt",
    category: "t-shirts",
    price: 1990,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.obsidian, C.oxblood],
    sizes: sizes(["XXL"]),
    inStock: true,
    tags: ["tee", "mock neck", "layering"],
    isNew: true,
    isFeatured: false,
    addedOn: "2026-11-25",
    sample: true,
  },
  {
    id: "p-tee-long",
    slug: "long-sleeve-t-shirt",
    name: "Long Sleeve T-shirt",
    category: "t-shirts",
    price: 2190,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.navy, C.ivory],
    sizes: sizes(),
    inStock: true,
    tags: ["tee", "long sleeve", "layering"],
    isNew: false,
    isFeatured: false,
    addedOn: "2026-10-05",
    sample: true,
  },
  {
    id: "p-shirt-button-down",
    slug: "classic-button-down-shirt",
    name: "Classic Button-Down Shirt",
    category: "shirts",
    price: 3290,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.white, C.paleBlue],
    sizes: sizes(),
    inStock: true,
    tags: ["shirt", "button-down", "classic", "smart"],
    isNew: false,
    isFeatured: true,
    addedOn: "2026-09-10",
    sample: true,
  },
  {
    id: "p-shirt-band",
    slug: "band-collar-shirt",
    name: "Band Collar Shirt",
    category: "shirts",
    price: 3490,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.ivory, C.olive],
    sizes: sizes(["XL", "XXL"]),
    inStock: true,
    tags: ["shirt", "band collar", "minimal"],
    isNew: true,
    isFeatured: false,
    addedOn: "2026-11-20",
    sample: true,
  },
  {
    id: "p-shirt-camp",
    slug: "camp-collar-shirt",
    name: "Camp Collar Shirt",
    category: "shirts",
    price: 3190,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.taupe, C.espresso],
    sizes: sizes(),
    inStock: true,
    tags: ["shirt", "camp collar", "resort", "relaxed"],
    isNew: false,
    isFeatured: false,
    addedOn: "2026-08-30",
    sample: true,
  },
  {
    id: "p-shirt-stripe",
    slug: "fine-stripe-shirt",
    name: "Fine Stripe Shirt",
    category: "shirts",
    price: 3690,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.paleBlue],
    sizes: sizes(),
    inStock: false,
    tags: ["shirt", "stripe", "smart"],
    isNew: false,
    isFeatured: false,
    addedOn: "2026-07-15",
    sample: true,
  },
  {
    id: "p-polo-signature",
    slug: "signature-polo",
    name: "Signature Polo",
    category: "polos",
    price: 2490,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.oxblood, C.ivory, C.navy],
    sizes: sizes(),
    inStock: true,
    tags: ["polo", "signature", "classic"],
    isNew: false,
    isFeatured: true,
    addedOn: "2026-09-25",
    sample: true,
  },
  {
    id: "p-polo-long",
    slug: "long-sleeve-polo",
    name: "Long Sleeve Polo",
    category: "polos",
    price: 2990,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.espresso, C.obsidian],
    sizes: sizes(["S"]),
    inStock: true,
    tags: ["polo", "long sleeve", "layering"],
    isNew: true,
    isFeatured: true,
    addedOn: "2026-12-05",
    sample: true,
  },
  {
    id: "p-polo-contrast",
    slug: "contrast-collar-polo",
    name: "Contrast Collar Polo",
    category: "polos",
    price: 2690,
    description: SAMPLE_NOTE,
    images: [],
    colors: [C.ivory, C.olive],
    sizes: sizes(),
    inStock: true,
    tags: ["polo", "contrast collar"],
    isNew: false,
    isFeatured: false,
    addedOn: "2026-10-12",
    sample: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
