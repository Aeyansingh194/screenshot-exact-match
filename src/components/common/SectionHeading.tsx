import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}

export function SectionHeading({ eyebrow, title, children, className, tone = "dark" }: Props) {
  return (
    <div className={cn("max-w-xl", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow mb-5", tone === "light" ? "text-gold" : "text-oxblood")}>{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-4xl leading-[1.05] font-medium sm:text-5xl">{title}</h2>
      {children ? (
        <p
          className={cn(
            "mt-5 text-[0.9375rem] leading-relaxed",
            tone === "light" ? "text-ivory/70" : "text-muted-foreground",
          )}
        >
          {children}
        </p>
      ) : null}
    </div>
  );
}
