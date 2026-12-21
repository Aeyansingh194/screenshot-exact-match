import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { filterProducts, sortProducts } from "@/lib/catalog";

describe("shop filters", () => {
  it("narrows to a category", () => {
    const result = filterProducts(products, { cat: "jackets" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === "jackets")).toBe(true);
  });

  it("filters by price range, colour, size and availability", () => {
    expect(filterProducts(products, { price: "0-2000" }).every((p) => p.price < 2000)).toBe(true);
    expect(
      filterProducts(products, { color: "Green" }).every((p) => p.colors.some((c) => c.family === "Green")),
    ).toBe(true);
    expect(
      filterProducts(products, { size: "XXL" }).every((p) =>
        p.sizes.some((s) => s.label === "XXL" && s.available),
      ),
    ).toBe(true);
    expect(filterProducts(products, { stock: "in" }).every((p) => p.inStock)).toBe(true);
  });

  it("searches by name, category and tags", () => {
    expect(filterProducts(products, { q: "quilted" }).map((p) => p.category)).toEqual(["jackets", "jackets"]);
    expect(filterProducts(products, { q: "polos" }).every((p) => p.category === "polos")).toBe(true);
    expect(filterProducts(products, { q: "safari" })).toHaveLength(1);
    expect(filterProducts(products, { q: "zzzz" })).toHaveLength(0);
  });
});

describe("shop sorting", () => {
  it("sorts by price in both directions and alphabetically", () => {
    const asc = sortProducts(products, "price-asc").map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    const desc = sortProducts(products, "price-desc").map((p) => p.price);
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
    const names = sortProducts(products, "alpha").map((p) => p.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it("puts the newest first and featured first", () => {
    expect(sortProducts(products, "newest")[0]?.slug).toBe("long-sleeve-polo");
    expect(sortProducts(products, "featured")[0]?.isFeatured).toBe(true);
  });
});

import { activeFilterCount, patchSearch } from "@/lib/catalog";
import { isValidEmail } from "@/lib/validation";

describe("shop search changes", () => {
  it("adds a filter and removes one that is cleared", () => {
    expect(patchSearch({ q: "polo", size: "M" }, { size: undefined, color: "Blue" })).toEqual({
      q: "polo",
      color: "Blue",
    });
  });

  it("counts each chosen filter, ignoring search text and sort", () => {
    expect(activeFilterCount({ q: "x", sort: "alpha", color: "Blue,Green", size: "M", stock: "in" })).toBe(4);
  });

  it("does not count the category on a collection page", () => {
    expect(activeFilterCount({ cat: "polos", price: "0-2000" }, "polos")).toBe(1);
  });
});

describe("newsletter email check", () => {
  it("accepts a normal address and rejects malformed ones", () => {
    expect(isValidEmail(" someone@example.com ")).toBe(true);
    expect(isValidEmail("someone@example")).toBe(false);
    expect(isValidEmail("someone example.com")).toBe(false);
    expect(isValidEmail("")).toBe(false);
  });
});
