import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/common/Button";
import { WishlistButton } from "@/components/commerce/WishlistButton";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/** Colour and size selection with add to bag. Unavailable sizes cannot be chosen. */
export function ProductPurchase({ product, onAdded }: { product: Product; onAdded?: () => void }) {
  const { add } = useCart();
  const [color, setColor] = useState<string | null>(product.colors[0]?.name ?? null);
  const [size, setSize] = useState<string | null>(null);
  const [needSize, setNeedSize] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(t);
  }, [added]);

  const handleAdd = () => {
    if (product.sizes.length > 0 && !size) {
      setNeedSize(true);
      return;
    }
    add({ productId: product.id, color, size });
    setAdded(true);
    onAdded?.();
  };

  return (
    <div className="space-y-7">
      {product.colors.length > 0 ? (
        <fieldset>
          <legend className="eyebrow mb-3 text-muted-foreground">
            Colour <span className="ml-2 tracking-normal text-foreground normal-case">{color}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-label={c.name}
                aria-pressed={color === c.name}
                onClick={() => setColor(c.name)}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full border transition-colors duration-300",
                  color === c.name ? "border-foreground" : "border-transparent hover:border-taupe",
                )}
              >
                <span className="size-6 rounded-full border border-obsidian/15" style={{ backgroundColor: c.hex }} />
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {product.sizes.length > 0 ? (
        <fieldset>
          <legend className="eyebrow mb-3 text-muted-foreground">Size</legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s.label}
                type="button"
                disabled={!s.available || !product.inStock}
                aria-pressed={size === s.label}
                aria-label={s.available ? `Size ${s.label}` : `Size ${s.label}, unavailable`}
                onClick={() => {
                  setSize(s.label);
                  setNeedSize(false);
                }}
                className={cn(
                  "h-11 min-w-12 border px-3 text-xs tracking-[0.12em] transition-colors duration-300",
                  size === s.label
                    ? "border-foreground bg-foreground text-background"
                    : "border-border hover:border-foreground",
                  "disabled:cursor-not-allowed disabled:border-border/60 disabled:text-muted-foreground/50 disabled:line-through disabled:hover:border-border/60",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p role="status" className="mt-2 min-h-5 text-xs text-oxblood">
            {needSize ? "Please select a size." : ""}
          </p>
        </fieldset>
      ) : null}

      <div className="flex items-stretch gap-2">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          className={buttonClass(added ? "accent" : "solid", "flex-1")}
        >
          {!product.inStock ? (
            "Sold out"
          ) : added ? (
            <>
              <Check className="size-4" strokeWidth={1.5} /> Added to bag
            </>
          ) : (
            "Add to bag"
          )}
        </button>
        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="size-12 border border-border"
        />
      </div>
    </div>
  );
}
