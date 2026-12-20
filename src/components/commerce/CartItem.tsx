import { Link } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { ProductImage } from "@/components/product/ProductImage";
import { useCart } from "@/context/CartContext";
import { getProductById } from "@/data/products";
import { MAX_QTY, type CartLine } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export function CartItem({ line }: { line: CartLine }) {
  const { setQty, remove } = useCart();
  const product = getProductById(line.productId);
  if (!product) return null;
  const details = [line.color, line.size ? `Size ${line.size}` : null].filter(Boolean).join(" · ");

  return (
    <li className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-5">
      <Link to="/product/$slug" params={{ slug: product.slug }} aria-label={product.name}>
        <ProductImage product={product} compact />
      </Link>
      <div className="flex min-w-0 flex-col">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="font-display text-lg leading-snug font-medium"
          >
            {product.name}
          </Link>
          <p className="text-sm">{formatPrice(product.price * line.qty)}</p>
        </div>
        {details ? <p className="mt-1 text-xs text-muted-foreground">{details}</p> : null}
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center border border-border">
            <button
              type="button"
              aria-label={`Decrease quantity of ${product.name}`}
              onClick={() => setQty(line.key, line.qty - 1)}
              className="flex size-9 items-center justify-center transition-colors hover:bg-sand"
            >
              <Minus className="size-3.5" strokeWidth={1.5} />
            </button>
            <span aria-live="polite" className="w-8 text-center text-sm tabular-nums">
              {line.qty}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity of ${product.name}`}
              disabled={line.qty >= MAX_QTY}
              onClick={() => setQty(line.key, line.qty + 1)}
              className="flex size-9 items-center justify-center transition-colors hover:bg-sand disabled:opacity-40"
            >
              <Plus className="size-3.5" strokeWidth={1.5} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => remove(line.key)}
            aria-label={`Remove ${product.name} from bag`}
            className="link-draw text-xs text-muted-foreground hover:text-foreground"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
