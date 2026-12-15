import { Link } from "@tanstack/react-router";
import { WishlistButton } from "@/components/commerce/WishlistButton";
import { ProductImage } from "@/components/product/ProductImage";
import { useUI } from "@/context/UIContext";
import { categoryName } from "@/data/collections";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { setQuickView } = useUI();
  const badge = !product.inStock ? "Sold out" : product.isNew ? "New" : product.isFeatured ? "Featured" : null;

  return (
    <article className="group relative flex flex-col" data-reveal-item>
      <div className="relative">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          aria-label={product.name}
          data-cursor="VIEW"
          className="block overflow-hidden"
        >
          <ProductImage
            product={product}
            priority={priority}
            imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
        </Link>
        {badge ? (
          <span className="eyebrow pointer-events-none absolute top-3 left-3 bg-background/90 px-2.5 py-1.5 text-[0.5625rem]">
            {badge}
          </span>
        ) : null}
        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute top-1 right-1 rounded-full bg-background/0 hover:bg-background/80"
        />
        <button
          type="button"
          onClick={() => setQuickView(product.slug)}
          aria-label={`Quick view: ${product.name}`}
          className="eyebrow absolute inset-x-3 bottom-3 hidden h-11 items-center justify-center bg-background/95 text-[0.625rem] transition-[opacity,transform] duration-500 group-focus-within:translate-y-0 group-focus-within:opacity-100 hover:bg-foreground hover:text-background sm:flex pointer-fine:translate-y-2 pointer-fine:opacity-0 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100"
        >
          Quick view
        </button>
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1">
        <p className="eyebrow col-span-2 text-[0.5625rem] text-muted-foreground">{categoryName(product.category)}</p>
        <h3 className="font-display text-lg leading-snug font-medium sm:text-xl">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="link-draw">
            {product.name}
          </Link>
        </h3>
        <p className="pt-0.5 text-sm tabular-nums">{formatPrice(product.price)}</p>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        {product.colors.length > 0 ? (
          <ul className="flex items-center gap-1.5" aria-label="Available colours">
            {product.colors.map((c) => (
              <li
                key={c.name}
                title={c.name}
                className="size-3 rounded-full border border-obsidian/20"
                style={{ backgroundColor: c.hex }}
              >
                <span className="sr-only">{c.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={() => setQuickView(product.slug)}
          className="link-draw text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase sm:hidden"
        >
          Quick view
        </button>
      </div>
    </article>
  );
}
