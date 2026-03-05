import type { ReactNode } from "react";
import clsx from "clsx";

type SiteHeaderProps = {
  eyebrow: string;
  title?: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

export function SiteHeader({ eyebrow, title, description, actions, className }: SiteHeaderProps) {
  return (
    <header className={clsx("relative mx-auto flex max-w-7xl items-center justify-between gap-6 border-b border-white/10 pb-6", className)}>
      <div>
        <p className="text-[0.68rem] uppercase tracking-[0.42em] text-[var(--color-muted)]">{eyebrow}</p>
        {title ? <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">{title}</h1> : null}
        {description ? <p className="mt-3 max-w-sm text-sm text-white/55">{description}</p> : null}
      </div>
      {actions ? <div className="flex items-center gap-3">{actions}</div> : null}
    </header>
  );
}
