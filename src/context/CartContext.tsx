import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProductById } from "@/data/products";
import {
  addLine,
  cartCount,
  cartSubtotal,
  removeLine,
  setLineQty,
  type CartLine,
} from "@/lib/cart";

const STORAGE_KEY = "store.cart.v1";

interface CartValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (item: { productId: string; color: string | null; size: string | null }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
}

const CartContext = createContext<CartValue | null>(null);

function isLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v["key"] === "string" && typeof v["productId"] === "string" && typeof v["qty"] === "number";
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  // Saved bag is read after hydration so server and first client render match.
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        setLines(saved.filter(isLine).filter((l) => getProductById(l.productId)));
      }
    } catch {
      // Ignore unreadable storage.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage may be unavailable (private mode).
    }
  }, [lines, ready]);

  const add = useCallback<CartValue["add"]>((item) => setLines((prev) => addLine(prev, item)), []);
  const setQty = useCallback<CartValue["setQty"]>(
    (key, qty) => setLines((prev) => setLineQty(prev, key, qty)),
    [],
  );
  const remove = useCallback<CartValue["remove"]>((key) => setLines((prev) => removeLine(prev, key)), []);

  const value = useMemo<CartValue>(
    () => ({
      lines,
      count: cartCount(lines),
      subtotal: cartSubtotal(lines, (id) => getProductById(id)?.price),
      add,
      setQty,
      remove,
    }),
    [lines, add, setQty, remove],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
