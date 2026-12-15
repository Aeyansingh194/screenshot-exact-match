import { Link } from "@tanstack/react-router";
import { CartItem } from "./CartItem";
import { buttonClass } from "@/components/common/Button";
import { Drawer } from "@/components/common/Drawer";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUI();
  const { lines, count, subtotal } = useCart();

  return (
    <Drawer
      open={cartOpen}
      onOpenChange={setCartOpen}
      title={`Your bag (${count})`}
      description="Items in your shopping bag"
      footer={
        lines.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="eyebrow text-muted-foreground">Subtotal</span>
              <span className="font-display text-2xl font-medium">{formatPrice(subtotal)}</span>
            </div>
            <Link to="/cart" className={buttonClass("solid", "w-full")}>
              View bag
            </Link>
            <p className="text-center text-xs text-muted-foreground">Checkout is not available yet.</p>
          </div>
        ) : undefined
      }
    >
      {lines.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <span aria-hidden className="mb-6 block h-px w-12 bg-gold" />
          <p className="font-display text-3xl font-medium">Your bag is empty</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Pieces you add will wait for you here.
          </p>
          <Link to="/shop" className={buttonClass("outline", "mt-8")}>
            Explore the collection
          </Link>
        </div>
      ) : (
        <ul className="-my-5 divide-y divide-border">
          {lines.map((line) => (
            <CartItem key={line.key} line={line} />
          ))}
        </ul>
      )}
    </Drawer>
  );
}
