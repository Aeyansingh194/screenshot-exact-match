import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { products } from "@/data/products";
import { sortProducts } from "@/lib/catalog";

export function FeaturedProducts() {
  const featured = sortProducts(
    products.filter((p) => p.isFeatured),
    "newest",
  );
  // Pieces with real photography lead the row.
  const ordered = [...featured.filter((p) => p.images.length > 0), ...featured.filter((p) => p.images.length === 0)];

  return (
    <section className="overflow-hidden py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Selected pieces" title="Featured this season" />
          <Link to="/shop" className="eyebrow link-draw self-start sm:self-auto">
            View all
          </Link>
        </div>
        <Reveal className="mt-12 sm:mt-16">
          <ProductCarousel products={ordered} label="Featured products" />
        </Reveal>
      </Container>
    </section>
  );
}
