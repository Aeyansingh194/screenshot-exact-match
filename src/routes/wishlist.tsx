import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { PageIntro } from "@/components/common/PageIntro";
import { ProductCard } from "@/components/shop/ProductCard";
import { useWishlist } from "@/context/WishlistContext";
import { getProductById, type Product } from "@/data/products";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [...pageMeta("Wishlist", "The pieces you have saved."), { name: "robots", content: "noindex" }],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { ids } = useWishlist();
  const saved = ids.map((id) => getProductById(id)).filter((p): p is Product => Boolean(p));

  return (
    <>
      <PageIntro eyebrow="Saved" title="Wishlist">
        {saved.length === 0
          ? "Keep the pieces you are considering in one place."
          : `${saved.length} ${saved.length === 1 ? "piece" : "pieces"} saved on this device.`}
      </PageIntro>
      <Container className="pb-24 lg:pb-36">
        {saved.length === 0 ? (
          <EmptyState
            title="Nothing saved yet"
            action={
              <Link to="/shop" className={buttonClass("outline")}>
                Explore the collection
              </Link>
            }
          >
            Tap the heart on any piece to keep it here.
          </EmptyState>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:gap-x-8 xl:grid-cols-4">
            {saved.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
