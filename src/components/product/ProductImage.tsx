import mark from "@/assets/emblem-mark.png.asset.json";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/**
 * Product photograph, or a neutral placeholder when none has been supplied.
 * The placeholder is deliberate: product photography is never invented.
 */
export function ProductImage({
  product,
  className,
  imgClassName,
  priority = false,
  compact = false,
}: {
  product: Product;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Small thumbnail: the placeholder drops its caption. */
  compact?: boolean;
}) {
  const src = product.images[0];
  return (
    <div className={cn("relative aspect-[3/4] overflow-hidden bg-sand", className)}>
      {src ? (
        <img
          src={src}
          alt={product.name}
          width={900}
          height={1200}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          className={cn("size-full object-cover object-top", imgClassName)}
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-5 border border-border/70">
          <img
            src={mark.url}
            alt=""
            width={375}
            height={470}
            loading="lazy"
            className={cn("w-auto opacity-35 grayscale", compact ? "h-8" : "h-20")}
          />
          {compact ? (
            <span className="sr-only">Photography to follow</span>
          ) : (
            <span className="eyebrow px-4 text-center text-[0.5625rem] text-muted-foreground">Photography to follow</span>
          )}
        </div>
      )}
    </div>
  );
}
