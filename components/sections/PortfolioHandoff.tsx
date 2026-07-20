import { ButtonLink } from "@/components/ui/Button";
import { EstimatorButton } from "@/components/ui/EstimatorButton";
import { portfolioAuthor } from "@/lib/content";

const capabilities = [
  "Адаптивный лендинг и дизайн-система",
  "Маркетинговая структура для сложной услуги",
  "AI-сметчик с квалификацией и сбором лида",
];

export function PortfolioHandoff() {
  return (
    <section id="portfolio-demo" className="border-t border-white/15 bg-[#101113] text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-10 border-b border-white/20 pb-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-status">Portfolio demo</p>
            <h2 className="mt-5 max-w-4xl font-display text-4xl font-normal leading-[0.96] tracking-[-0.035em] text-white sm:text-6xl xl:text-7xl">
              Демонстрационный сайт ремонта с AI-сметчиком
            </h2>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/65 sm:text-base">
              «РемонтДом» — вымышленный бренд. Проект создан для демонстрации UX/UI,
              frontend-разработки и AI-интеграции в реальном конверсионном сценарии.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink href={portfolioAuthor.telegram} target="_blank" rel="noreferrer" size="lg" className="w-full">
              Обсудить похожий сайт
            </ButtonLink>
            <EstimatorButton variant="outline" size="lg" className="w-full border-white/35 text-white hover:border-white hover:bg-white/10">
              Протестировать Сметчик
            </EstimatorButton>
          </div>
        </div>

        <div className="grid gap-10 pt-10 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-status">Автор проекта</p>
            <p className="mt-5 text-xl font-medium text-white">{portfolioAuthor.name}</p>
            <div className="mt-5 grid gap-3 text-sm text-white/70">
              <a href={portfolioAuthor.telegram} target="_blank" rel="noreferrer" className="w-fit border-b border-white/30 pb-1 hover:border-status hover:text-white">
                {portfolioAuthor.telegramLabel}
              </a>
              <a href={`mailto:${portfolioAuthor.email}`} className="w-fit border-b border-white/30 pb-1 hover:border-status hover:text-white">
                {portfolioAuthor.email}
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-status">Что показывает кейс</p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/70">
              {capabilities.map((item) => <li key={item} className="border-t border-white/20 pt-3">{item}</li>)}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-status">Другие работы</p>
            <p className="mt-5 text-sm leading-relaxed text-white/65">Проекты, интерфейсы и AI-интеграции — на сайте автора.</p>
            <a href={portfolioAuthor.portfolio} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center border-b border-status text-sm font-medium text-white hover:text-status">
              Открыть портфолио
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
