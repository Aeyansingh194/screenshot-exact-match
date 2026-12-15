import tshirts from "@/assets/collection-tshirts.jpg.asset.json";
import shirts from "@/assets/collection-shirts.jpg.asset.json";
import polos from "@/assets/collection-polos.jpg.asset.json";
import jacketOlive from "@/assets/jacket-olive.jpg.asset.json";

export type Category = "t-shirts" | "shirts" | "polos" | "jackets";

export interface Collection {
  slug: Category;
  name: string;
  /** Short line for cards. */
  description: string;
  /** Longer line for the collection page. */
  intro: string;
  image: string;
  imageAlt: string;
}

export const collections: Collection[] = [
  {
    slug: "t-shirts",
    name: "T-shirts",
    description: "The quiet foundation.",
    intro: "The pieces everything else is built on. Clean lines, considered proportions.",
    image: tshirts.url,
    imageAlt: "Man in an ivory crew-neck T-shirt and dark pleated trousers",
  },
  {
    slug: "shirts",
    name: "Shirts",
    description: "Composed, never stiff.",
    intro: "Shirts that carry themselves well, buttoned up or worn open.",
    image: shirts.url,
    imageAlt: "Man in an off-white shirt seated in a library",
  },
  {
    slug: "polos",
    name: "Polos",
    description: "Ease with intent.",
    intro: "The polo, reconsidered for the man who dresses with purpose.",
    image: polos.url,
    imageAlt: "Man in a burgundy polo on a stone terrace",
  },
  {
    slug: "jackets",
    name: "Jackets",
    description: "Presence, layered.",
    intro: "Outer layers with character. The piece that finishes the thought.",
    image: jacketOlive.url,
    imageAlt: "Olive green quilted jacket with a brown collar",
  },
];

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function categoryName(slug: Category): string {
  return getCollection(slug)?.name ?? slug;
}
