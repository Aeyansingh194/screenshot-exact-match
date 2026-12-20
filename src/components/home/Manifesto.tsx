import { Reveal, TextReveal } from "@/components/animations/Reveal";
import { Container } from "@/components/common/Container";

export function Manifesto() {
  return (
    <section className="py-24 sm:py-32 lg:py-44">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <p className="eyebrow text-oxblood lg:col-span-3 lg:pt-4">Manifesto</p>
        <div className="lg:col-span-9">
          <h2 className="font-display text-[clamp(2.25rem,6vw,5.5rem)] leading-[1] font-medium uppercase">
            <TextReveal lines={["Nothing to prove.", "Everything to express."]} />
          </h2>
          <Reveal className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10" delay={0.3}>
            <span aria-hidden className="block h-px w-16 bg-gold sm:mt-3.5" />
            <p className="max-w-xl font-display text-2xl leading-snug text-espresso sm:text-[1.75rem]">
              Style is not about being noticed by everyone. It is about knowing exactly who you are. Every detail
              has a purpose. Every piece has a presence.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
