import type { ReactNode } from "react";
import clsx from "clsx";

type PageShellProps = {
  children: ReactNode;
  backgroundClassName: string;
  className?: string;
};

export function PageShell({ children, backgroundClassName, className }: PageShellProps) {
  return (
    <main className={clsx("relative min-h-screen overflow-hidden px-6 pb-20 pt-8 text-[var(--color-bone)] sm:px-10 lg:px-14", className)}>
      <div className={clsx("pointer-events-none absolute inset-0", backgroundClassName)} />
      {children}
    </main>
  );
}
