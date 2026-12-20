import { createFileRoute } from "@tanstack/react-router";
import { BrandStory } from "@/components/home/BrandStory";
import { EditorialCampaign } from "@/components/home/EditorialCampaign";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Newsletter } from "@/components/home/Newsletter";
import { BRAND } from "@/lib/brand";

const TITLE = `${BRAND.descriptor} — Understated. Never Unnoticed.`;
const DESCRIPTION =
  "Timeless essentials with distinctive character. A wardrobe that speaks without saying a word.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Manifesto />
      <FeaturedCollections />
      <FeaturedProducts />
      <EditorialCampaign />
      <BrandStory />
      <Newsletter />
    </>
  );
}
