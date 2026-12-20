import { Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { EmblemMark } from "@/components/common/Emblem";
import { BRAND } from "@/lib/brand";
import { NAV_COLLECTIONS } from "@/lib/nav";

const heading = "eyebrow mb-5 text-gold";
const link = "link-draw inline-block py-1.5 text-sm text-ivory/75 hover:text-ivory";
const SOCIALS = ["Instagram", "Facebook", "YouTube"];

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <Container className="py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr] lg:gap-20">
          <div>
            <Link to="/" className="inline-flex items-center gap-4" aria-label={`${BRAND.wordmark} — home`}>
              <EmblemMark className="h-20" />
              <span className="font-display text-2xl font-medium tracking-[0.22em] uppercase">
                {BRAND.wordmark}
              </span>
            </Link>
            <p className="mt-7 max-w-xs font-display text-2xl leading-snug italic">{BRAND.tagline}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/65">{BRAND.statement}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            <nav aria-label="Shop">
              <h2 className={heading}>Shop</h2>
              <ul>
                <li>
                  <Link to="/shop" className={link}>
                    All products
                  </Link>
                </li>
                {NAV_COLLECTIONS.map((c) => (
                  <li key={c.category}>
                    <Link to="/collections/$category" params={{ category: c.category }} className={link}>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Customer service">
              <h2 className={heading}>Service</h2>
              <ul>
                <li>
                  <Link to="/contact" className={link}>
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/shipping-returns" className={link}>
                    Shipping &amp; returns
                  </Link>
                </li>
                <li>
                  <Link to="/account" className={link}>
                    Account
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className={link}>
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className={link}>
                    Bag
                  </Link>
                </li>
              </ul>
            </nav>
            <nav aria-label="The brand">
              <h2 className={heading}>The brand</h2>
              <ul>
                <li>
                  <Link to="/about" className={link}>
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/editorial" className={link}>
                    Editorial
                  </Link>
                </li>
                <li>
                  <Link to="/" hash="newsletter" className={link}>
                    Newsletter
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <h2 className={heading}>Follow</h2>
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s} className="py-1.5 text-sm text-ivory/45" title="Link to be added">
                    {s} <span className="sr-only">(link to be added)</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/15 pt-7 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.wordmark}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link to="/privacy-policy" className="link-draw hover:text-ivory">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="link-draw hover:text-ivory">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
