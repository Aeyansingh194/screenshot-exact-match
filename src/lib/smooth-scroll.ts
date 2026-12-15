/** Shared handle on the Lenis instance so overlays can pause page scrolling. */
interface LenisHandle {
  stop(): void;
  start(): void;
}

let lenis: LenisHandle | null = null;
let locks = 0;

export function setLenis(instance: LenisHandle | null) {
  lenis = instance;
  if (instance && locks > 0) instance.stop();
}

export function lockScroll() {
  locks += 1;
  lenis?.stop();
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) lenis?.start();
}
