import type { ReactNode } from "react";

export function Badge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center border border-line bg-white px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted ${className}`}
    >
      {children}
    </span>
  );
}
