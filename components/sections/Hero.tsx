import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { EstimatorButton } from "@/components/ui/EstimatorButton";
import { projectFacts } from "@/lib/content";

/*
  Рамки плашки фактов разложены по индексам, потому что сетка меняется четыре раза:
  2 колонки (база) → 4 (sm) → 2 (lg) → 4 (xl). Вертикальная линейка нужна там, где
  ячейка не последняя в своём ряду, горизонтальная — только между рядами в режиме 2×2.
*/
const FACT_CELL_BORDERS = [
  "border-r border-line border-b sm:border-b-0 lg:border-b xl:border-b-0",
  "border-b border-line sm:border-b-0 sm:border-r lg:border-b lg:border-r-0 xl:border-r xl:border-b-0",
  "border-r border-line",
  "",
];

export function Hero() {
  return (
    <section id="top" className="overflow-hidden border-b border-line bg-paper">
      {/*
        min-h держит нижнюю границу экрана, но сам блок не должен перерастать вьюпорт:
        иначе CTA и плашка фактов уезжают под сгиб на ноутбуках (~740–800 px высоты).
        Поэтому размер заголовка привязан и к ширине (vw), и к высоте (vh).
      */}
      <div className="mx-auto grid max-w-[1600px] lg:min-h-[calc(100svh-73px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex min-w-0 flex-col justify-between px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-[clamp(1.25rem,2.5vh,2.75rem)] xl:px-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Демо-кейс · UX/UI + разработка + AI
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">
              Ремонт квартир в Москве
            </p>
            <h1
              aria-label="Из бетона — в готовый интерьер"
              className="mt-[clamp(0.75rem,2vh,1.5rem)] max-w-[13ch] text-balance font-display text-[clamp(2.75rem,min(4.6vw,6.6vh),4.75rem)] font-normal leading-[0.9] tracking-[-0.05em] text-ink"
            >
              Из{" "}бетона{" "}—<br />в готовый <span className="text-cobalt">интерьер</span>
            </h1>
            <p className="mt-[clamp(1rem,2.4vh,1.5rem)] max-w-[38ch] text-[clamp(1rem,2.2vh,1.125rem)] leading-relaxed text-ink">
              Ремонт квартиры с поэтапной приёмкой, понятной сметой и одним
              ответственным прорабом.
            </p>
            <p className="mt-2 max-w-[44ch] text-[clamp(0.8125rem,1.8vh,0.875rem)] leading-relaxed text-muted">
              Работы считаются отдельно от материалов. Точная смета — после обследования
              объекта.
            </p>

            {/* Кнопки в ряд начиная с sm: вертикальный стек на lg добавлял ~70 px и выталкивал факты за экран. */}
            <div className="mt-[clamp(1.25rem,3vh,1.75rem)] flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <EstimatorButton size="lg">Получить предварительный диапазон</EstimatorButton>
              <ButtonLink href="#case" size="lg" variant="outline">
                Посмотреть кейс 72 м²
              </ButtonLink>
            </div>
          </div>

          {/*
            Ячейки растягиваются гридом до общей высоты, mt-auto прижимает значение
            к низу — значения выравниваются по одной линии даже при подписи в две строки.

            Колонок 4 только там, где ячейка шире самого длинного значения
            («Новостройка» — 88 px). На lg текстовая колонка ~420 px, четыре ячейки по
            ~100 px, и слово налезало на разделитель — поэтому на lg возвращаемся к 2×2.
          */}
          <dl className="mt-[clamp(1.5rem,3.5vh,2.5rem)] grid grid-cols-2 border-t border-line sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {projectFacts.map((fact, index) => (
              <div
                key={fact.label}
                /* xl:pr-2 — на 1280 px четыре ячейки самые узкие за все брейкпоинты,
                   и 16 px правого отступа не оставляли места под «Новостройка» (88 px). */
                className={`flex min-w-0 flex-col py-4 pr-4 even:pl-4 lg:py-[clamp(0.625rem,1.7vh,1rem)] ${FACT_CELL_BORDERS[index]} sm:pl-4 sm:first:pl-0 lg:pl-0 lg:even:pl-4 xl:pl-4 xl:pr-2 xl:first:pl-0`}
              >
                <dt className="text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.14em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-auto pt-2 text-sm font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative min-h-[420px] border-l border-line bg-[#ddd] sm:min-h-[560px] lg:min-h-0">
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
