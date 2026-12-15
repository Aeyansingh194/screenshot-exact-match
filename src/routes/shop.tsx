import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/shop/ProductCard";
import { products } from "@/data/products";
import { sortProducts } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: pageMeta("The Collection", "Considered essentials for a wardrobe without compromise."),
  }),
  component: ShopPage,
});

function ShopPage() {
  const list = sortProducts(products, "featured");
  return (
    <Container className="py-16 lg:py-24">
      <p className="eyebrow text-oxblood">Shop</p>
      <h1 className="mt-4 font-display text-5xl font-medium uppercase sm:text-6xl">The Collection</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Considered essentials for a wardrobe without compromise.
      </p>
      <p className="eyebrow mt-8 text-muted-foreground">{list.length} pieces</p>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:gap-x-8 xl:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 2} />
        ))}
      </div>
    </Container>
  );
}
