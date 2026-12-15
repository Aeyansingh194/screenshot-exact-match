import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

interface UIValue {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  /** Slug of the product shown in quick view, or null. */
  quickView: string | null;
  setQuickView: (slug: string | null) => void;
}

const UIContext = createContext<UIValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickView, setQuickView] = useState<string | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Any open panel closes when the visitor moves to another page.
  useEffect(() => {
    setCartOpen(false);
    setSearchOpen(false);
    setMenuOpen(false);
    setQuickView(null);
  }, [pathname]);

  const value = useMemo<UIValue>(
    () => ({ cartOpen, setCartOpen, searchOpen, setSearchOpen, menuOpen, setMenuOpen, quickView, setQuickView }),
    [cartOpen, searchOpen, menuOpen, quickView],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside UIProvider");
  return ctx;
}
