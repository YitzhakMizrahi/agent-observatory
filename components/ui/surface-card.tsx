import type { ReactNode } from "react";
import clsx from "clsx";

type SurfaceCardProps = {
  children: ReactNode;
  className?: string;
};

export function SurfaceCard({ children, className }: SurfaceCardProps) {
  return (
    <div
      className={clsx(
        "rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}
