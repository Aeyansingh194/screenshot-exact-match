import { Link } from "@tanstack/react-router";
import { Drawer } from "@/components/common/Drawer";
import { useUI } from "@/context/UIContext";
import { useWishlist } from "@/context/WishlistContext";
import { BRAND } from "@/lib/brand";
import { NAV_COLLECTIONS } from "@/lib/nav";

const primary = "block py-2.5 font-display text-3xl leading-tight font-medium";
const secondary = "eyebrow block py-3 text-muted-foreground";

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useUI();
  const { ids } = useWishlist();

  return (
    <Drawer open={menuOpen} onOpenChange={setMenuOpen} title="Menu" description="Site navigation" side="left">
      <nav aria-label="Mobile" className="flex h-full flex-col">
        <ul>
          <li>
            <Link to="/" className={primary}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/shop" className={primary}>
              Shop
            </Link>
          </li>
          {NAV_COLLECTIONS.map((c) => (
            <li key={c.category}>
              <Link to="/collections/$category" params={{ category: c.category }} className={primary}>
                {c.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/editorial" className={primary}>
              Editorial
            </Link>
          </li>
        </ul>
        <span aria-hidden className="my-7 block h-px w-12 bg-gold" />
        <ul>
          <li>
            <Link to="/about" className={secondary}>
              About
            </Link>
          </li>
          <li>
            <Link to="/wishlist" className={secondary}>
              Wishlist ({ids.length})
            </Link>
          </li>
          <li>
            <Link to="/account" className={secondary}>
              Account
            </Link>
          </li>
          <li>
            <Link to="/contact" className={secondary}>
              Contact
            </Link>
          </li>
        </ul>
        <p className="mt-auto pt-10 font-display text-lg text-muted-foreground italic">{BRAND.tagline}</p>
      </nav>
    </Drawer>
  );
}
