import { createFileRoute, Link } from "@tanstack/react-router";
import { CartItem } from "@/components/commerce/CartItem";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [...pageMeta("Your Bag", "Review the pieces in your bag."), { name: "robots", content: "noindex" }],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, subtotal } = useCart();
  return (
    <Container className="max-w-3xl py-16 lg:py-24">
      <h1 className="font-display text-5xl font-medium uppercase">Your Bag</h1>
      {lines.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Your bag is empty"
            action={
              <Link to="/shop" className={buttonClass("outline")}>
                Explore the collection
              </Link>
            }
          >
            Pieces you add will wait for you here.
          </EmptyState>
        </div>
      ) : (
        <>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {lines.map((line) => (
              <CartItem key={line.key} line={line} />
            ))}
          </ul>
          <div className="mt-8 flex items-baseline justify-between">
            <span className="eyebrow text-muted-foreground">Subtotal</span>
            <span className="font-display text-3xl font-medium">{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Checkout is not available yet.</p>
          <Link to="/shop" className={buttonClass("outline", "mt-8")}>
            Continue shopping
          </Link>
        </>
      )}
    </Container>
  );
}
