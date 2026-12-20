import { Link } from "@tanstack/react-router";
import colonnade from "@/assets/editorial-colonnade.jpg.asset.json";
import detail from "@/assets/editorial-detail.jpg.asset.json";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal, TextReveal } from "@/components/animations/Reveal";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export function EditorialCampaign() {
  return (
    <section className="bg-obsidian py-20 text-ivory sm:py-28 lg:py-40">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <ImageReveal
            src={colonnade.url}
            alt="A man in an overcoat walking through a sunlit stone colonnade"
            width={1152}
            height={1440}
            parallax={5}
            className="aspect-[4/5]"
          />
          <p className="eyebrow mt-4 text-[0.5625rem] text-ivory/50">Campaign — Chapter one</p>
        </div>

        <div className="flex flex-col lg:col-span-5 lg:pt-24 lg:pl-8">
          <p className="eyebrow text-gold">Editorial</p>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] font-medium uppercase">
            <TextReveal lines={["The quiet", "language", "of style"]} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-sm leading-relaxed text-ivory/70">
              Some things are said best without a word. A collar that sits just so. A sleeve that ends exactly where
              it should. The way a room notices, without quite knowing why.
            </p>
            <Link to="/editorial" className={buttonClass("outline-light", "mt-9")}>
              Read the story
            </Link>
          </Reveal>
          <div className="mt-14 ml-auto w-3/5 lg:mt-auto lg:w-2/3">
            <ImageReveal
              src={detail.url}
              alt="Close view of a hand resting on the lapel of a tailored jacket"
              width={1152}
              height={1440}
              className="aspect-[4/5]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
