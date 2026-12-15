import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/smooth-scroll";

/** Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function SmoothScroll() {
  const router = useRouter();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup = () => {};

    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.11 });
      setLenis(lenis);

      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // After each page change the router sets the scroll position itself
      // (top for new pages, restored for back/forward): re-sync Lenis to it.
      const unsubscribe = router.subscribe("onRendered", () => {
        requestAnimationFrame(() => {
          lenis.resize();
          lenis.scrollTo(window.scrollY, { immediate: true, force: true });
          ScrollTrigger.refresh();
        });
      });

      cleanup = () => {
        unsubscribe();
        gsap.ticker.remove(raf);
        lenis.off("scroll", onScroll);
        lenis.destroy();
        setLenis(null);
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [router]);

  return null;
}
