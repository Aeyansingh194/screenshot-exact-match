import { cn } from "@/lib/utils";

export type ButtonVariant = "solid" | "outline" | "light" | "outline-light" | "accent";

const base =
  "inline-flex h-12 items-center justify-center gap-2 px-8 text-[0.6875rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  solid: "bg-primary text-primary-foreground hover:bg-espresso",
  accent: "bg-oxblood text-ivory hover:bg-espresso",
  outline: "border border-foreground/70 text-foreground hover:bg-foreground hover:text-background",
  light: "bg-ivory text-obsidian hover:bg-gold",
  "outline-light": "border border-ivory/60 text-ivory hover:bg-ivory hover:text-obsidian",
};

/** Shared button look, usable on <button> and <Link>. */
export function buttonClass(variant: ButtonVariant = "solid", className?: string) {
  return cn(base, variants[variant], className);
}
