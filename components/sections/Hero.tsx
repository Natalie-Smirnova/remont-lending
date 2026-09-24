import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { EstimatorButton } from "@/components/ui/EstimatorButton";
import { projectFacts } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="overflow-hidden border-b border-line bg-paper">
      <div className="mx-auto grid max-w-[1600px] lg:min-h-[calc(100svh-73px)] lg:grid-cols-[minmax(420px,0.78fr)_minmax(600px,1.22fr)]">
        <div className="flex flex-col justify-between px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-14 xl:px-14 xl:py-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Демо-кейс · UX/UI + разработка + AI
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">
              Ремонт квартир в Минске и области
            </p>
            <h1
              aria-label="Из бетона — в готовый интерьер"
              className="mt-7 max-w-[760px] text-balance font-display text-[clamp(3.4rem,5.4vw,5.75rem)] font-normal leading-[0.86] tracking-[-0.055em] text-ink"
            >
              Из{" "}бетона{" "}—<br />в готовый <span className="text-cobalt">интерьер</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
              Ремонт квартиры с поэтапной приёмкой, понятной сметой и одним
              ответственным прорабом.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
              Работы считаются отдельно от материалов. Точная смета — после обследования
              объекта.
            </p>

            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row lg:flex-col">
              <EstimatorButton size="lg">Получить предварительный диапазон</EstimatorButton>
              <ButtonLink href="#case" size="lg" variant="outline">
                Посмотреть кейс 72 м²
              </ButtonLink>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-2 border-t border-line sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {projectFacts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-4 pr-4 sm:border-b-0 sm:border-r sm:pl-4 sm:first:pl-0 lg:border-b lg:border-r-0 lg:pl-0 xl:border-b-0 xl:border-r xl:pl-4 xl:first:pl-0">
                <dt className="min-h-[3em] text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-2 min-h-[2.5em] text-sm font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative min-h-[480px] border-l border-line bg-[#ddd] sm:min-h-[900px] lg:min-h-0">
          <Image
            src="/images/hero-before-after.png"
            alt="Одна и та же комната до и после ремонта"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 62vw"
            className="object-cover object-center"
          />
          <figcaption className="absolute bottom-5 left-5 border border-white/30 bg-ink/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
            Один ракурс · два состояния
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
