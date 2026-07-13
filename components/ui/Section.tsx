import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  /** Центрировать шапку секции. По умолчанию — слева (лёгкая асимметрия). */
  centered?: boolean;
};

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  centered = false,
}: SectionProps) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        {(eyebrow || title || subtitle) && (
          <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
              <p className="mb-3 text-sm font-medium uppercase tracking-wider text-clay-600">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-4 text-lg text-ink-muted">{subtitle}</p>}
          </div>
        )}
        <div className={eyebrow || title || subtitle ? "mt-12" : ""}>{children}</div>
      </div>
    </section>
  );
}
