import { Link } from "@tanstack/react-router";
import mark from "@/assets/emblem-mark.png.asset.json";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** The supplied peacock emblem, unaltered, on a small oxblood arch. */
export function EmblemTile({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-end justify-center rounded-t-full bg-oxblood px-[14%] pt-[22%] pb-[10%]",
        className,
      )}
    >
      <img src={mark.url} alt="" width={375} height={470} className="h-full w-auto object-contain" />
    </span>
  );
}

/** The emblem alone, for dark and burgundy surfaces. */
export function EmblemMark({ className }: { className?: string }) {
  return (
    <img
      src={mark.url}
      alt=""
      width={375}
      height={470}
      loading="lazy"
      className={cn("w-auto object-contain", className)}
    />
  );
}

/** Temporary text wordmark with the emblem. Text comes from src/lib/brand.ts. */
export function Wordmark({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <Link to="/" aria-label={`${BRAND.wordmark} — home`} className={cn("flex items-center gap-2.5 sm:gap-3", className)}>
      <EmblemTile className="h-10 w-8 sm:h-11 sm:w-9" />
      {showText ? (
        <span className="font-display text-base leading-none font-medium tracking-[0.2em] whitespace-nowrap uppercase sm:text-xl sm:tracking-[0.22em]">
          {BRAND.wordmark}
        </span>
      ) : null}
    </Link>
  );
}
