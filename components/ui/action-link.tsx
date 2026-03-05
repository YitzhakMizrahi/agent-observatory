import Link from "next/link";
import type { ReactNode } from "react";
import clsx from "clsx";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variantClasses = {
  primary:
    "border border-[var(--color-accent)]/38 bg-[var(--color-accent)] text-[#111318] hover:brightness-105",
  secondary:
    "border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/12 text-white hover:bg-[var(--color-accent)]/18",
  ghost:
    "border border-white/12 bg-white/6 text-white/76 hover:border-white/20 hover:text-white",
};

export function ActionLink({
  href,
  children,
  variant = "ghost",
  className,
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
