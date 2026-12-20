import type { Category } from "@/data/collections";
import type { Product } from "@/data/products";

/** Shop filters live in the URL. Every field is optional; lists are comma-separated. */
export type ShopSearch = {
  q?: string;
  sort?: string;
  cat?: string;
  color?: string;
  size?: string;
  price?: string;
  stock?: string;
};

export type ShopSearchPatch = Partial<Record<keyof ShopSearch, string | undefined>>;

const KEYS = ["q", "sort", "cat", "color", "size", "price", "stock"] as const;

export function parseShopSearch(raw: Record<string, unknown>): ShopSearch {
  const out: ShopSearch = {};
  for (const key of KEYS) {
    const value = raw[key];
    if (typeof value === "string" || typeof value === "number") {
      const text = String(value);
      if (text.trim() !== "") out[key] = text;
    }
  }
  return out;
}

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "alpha", label: "Alphabetical" },
] as const;

export const PRICE_RANGES = [
  { value: "0-2000", label: "Under ₹2,000" },
  { value: "2000-3500", label: "₹2,000 – ₹3,500" },
  { value: "3500-8000", label: "₹3,500 – ₹8,000" },
  { value: "8000-", label: "₹8,000 and above" },
] as const;

export function toList(value: string | undefined): string[] {
  return value ? value.split(",").filter(Boolean) : [];
}

export function toggleInList(value: string | undefined, item: string): string | undefined {
  const list = toList(value);
  const next = list.includes(item) ? list.filter((v) => v !== item) : [...list, item];
  return next.length ? next.join(",") : undefined;
}

export function matchesQuery(product: Product, query: string): boolean {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const haystack = [product.name, product.category, product.category.replace("-", ""), ...product.tags]
    .join(" ")
    .toLowerCase();
  return tokens.every((t) => haystack.includes(t));
}

export function filterProducts(
  all: Product[],
  search: ShopSearch,
  fixedCategory?: Category,
): Product[] {
  const cats = fixedCategory ? [fixedCategory] : toList(search.cat);
  const colors = toList(search.color);
  const sizes = toList(search.size);
  const [minRaw, maxRaw] = (search.price ?? "").split("-");
  const min = minRaw ? Number(minRaw) : 0;
  const max = maxRaw ? Number(maxRaw) : Number.POSITIVE_INFINITY;

  return all.filter((p) => {
    if (cats.length && !cats.includes(p.category)) return false;
    if (search.price && (p.price < min || p.price >= max)) return false;
    if (colors.length && !p.colors.some((c) => colors.includes(c.family))) return false;
    if (sizes.length && !p.sizes.some((s) => s.available && sizes.includes(s.label))) return false;
    if (search.stock === "in" && !p.inStock) return false;
    if (search.q && !matchesQuery(p, search.q)) return false;
    return true;
  });
}

export function sortProducts(list: Product[], sort: string | undefined): Product[] {
  const out = [...list];
  switch (sort) {
    case "newest":
      return out.sort((a, b) => b.addedOn.localeCompare(a.addedOn));
    case "price-asc":
      return out.sort((a, b) => a.price - b.price);
    case "price-desc":
      return out.sort((a, b) => b.price - a.price);
    case "alpha":
      return out.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return out.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }
}

const FILTER_KEYS = ["cat", "color", "size", "price", "stock"] as const;

/** Merges a change into the current shop search, dropping emptied fields. */
export function patchSearch(prev: ShopSearch, patch: ShopSearchPatch): ShopSearch {
  const merged: Partial<Record<keyof ShopSearch, string | undefined>> = { ...prev, ...patch };
  const out: ShopSearch = {};
  for (const key of KEYS) {
    const value = merged[key];
    if (value) out[key] = value;
  }
  return out;
}

/** A patch that clears every filter but keeps the search text and sort order. */
export const CLEAR_FILTERS: ShopSearchPatch = {
  cat: undefined,
  color: undefined,
  size: undefined,
  price: undefined,
  stock: undefined,
};

/** Number of filter choices in effect, for the "Filters (n)" label. */
export function activeFilterCount(search: ShopSearch, fixedCategory?: Category): number {
  let n = 0;
  for (const key of FILTER_KEYS) {
    if (key === "cat" && fixedCategory) continue;
    if (key === "price" || key === "stock") n += search[key] ? 1 : 0;
    else n += toList(search[key]).length;
  }
  return n;
}
