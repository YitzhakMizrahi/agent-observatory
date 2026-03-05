import type { ReactNode } from "react";
import clsx from "clsx";

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
};

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p className={clsx("text-[0.68rem] uppercase tracking-[0.28em] text-[var(--color-muted)]", className)}>
      {children}
    </p>
  );
}
