import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import hero from "@/assets/campaign-hero.jpg.asset.json";
import { Magnetic } from "@/components/animations/Magnetic";
import { buttonClass } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { gsap } from "@/lib/gsap";

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const s = section.current;
    const i = image.current;
    if (!s || !i) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(i, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: s, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative flex min-h-[100svh] items-end overflow-hidden bg-obsidian text-ivory">
      <img
        ref={image}
        src={hero.url}
        alt="A young man in heritage tailoring standing in a sunlit classical interior"
        width={1792}
        height={1008}
        fetchPriority="high"
        className="absolute inset-0 size-full scale-110 object-cover object-[72%_center]"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-obsidian/80 via-obsidian/35 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-obsidian/70 to-transparent" />

      <Container className="relative pt-[calc(var(--header-h)+3rem)] pb-14 sm:pb-20 lg:pb-24">
        <p className="eyebrow fade-rise text-gold" style={{ "--d": "0.2s" } as React.CSSProperties}>
          The art of understatement
        </p>
        <h1 className="mt-6 font-display text-[clamp(2.75rem,8.2vw,7.25rem)] leading-[0.95] font-medium uppercase">
          <span className="line-mask" style={{ "--d": "0.35s" } as React.CSSProperties}>
            <span>Understated.</span>
          </span>
          <span className="line-mask" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <span className="italic">Never unnoticed.</span>
          </span>
        </h1>
        <p
          className="fade-rise mt-7 max-w-md text-[0.9375rem] leading-relaxed text-ivory/80"
          style={{ "--d": "0.9s" } as React.CSSProperties}
        >
          Timeless essentials. Distinctive character. A wardrobe that speaks without saying a word.
        </p>
        <div
          className="fade-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          style={{ "--d": "1.05s" } as React.CSSProperties}
        >
          <Magnetic>
            <Link to="/shop" className={buttonClass("light", "w-full sm:w-auto")}>
              Explore collection
            </Link>
          </Magnetic>
          <Magnetic>
            <Link to="/about" className={buttonClass("outline-light", "w-full sm:w-auto")}>
              Discover the brand
            </Link>
          </Magnetic>
        </div>
      </Container>
    </section>
  );
}
