import { Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";
import { ProductFilters } from "./ProductFilters";
import { SortDropdown } from "./SortDropdown";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Drawer } from "@/components/common/Drawer";
import { EmptyState } from "@/components/common/EmptyState";
import type { Category } from "@/data/collections";
import { products } from "@/data/products";
import {
  activeFilterCount,
  CLEAR_FILTERS,
  filterProducts,
  sortProducts,
  type ShopSearch,
  type ShopSearchPatch,
} from "@/lib/catalog";
import { NAV_COLLECTIONS } from "@/lib/nav";
import { cn } from "@/lib/utils";

interface Props {
  search: ShopSearch;
  onChange: (patch: ShopSearchPatch) => void;
  mode: "shop" | "collection" | "search";
  fixedCategory?: Category;
  eyebrow: string;
  title: string;
  intro: string;
  /** Last breadcrumb, when the page sits below Shop. */
  current?: string;
}

const tab =
  "eyebrow relative shrink-0 py-4 text-[0.6875rem] text-muted-foreground transition-colors duration-300 hover:text-foreground data-[on=true]:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-500 data-[on=true]:after:scale-x-100";

function SearchField({ value, onCommit }: { value: string; onCommit: (v: string) => void }) {
  const [text, setText] = useState(value);

  // Follow the address bar when it changes from elsewhere (back button, header search).
  useEffect(() => setText(value), [value]);

  useEffect(() => {
    if (text.trim() === value) return;
    const t = window.setTimeout(() => onCommit(text.trim()), 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onCommit(text.trim());
      }}
      className="grid h-11 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-b border-border transition-colors focus-within:border-foreground"
    >
      <Search className="size-4 text-muted-foreground" strokeWidth={1.25} />
      <input
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search by name, category or detail"
        aria-label="Search products"
        className="h-full w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground/70 [&::-webkit-search-cancel-button]:hidden"
      />
      {text ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setText("");
            onCommit("");
          }}
          className="flex size-9 items-center justify-center text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" strokeWidth={1.25} />
        </button>
      ) : (
        <span />
      )}
    </form>
  );
}

export function ShopView({ search, onChange, mode, fixedCategory, eyebrow, title, intro, current }: Props) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const list = sortProducts(filterProducts(products, search, fixedCategory), search.sort);
  const filterCount = activeFilterCount(search, fixedCategory);
  const hasQuery = Boolean(search.q);
  const clearAll = () => onChange({ ...CLEAR_FILTERS, q: undefined });

  return (
    <>
      <Container className="pt-10 lg:pt-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <li>
              <Link to="/" className="link-draw hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            {current ? (
              <>
                <li>
                  <Link to="/shop" className="link-draw hover:text-foreground">
                    Shop
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-foreground">
                  {current}
                </li>
              </>
            ) : (
              <li aria-current="page" className="text-foreground">
                Shop
              </li>
            )}
          </ol>
        </nav>

        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="eyebrow fade-rise text-oxblood">{eyebrow}</p>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] font-medium uppercase">
              <span className="line-mask" style={{ "--d": "0.1s" } as React.CSSProperties}>
                <span>{title}</span>
              </span>
            </h1>
            <p
              className="fade-rise mt-5 max-w-md leading-relaxed text-muted-foreground"
              style={{ "--d": "0.3s" } as React.CSSProperties}
            >
              {intro}
            </p>
          </div>
          <p className="eyebrow text-muted-foreground" aria-live="polite">
            {list.length} {list.length === 1 ? "piece" : "pieces"}
          </p>
        </div>

        <nav
          aria-label="Categories"
          className="-mx-5 mt-10 flex gap-7 overflow-x-auto border-b border-border px-5 [scrollbar-width:none] sm:mx-0 sm:gap-10 sm:px-0"
        >
          <Link to="/shop" data-on={mode === "shop"} className={tab}>
            All
          </Link>
          {NAV_COLLECTIONS.map((c) => (
            <Link
              key={c.category}
              to="/collections/$category"
              params={{ category: c.category }}
              data-on={fixedCategory === c.category}
              className={tab}
            >
              {c.label}
            </Link>
          ))}
        </nav>
      </Container>

      <Container className="pt-6 pb-20 lg:pb-32">
        <div className="grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
          <div className="hidden lg:block" />
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_auto]">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="eyebrow order-2 flex h-11 items-center justify-center gap-2 border border-border px-4 text-[0.625rem] transition-colors hover:border-foreground sm:order-1 lg:hidden"
            >
              <SlidersHorizontal className="size-3.5" strokeWidth={1.5} />
              Filters{filterCount > 0 ? ` (${filterCount})` : ""}
            </button>
            <div className="order-1 col-span-2 sm:order-2 sm:col-span-1 lg:max-w-sm">
              <SearchField value={search.q ?? ""} onCommit={(q) => onChange({ q: q || undefined })} />
            </div>
            <div className="order-3 justify-self-end">
              <SortDropdown value={search.sort} onChange={(sort) => onChange({ sort })} />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <aside aria-label="Filters" className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h)+1.5rem)]">
              <div className="mb-6 flex h-6 items-center justify-between">
                <p className="eyebrow text-muted-foreground">Filter by</p>
                {filterCount > 0 ? (
                  <button type="button" onClick={() => onChange(CLEAR_FILTERS)} className="link-draw text-xs">
                    Clear all ({filterCount})
                  </button>
                ) : null}
              </div>
              <ProductFilters search={search} onChange={onChange} fixedCategory={fixedCategory} />
            </div>
          </aside>

          <div>
            {list.length === 0 ? (
              <EmptyState
                title="No pieces found"
                action={
                  filterCount > 0 || hasQuery ? (
                    <button type="button" onClick={clearAll} className={buttonClass("outline")}>
                      Clear search and filters
                    </button>
                  ) : (
                    <Link to="/shop" className={buttonClass("outline")}>
                      View the full collection
                    </Link>
                  )
                }
              >
                {hasQuery
                  ? `Nothing matches “${search.q ?? ""}” with the current filters.`
                  : "Nothing matches the current filters. Try removing one."}
              </EmptyState>
            ) : (
              <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:gap-x-8 lg:gap-y-16 2xl:grid-cols-4">
                {list.map((p, i) => (
                  <li
                    key={p.id}
                    className={cn("fade-rise")}
                    style={{ "--d": `${Math.min(i, 8) * 0.06}s` } as React.CSSProperties}
                  >
                    <ProductCard product={p} priority={i < 3} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>

      <Drawer
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        title={`Filters${filterCount > 0 ? ` (${filterCount})` : ""}`}
        description="Narrow the products shown"
        side="left"
        footer={
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={filterCount === 0}
              onClick={() => onChange(CLEAR_FILTERS)}
              className={buttonClass("outline", "px-3")}
            >
              Clear all
            </button>
            <button type="button" onClick={() => setFiltersOpen(false)} className={buttonClass("solid", "px-3")}>
              Show {list.length}
            </button>
          </div>
        }
      >
        <ProductFilters search={search} onChange={onChange} fixedCategory={fixedCategory} />
      </Drawer>
    </>
  );
}
