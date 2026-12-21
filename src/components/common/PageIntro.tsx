import type { ReactNode } from "react";
import { Container } from "./Container";

/** Shared opening for content pages: eyebrow, large serif title and a short line. */
export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Container className="pt-14 pb-10 lg:pt-24 lg:pb-14">
      <p className="eyebrow fade-rise text-oxblood">{eyebrow}</p>
      <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.98] font-medium uppercase">
        <span className="line-mask" style={{ "--d": "0.1s" } as React.CSSProperties}>
          <span>{title}</span>
        </span>
      </h1>
      {children ? (
        <p
          className="fade-rise mt-6 max-w-xl leading-relaxed text-muted-foreground"
          style={{ "--d": "0.3s" } as React.CSSProperties}
        >
          {children}
        </p>
      ) : null}
    </Container>
  );
}

/** Honest holding block for a page whose real content has not been supplied yet. */
export function ComingSoon({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <Container className="pb-24 lg:pb-36">
      <div className="max-w-2xl border-t border-border pt-10">
        <span aria-hidden className="mb-6 block h-px w-12 bg-gold" />
        <h2 className="font-display text-3xl font-medium">{title}</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p>
        {action ? <div className="mt-8 flex flex-wrap gap-3">{action}</div> : null}
      </div>
    </Container>
  );
}
