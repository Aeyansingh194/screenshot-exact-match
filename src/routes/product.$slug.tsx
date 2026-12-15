import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { ProductImage } from "@/components/product/ProductImage";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { useUI } from "@/context/UIContext";
import { categoryName } from "@/data/collections";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

function BackToShop({ title }: { title: string }) {
  return (
    <Container className="py-24">
      <EmptyState
        title={title}
        action={
          <Link to="/shop" className={buttonClass("outline")}>
            Back to the collection
          </Link>
        }
      >
        The piece you are looking for is not available.
      </EmptyState>
    </Container>
  );
}

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { name: product.name, description: product.description };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(loaderData.name, loaderData.description)
      : [{ title: "Product not found" }, { name: "robots", content: "noindex" }],
  }),
  component: ProductPage,
  notFoundComponent: () => <BackToShop title="Product not found" />,
  errorComponent: () => <BackToShop title="This page didn't load" />,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { setCartOpen } = useUI();
  const product = getProductBySlug(slug);
  if (!product) return <BackToShop title="Product not found" />;

  return (
    <Container className="grid gap-10 py-12 md:grid-cols-2 lg:gap-20 lg:py-20">
      <ProductImage product={product} priority />
      <div className="md:py-8">
        <p className="eyebrow text-muted-foreground">{categoryName(product.category)}</p>
        <h1 className="mt-3 font-display text-4xl leading-tight font-medium sm:text-5xl">{product.name}</h1>
        <p className="mt-4 text-lg">{formatPrice(product.price)}</p>
        <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{product.description}</p>
        <div className="mt-10 max-w-md">
          <ProductPurchase key={product.id} product={product} onAdded={() => setCartOpen(true)} />
        </div>
      </div>
    </Container>
  );
}
