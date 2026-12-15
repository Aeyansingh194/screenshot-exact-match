import { useEffect, useRef } from "react";

/**
 * Desktop-only cursor: a dot that tracks the pointer and a ring that trails it.
 * Elements with data-cursor="VIEW" (or EXPLORE, DRAG) show that label in the ring.
 * Form fields keep the native cursor.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;
    let frame = 0;

    const setState = (state: string) => {
      dot.dataset["state"] = state;
      ring.dataset["state"] = state;
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const native = target.closest("input, textarea, select, [contenteditable='true'], [data-cursor-native]");
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const interactive = target.closest("a, button, [role='button'], label, summary");
      label.textContent = !native && labelled ? (labelled.dataset["cursor"] ?? "") : "";
      setState(native ? "hidden" : labelled ? "label" : interactive ? "hover" : "idle");
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    root.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      root.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div aria-hidden>
      <div ref={ringRef} className="cursor-ring" data-state="idle">
        <span ref={labelRef} />
      </div>
      <div ref={dotRef} className="cursor-dot" data-state="idle">
        <span />
      </div>
    </div>
  );
}
