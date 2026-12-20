import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/common/Container";
import { EmblemTile } from "@/components/common/Emblem";
import { SectionHeading } from "@/components/common/SectionHeading";

const PRINCIPLES = [
  { title: "Individuality", text: "Dress for who you are, not for who is watching." },
  { title: "Craftsmanship", text: "The details deserve attention, especially the ones few will notice." },
  { title: "Timeless design", text: "Pieces chosen to outlast a season and a trend." },
  { title: "Confidence", text: "Presence that is felt before anything is said." },
  { title: "Understated luxury", text: "Nothing loud. Nothing borrowed. Nothing to prove." },
];

export function BrandStory({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="py-20 sm:py-28 lg:py-36">
      <Container className="grid items-start gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="flex justify-center lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:col-span-4 lg:justify-start">
          <EmblemTile className="h-72 w-56 sm:h-[22rem] sm:w-[17rem]" />
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          <SectionHeading eyebrow="The philosophy" title="Your appearance should speak for itself">
            People don't need to talk about their net worth. We believe a man is understood by how he carries himself
            and by the care in what he chooses to wear.
          </SectionHeading>
          <Reveal stagger={0.1} className="mt-12 border-t border-border">
            {PRINCIPLES.map((p, i) => (
              <div
                key={p.title}
                data-reveal-item
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-border py-6 sm:grid-cols-[3rem_14rem_minmax(0,1fr)] sm:items-baseline"
              >
                <span className="eyebrow text-gold">0{i + 1}</span>
                <h3 className="font-display text-2xl font-medium">{p.title}</h3>
                <p className="col-start-2 mt-1 text-sm leading-relaxed text-muted-foreground sm:col-start-3 sm:mt-0">
                  {p.text}
                </p>
              </div>
            ))}
          </Reveal>
          {showLink ? (
            <Link to="/about" className="eyebrow link-draw mt-10 inline-block">
              Discover the brand
            </Link>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
