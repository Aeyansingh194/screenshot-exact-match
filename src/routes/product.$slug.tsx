import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { ProductImage } from "@/components/product/ProductImage";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { useUI } from "@/context/UIContext";
import { categoryName } from "@/data/collections";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { getProductBySlug, products } from "@/data/products";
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

  const related = [
    ...products.filter((p) => p.id !== product.id && p.category === product.category),
    ...products.filter((p) => p.id !== product.id && p.category !== product.category && p.isFeatured),
  ].slice(0, 8);

  return (
    <>
      <Container className="pt-8 lg:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <li>
              <Link to="/shop" className="link-draw hover:text-foreground">
                Shop
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                to="/collections/$category"
                params={{ category: product.category }}
                className="link-draw hover:text-foreground"
              >
                {categoryName(product.category)}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-foreground">
              {product.name}
            </li>
          </ol>
        </nav>
      </Container>
      <Container className="grid gap-10 py-8 md:grid-cols-2 lg:gap-20 lg:py-12">
        <ProductImage product={product} priority />
        <div className="md:sticky md:top-[calc(var(--header-h)+2rem)] md:self-start md:py-8">
          <p className="eyebrow text-muted-foreground">{categoryName(product.category)}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-medium sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-lg">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{product.description}</p>
          <div className="mt-10 max-w-md">
            <ProductPurchase key={product.id} product={product} onAdded={() => setCartOpen(true)} />
          </div>
        </div>
      </Container>
      {related.length > 0 ? (
        <section className="overflow-hidden border-t border-border py-16 lg:py-24">
          <Container>
            <h2 className="font-display text-3xl font-medium sm:text-4xl">You may also like</h2>
            <div className="mt-10">
              <ProductCarousel key={product.id} products={related} label="Related products" />
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
