import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  /** Slow vertical drift while scrolling, in percent of the image height. */
  parallax?: number;
}

/** Unveils an image from the bottom up, with an optional gentle parallax. */
export function ImageReveal({ src, alt, width, height, className, imgClassName, parallax = 0 }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const i = img.current;
    if (!w || !i) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        w,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "power4.inOut",
          scrollTrigger: { trigger: w, start: "top 88%", once: true },
        },
      );
      gsap.fromTo(
        i,
        { scale: 1.2 },
        { scale: parallax ? 1.12 : 1, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: w, start: "top 88%", once: true } },
      );
      if (parallax) {
        gsap.fromTo(
          i,
          { yPercent: -parallax },
          { yPercent: parallax, ease: "none", scrollTrigger: { trigger: w, start: "top bottom", end: "bottom top", scrub: true } },
        );
      }
    });
    return () => mm.revert();
  }, [parallax]);

  return (
    <div ref={wrap} className={cn("overflow-hidden", className)}>
      <img
        ref={img}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className={cn("size-full object-cover", imgClassName)}
      />
    </div>
  );
}
