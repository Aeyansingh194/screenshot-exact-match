import * as Dialog from "@radix-ui/react-dialog";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/common/Container";
import { ProductImage } from "@/components/product/ProductImage";
import { useUI } from "@/context/UIContext";
import { categoryName } from "@/data/collections";
import { products } from "@/data/products";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { matchesQuery } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

const SUGGESTIONS = ["Jacket", "Polo", "Shirt", "Quilted"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  useScrollLock(searchOpen);

  useEffect(() => {
    if (!searchOpen) setQuery("");
  }, [searchOpen]);

  const text = query.trim();
  const results = text ? products.filter((p) => matchesQuery(p, text)) : [];

  return (
    <Dialog.Root open={searchOpen} onOpenChange={setSearchOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-obsidian/55 duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed inset-x-0 top-0 z-50 max-h-[100svh] overflow-y-auto overscroll-contain bg-background duration-500 outline-hidden data-[state=closed]:animate-out data-[state=closed]:slide-out-to-top data-[state=open]:animate-in data-[state=open]:slide-in-from-top"
        >
          <Dialog.Title className="sr-only">Search</Dialog.Title>
          <Dialog.Description className="sr-only">Search products by name, category or tag</Dialog.Description>
          <Container className="py-6 sm:py-10">
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                if (!text) return;
                setSearchOpen(false);
                void navigate({ to: "/search", search: { q: text } });
              }}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-foreground/60 pb-3"
            >
              <Search className="size-5 text-muted-foreground" strokeWidth={1.25} />
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the collection"
                aria-label="Search the collection"
                className="w-full bg-transparent font-display text-2xl outline-hidden placeholder:text-muted-foreground/60 sm:text-4xl [&::-webkit-search-cancel-button]:hidden"
              />
              <Dialog.Close
                aria-label="Close search"
                className="-mr-3 flex size-11 items-center justify-center transition-transform duration-500 hover:rotate-90"
              >
                <X className="size-5" strokeWidth={1.25} />
              </Dialog.Close>
            </form>

            {!text ? (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="eyebrow text-muted-foreground">Try</span>
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => setQuery(s)} className="link-draw py-2 text-sm">
                    {s}
                  </button>
                ))}
              </div>
            ) : results.length === 0 ? (
              <p className="mt-8 text-sm text-muted-foreground">
                Nothing matches “{text}”. Try a product name, a category or a detail such as “quilted”.
              </p>
            ) : (
              <div className="mt-6">
                <p className="eyebrow text-muted-foreground" aria-live="polite">
                  {results.length} {results.length === 1 ? "piece" : "pieces"}
                </p>
                <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                  {results.slice(0, 6).map((p) => (
                    <li key={p.id} className="border-b border-border">
                      <Link
                        to="/product/$slug"
                        params={{ slug: p.slug }}
                        className="group grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-4 py-3"
                      >
                        <ProductImage product={p} compact />
                        <span className="min-w-0">
                          <span className="block truncate font-display text-lg font-medium group-hover:text-oxblood">
                            {p.name}
                          </span>
                          <span className="eyebrow mt-1 block text-[0.5625rem] text-muted-foreground">
                            {categoryName(p.category)}
                          </span>
                        </span>
                        <span className="text-sm tabular-nums">{formatPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to="/search" search={{ q: text }} className="eyebrow link-draw mt-6 inline-block">
                  View all results
                </Link>
              </div>
            )}
          </Container>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
