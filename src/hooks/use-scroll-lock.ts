import { useEffect } from "react";
import { lockScroll, unlockScroll } from "@/lib/smooth-scroll";

/** Pauses smooth scrolling while an overlay is open. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    lockScroll();
    return () => unlockScroll();
  }, [active]);
}
