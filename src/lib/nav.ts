import type { Category } from "@/data/collections";

/** Collection links shown in the header, mobile menu and footer. */
export const NAV_COLLECTIONS: { label: string; category: Category }[] = [
  { label: "T-shirts", category: "t-shirts" },
  { label: "Shirts", category: "shirts" },
  { label: "Polos", category: "polos" },
  { label: "Jackets", category: "jackets" },
];
