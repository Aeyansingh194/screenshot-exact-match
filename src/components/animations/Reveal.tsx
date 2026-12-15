import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  /** Distance in px the content rises from. */
  y?: number;
  delay?: number;
  /** When set, animates each child marked data-reveal-item in sequence. */
  stagger?: number;
}

/** Fades and lifts content into place as it enters the viewport. */
export function Reveal({ children, className, y = 36, delay = 0, stagger }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = stagger ? el.querySelectorAll("[data-reveal-item]") : el;
      gsap.from(targets, {
        y,
        autoAlpha: 0,
        duration: 1.1,
        delay,
        ease: "power3.out",
        ...(stagger ? { stagger } : {}),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    return () => mm.revert();
  }, [y, delay, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Reveals a heading line by line, each rising from behind a mask. */
export function TextReveal({ lines, className }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(el.querySelectorAll("[data-line]"), {
        yPercent: 110,
        duration: 1.3,
        ease: "power4.out",
        stagger: 0.14,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <span ref={ref} className={cn("block", className)}>
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <span data-line className="block">
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
