import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { company } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Текстовая колонка */}
        <div>
          <Badge>Фиксированная смета · Договор · Гарантия 3 года</Badge>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            Ремонт квартир{" "}
            <span className="text-clay-500">под ключ</span> — в срок и по смете
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">{company.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contacts" size="lg">
              Рассчитать стоимость
            </ButtonLink>
            <ButtonLink href="#process" size="lg" variant="outline">
              Как мы работаем
            </ButtonLink>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            {[
              { value: "12 лет", label: "на рынке" },
              { value: "800+", label: "объектов сдано" },
              { value: "3 года", label: "гарантии" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-bold text-ink">{stat.value}</dt>
                <dd className="mt-1 text-sm text-ink-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Визуал — с лёгкой асимметрией */}
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl shadow-ink/10">
            <Image
              src={company.heroImage}
              alt="Интерьер квартиры после ремонта под ключ"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-sand-200 bg-white/95 p-4 shadow-lg sm:block">
            <p className="font-display text-lg font-bold text-ink">Смета зафиксирована</p>
            <p className="text-sm text-ink-muted">Итоговая цена = цена в договоре</p>
          </div>
        </div>
      </div>
    </section>
  );
}
