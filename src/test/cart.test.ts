import { describe, expect, it } from "vitest";
import { addLine, cartCount, cartSubtotal, removeLine, setLineQty, type CartLine } from "@/lib/cart";

const price = (id: string) => ({ a: 1490, b: 8990 })[id];

describe("cart", () => {
  it("adds a product and merges the same colour and size into one line", () => {
    let lines: CartLine[] = [];
    lines = addLine(lines, { productId: "a", color: "Ivory", size: "M" });
    lines = addLine(lines, { productId: "a", color: "Ivory", size: "M" });
    lines = addLine(lines, { productId: "a", color: "Ivory", size: "L" });
    expect(lines).toHaveLength(2);
    expect(cartCount(lines)).toBe(3);
  });

  it("updates quantities and removes a line at zero", () => {
    let lines = addLine([], { productId: "b", color: null, size: "M" });
    const key = lines[0]?.key ?? "";
    lines = setLineQty(lines, key, 3);
    expect(lines[0]?.qty).toBe(3);
    lines = setLineQty(lines, key, 0);
    expect(lines).toHaveLength(0);
  });

  it("removes a product", () => {
    const lines = addLine([], { productId: "a", color: null, size: null });
    expect(removeLine(lines, lines[0]?.key ?? "")).toEqual([]);
  });

  it("calculates the subtotal as price times quantity across lines", () => {
    let lines = addLine([], { productId: "a", color: null, size: "M" }, 2);
    lines = addLine(lines, { productId: "b", color: null, size: "L" });
    expect(cartSubtotal(lines, price)).toBe(1490 * 2 + 8990);
  });
});
