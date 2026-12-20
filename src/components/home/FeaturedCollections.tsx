import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { collections } from "@/data/collections";
import { cn } from "@/lib/utils";

export function FeaturedCollections() {
  return (
    <section className="bg-paper py-20 sm:py-28 lg:py-36">
      <Container>
        <SectionHeading eyebrow="Collections" title="Four foundations of a considered wardrobe">
          Start with the piece that suits the moment.
        </SectionHeading>
        <Reveal
          stagger={0.12}
          className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 lg:grid-cols-4 lg:gap-x-6"
        >
          {collections.map((c, i) => (
            <Link
              key={c.slug}
              to="/collections/$category"
              params={{ category: c.slug }}
              data-reveal-item
              data-cursor="EXPLORE"
              className={cn("group block", i % 2 === 1 && "lg:mt-16")}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                <img
                  src={c.image}
                  alt={c.imageAlt}
                  width={1104}
                  height={1472}
                  loading="lazy"
                  className="size-full object-cover object-top transition-transform duration-[1600ms] ease-out group-hover:scale-[1.06]"
                />
                <span className="eyebrow absolute top-3 left-3 text-[0.5625rem] text-ivory mix-blend-difference">
                  0{i + 1}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-medium sm:text-3xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="mt-1.5 size-5 shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.25}
                />
              </div>
              <span className="eyebrow mt-3 block overflow-hidden text-[0.625rem] text-oxblood">
                <span className="block transition-transform duration-500 ease-out group-focus-visible:translate-y-0 pointer-fine:translate-y-full pointer-fine:group-hover:translate-y-0">
                  Explore collection
                </span>
              </span>
            </Link>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
