import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { collections, type Category } from "@/data/collections";
import { ALL_SIZES, COLOR_FAMILIES } from "@/data/products";
import {
  PRICE_RANGES,
  toList,
  toggleInList,
  type ShopSearch,
  type ShopSearchPatch,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-border py-6 first:border-t-0 first:pt-0">
      <legend className="eyebrow float-left mb-4 w-full text-foreground">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

function CheckRow({
  checked,
  onToggle,
  children,
}: {
  checked: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className="group flex min-h-10 w-full items-center gap-3 text-left text-sm"
    >
      <span
        className={cn(
          "flex size-4 shrink-0 items-center justify-center border transition-colors duration-300",
          checked ? "border-foreground bg-foreground text-background" : "border-taupe group-hover:border-foreground",
        )}
      >
        {checked ? <Check className="size-3" strokeWidth={2} /> : null}
      </span>
      <span className={cn("transition-colors", checked ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>
        {children}
      </span>
    </button>
  );
}

interface Props {
  search: ShopSearch;
  onChange: (patch: ShopSearchPatch) => void;
  /** On a collection page the category is fixed, so its filter is hidden. */
  fixedCategory?: Category | undefined;
}

export function ProductFilters({ search, onChange, fixedCategory }: Props) {
  const cats = toList(search.cat);
  const colors = toList(search.color);
  const sizes = toList(search.size);

  return (
    <div>
      {!fixedCategory ? (
        <Group title="Category">
          {collections.map((c) => (
            <CheckRow
              key={c.slug}
              checked={cats.includes(c.slug)}
              onToggle={() => onChange({ cat: toggleInList(search.cat, c.slug) })}
            >
              {c.name}
            </CheckRow>
          ))}
        </Group>
      ) : null}

      <Group title="Price">
        {PRICE_RANGES.map((r) => (
          <CheckRow
            key={r.value}
            checked={search.price === r.value}
            onToggle={() => onChange({ price: search.price === r.value ? undefined : r.value })}
          >
            {r.label}
          </CheckRow>
        ))}
      </Group>

      <Group title="Colour">
        <div className="grid grid-cols-2 gap-x-3">
          {COLOR_FAMILIES.map((c) => {
            const on = colors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => onChange({ color: toggleInList(search.color, c.name) })}
                className="group flex min-h-10 items-center gap-3 text-left text-sm"
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                    on ? "border-foreground" : "border-transparent group-hover:border-taupe",
                  )}
                >
                  <span className="size-4 rounded-full border border-obsidian/20" style={{ backgroundColor: c.hex }} />
                </span>
                <span className={on ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}>
                  {c.name}
                </span>
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((s) => {
            const on = sizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                role="checkbox"
                aria-checked={on}
                aria-label={`Size ${s}`}
                onClick={() => onChange({ size: toggleInList(search.size, s) })}
                className={cn(
                  "h-11 min-w-11 border px-2 text-xs tracking-[0.12em] transition-colors duration-300",
                  on ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground",
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Availability">
        <CheckRow
          checked={search.stock === "in"}
          onToggle={() => onChange({ stock: search.stock === "in" ? undefined : "in" })}
        >
          In stock only
        </CheckRow>
      </Group>
    </div>
  );
}
