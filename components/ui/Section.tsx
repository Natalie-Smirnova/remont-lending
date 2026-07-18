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
  theme?: "light" | "dark";
};

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  centered = false,
  theme = "light",
}: SectionProps) {
  const titleColor = theme === "dark" ? "text-white" : "text-ink";
  const subtitleColor = theme === "dark" ? "text-white/70" : "text-muted";
  const eyebrowColor = theme === "dark" ? "text-status" : "text-cobalt";

  return (
    <section id={id} className={`scroll-mt-20 border-t border-line py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {(eyebrow || title || subtitle) && (
          <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
              <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.16em] ${eyebrowColor}`}>
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className={`font-display text-4xl font-normal leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-6xl ${titleColor}`}>
                {title}
              </h2>
            )}
            {subtitle && <p className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${subtitleColor}`}>{subtitle}</p>}
          </div>
        )}
        <div className={eyebrow || title || subtitle ? "mt-12 sm:mt-16" : ""}>{children}</div>
      </div>
    </section>
  );
}
