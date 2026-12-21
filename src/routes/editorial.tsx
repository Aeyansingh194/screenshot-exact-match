import { createFileRoute, Link } from "@tanstack/react-router";
import colonnade from "@/assets/editorial-colonnade.jpg.asset.json";
import detail from "@/assets/editorial-detail.jpg.asset.json";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { PageIntro } from "@/components/common/PageIntro";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Lookbook } from "@/components/home/Lookbook";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/editorial")({
  head: () => ({
    meta: pageMeta("Editorial", "The quiet language of style. A campaign in three chapters."),
  }),
  component: EditorialPage,
});

const CHAPTERS = [
  {
    number: "I",
    title: "Presence",
    text: "The room does not turn because of a logo. It turns because of the way a man enters it: unhurried, composed, entirely himself.",
  },
  {
    number: "II",
    title: "Detail",
    text: "A collar that sits just so. A sleeve that ends exactly where it should. Small decisions, made with care, that add up to something unmistakable.",
  },
  {
    number: "III",
    title: "Restraint",
    text: "Knowing what to leave out is its own kind of confidence. What remains has room to speak.",
  },
];

function EditorialPage() {
  return (
    <>
      <PageIntro eyebrow="Editorial" title="The quiet language of style">
        Some things are said best without a word. A campaign in three chapters.
      </PageIntro>

      <Container className="pb-20 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] overflow-hidden bg-sand">
              <img
                src={colonnade.url}
                alt="A man in an overcoat walking through a sunlit stone colonnade"
                width={1152}
                height={1440}
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-32">
            <Reveal stagger={0.15}>
              {CHAPTERS.slice(0, 2).map((c) => (
                <article key={c.number} data-reveal-item className="border-t border-border py-8">
                  <p className="eyebrow text-gold">Chapter {c.number}</p>
                  <h2 className="mt-3 font-display text-4xl font-medium">{c.title}</h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{c.text}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-28 lg:grid-cols-12 lg:items-end lg:gap-8">
          <article className="border-t border-border py-8 lg:col-span-4">
            <p className="eyebrow text-gold">Chapter III</p>
            <h2 className="mt-3 font-display text-4xl font-medium">Restraint</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{CHAPTERS[2]?.text}</p>
          </article>
          <div className="lg:col-span-5 lg:col-start-8">
            <ImageReveal
              src={detail.url}
              alt="Close view of a hand resting on the lapel of a tailored jacket"
              width={1152}
              height={1440}
              parallax={4}
              className="aspect-[4/5]"
            />
          </div>
        </div>
      </Container>

      <section className="overflow-hidden bg-obsidian py-20 text-ivory sm:py-28">
        <Container>
          <SectionHeading eyebrow="Lookbook" title="The campaign, frame by frame" tone="light" />
          <div className="mt-12">
            <Lookbook />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="max-w-xl font-display text-4xl leading-tight font-medium sm:text-5xl">
            Wear the story.
          </h2>
          <Link to="/shop" className={buttonClass("solid")}>
            Explore the collection
          </Link>
        </Container>
      </section>
    </>
  );
}
