import type { ReactNode } from "react";

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center border border-border px-6 py-20 text-center">
      <span aria-hidden className="mb-6 block h-px w-12 bg-gold" />
      <h2 className="font-display text-3xl font-medium">{title}</h2>
      {children ? <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{children}</p> : null}
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
