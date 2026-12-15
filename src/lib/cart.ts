export interface CartLine {
  key: string;
  productId: string;
  color: string | null;
  size: string | null;
  qty: number;
}

export const MAX_QTY = 10;

export function lineKey(productId: string, color: string | null, size: string | null): string {
  return [productId, color ?? "", size ?? ""].join("|");
}

export function addLine(
  lines: CartLine[],
  item: { productId: string; color: string | null; size: string | null },
  qty = 1,
): CartLine[] {
  const key = lineKey(item.productId, item.color, item.size);
  const existing = lines.find((l) => l.key === key);
  if (existing) {
    return lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
  }
  return [...lines, { key, ...item, qty: Math.min(MAX_QTY, qty) }];
}

/** Setting a quantity of zero or less removes the line. */
export function setLineQty(lines: CartLine[], key: string, qty: number): CartLine[] {
  if (qty <= 0) return removeLine(lines, key);
  return lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l));
}

export function removeLine(lines: CartLine[], key: string): CartLine[] {
  return lines.filter((l) => l.key !== key);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((n, l) => n + l.qty, 0);
}

export function cartSubtotal(
  lines: CartLine[],
  priceOf: (productId: string) => number | undefined,
): number {
  return lines.reduce((sum, l) => sum + (priceOf(l.productId) ?? 0) * l.qty, 0);
}
