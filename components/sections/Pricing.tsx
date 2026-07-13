import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { pricing } from "@/lib/content";

export function Pricing() {
  return (
    <Section
      id="pricing"
      eyebrow="Цены"
      title="Пакеты ремонта"
      subtitle="Ориентировочная стоимость за м². Точную смету считаем после замера — это демо, цифры условные."
    >
      <div className="grid items-start gap-6 lg:grid-cols-3">
        {pricing.map((pkg) => (
          <div
            key={pkg.id}
            className={`flex h-full flex-col rounded-2xl border p-7 ${
              pkg.highlighted
                ? "border-clay-500 bg-white shadow-xl shadow-clay-500/10 lg:-mt-4 lg:pb-11"
                : "border-sand-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-ink">{pkg.name}</h3>
              {pkg.highlighted && <Badge>Популярный</Badge>}
            </div>
            <p className="mt-1 text-sm text-ink-muted">{pkg.tagline}</p>
            <p className="mt-5 font-display text-3xl font-bold text-clay-600">{pkg.priceFrom}</p>

            <ul className="mt-6 space-y-3">
              {pkg.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm text-ink">
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-0.5 h-5 w-5 shrink-0 text-clay-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 10 3.5 3.5L15 6" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <ButtonLink
              href="#contacts"
              variant={pkg.highlighted ? "primary" : "outline"}
              size="lg"
              className="mt-8 w-full"
            >
              Выбрать пакет
            </ButtonLink>
          </div>
        ))}
      </div>
    </Section>
  );
}
