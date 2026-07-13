import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/lib/content";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Услуги"
      title="Выберите формат ремонта"
      subtitle="От косметического обновления до ремонта по индивидуальному проекту. Точную стоимость посчитаем после бесплатного замера."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.id}
            className="group overflow-hidden rounded-2xl border border-sand-200 bg-white transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 640px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-ink">{service.title}</h3>
                <span className="whitespace-nowrap rounded-full bg-sand-100 px-3 py-1 text-sm font-medium text-clay-600">
                  {service.priceFrom}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {service.description}
              </p>
              <ButtonLink
                href="#contacts"
                variant="outline"
                size="md"
                className="mt-5"
              >
                Обсудить проект
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
