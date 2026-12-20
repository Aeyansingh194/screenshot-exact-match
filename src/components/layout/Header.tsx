import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/common/Container";
import { Wordmark } from "@/components/common/Emblem";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { useWishlist } from "@/context/WishlistContext";
import { BRAND } from "@/lib/brand";
import { NAV_COLLECTIONS } from "@/lib/nav";
import { cn } from "@/lib/utils";

const navLink = "eyebrow link-draw py-2 text-[0.6875rem] tracking-[0.22em]";
const iconBtn =
  "relative flex size-11 items-center justify-center transition-opacity duration-300 hover:opacity-60";

function CountDot({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-oxblood px-1 text-[0.5625rem] font-medium text-ivory tabular-nums">
      {count}
    </span>
  );
}

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { setCartOpen, setSearchOpen, setMenuOpen } = useUI();
  const { count } = useCart();
  const { ids } = useWishlist();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Over the homepage campaign image the bar is clear; everywhere else it is solid.
  const clear = pathname === "/" && !scrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="flex h-8 items-center justify-center bg-oxblood px-4 text-ivory">
        <p className="eyebrow text-[0.5625rem] sm:text-[0.625rem]">{BRAND.announcement}</p>
      </div>
      <div
        className={cn(
          "border-b transition-[background-color,border-color,color] duration-500",
          clear
            ? "border-transparent bg-transparent text-ivory"
            : "border-border/70 bg-background/92 text-foreground backdrop-blur-md",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-2 lg:h-[4.75rem]">
          <div className="flex min-w-0 items-center gap-1 xl:flex-1">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className={cn(iconBtn, "-ml-3 xl:hidden")}
            >
              <Menu className="size-5" strokeWidth={1.25} />
            </button>
            <Wordmark />
          </div>

          <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
            <Link to="/" activeOptions={{ exact: true }} className={navLink}>
              Home
            </Link>
            <Link to="/shop" className={navLink}>
              Shop
            </Link>
            {NAV_COLLECTIONS.map((c) => (
              <Link
                key={c.category}
                to="/collections/$category"
                params={{ category: c.category }}
                className={navLink}
              >
                {c.label}
              </Link>
            ))}
            <Link to="/editorial" className={navLink}>
              Editorial
            </Link>
          </nav>

          <div className="-mr-3 flex items-center justify-end xl:flex-1">
            <button type="button" aria-label="Search" onClick={() => setSearchOpen(true)} className={iconBtn}>
              <Search className="size-[1.125rem]" strokeWidth={1.25} />
            </button>
            <Link to="/account" aria-label="Account" className={cn(iconBtn, "hidden sm:flex")}>
              <User className="size-[1.125rem]" strokeWidth={1.25} />
            </Link>
            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${ids.length} saved`}
              className={cn(iconBtn, "hidden sm:flex")}
            >
              <Heart className="size-[1.125rem]" strokeWidth={1.25} />
              <CountDot count={ids.length} />
            </Link>
            <button
              type="button"
              aria-label={`Shopping bag, ${count} items`}
              onClick={() => setCartOpen(true)}
              className={iconBtn}
            >
              <ShoppingBag className="size-[1.125rem]" strokeWidth={1.25} />
              <CountDot count={count} />
            </button>
          </div>
        </Container>
      </div>
    </header>
  );
}
