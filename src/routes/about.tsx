import { createFileRoute, Link } from "@tanstack/react-router";
import { TextReveal } from "@/components/animations/Reveal";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { PageIntro } from "@/components/common/PageIntro";
import { BrandStory } from "@/components/home/BrandStory";
import { BRAND } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta("About", "Nothing to prove. Everything to express. The philosophy behind the brand."),
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="The brand">
        {BRAND.statement}
      </PageIntro>
      <section className="bg-obsidian py-24 text-ivory sm:py-32">
        <Container>
          <p className="eyebrow text-gold">Our belief</p>
          <blockquote className="mt-8 max-w-5xl font-display text-[clamp(2rem,5vw,4.25rem)] leading-[1.08] font-medium">
            <TextReveal
              lines={[
                "“People don't need to talk",
                "about their net worth.",
                "Their appearance should",
                "speak for itself.”",
              ]}
            />
          </blockquote>
        </Container>
      </section>
      <BrandStory showLink={false} />
      <section className="border-t border-border py-20 sm:py-28">
        <Container className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="max-w-xl font-display text-4xl leading-tight font-medium sm:text-5xl">
            Confidence, worn quietly.
          </h2>
          <Link to="/shop" className={buttonClass("solid")}>
            Explore the collection
          </Link>
        </Container>
      </section>
    </>
  );
}
