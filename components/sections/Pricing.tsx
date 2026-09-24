import { Section } from "@/components/ui/Section";
import { EstimatorButton } from "@/components/ui/EstimatorButton";
import { objectScenarios } from "@/lib/content";

export function Pricing() {
  return (
    <Section
      id="scope"
      eyebrow="Что входит"
      title="Ориентир зависит от состояния объекта"
      subtitle="Диапазоны ниже относятся только к работам. Материалы, мебель и техника считаются отдельно."
    >
      <div className="grid border-l border-t border-line lg:grid-cols-3">
        {objectScenarios.map((scenario) => (
          <article key={scenario.id} className="flex min-h-full flex-col border-b border-r border-line bg-white p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cobalt">Только работы</p>
            <h3 className="mt-6 flex min-h-[2.2em] items-start font-display text-3xl font-normal tracking-[-0.025em] text-ink">{scenario.name}</h3>
            <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-cobalt">{scenario.priceRange}</p>
            <p className="mt-5 min-h-12 text-sm leading-relaxed text-muted">{scenario.summary}</p>
            <ul className="mt-8 flex-1 border-t border-line">
              {scenario.includes.map((item) => (
                <li key={item} className="border-b border-line py-3 text-sm text-ink">{item}</li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted"><strong className="font-semibold text-ink">Не входит:</strong> {scenario.excludes}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-line pt-6 sm:flex-row sm:items-center">
        <p className="max-w-2xl text-sm leading-relaxed text-muted">Сметчик уточнит площадь и состояние объекта, затем покажет предварительный диапазон и список групп работ.</p>
        <EstimatorButton className="shrink-0">Оценить похожий объект</EstimatorButton>
      </div>
    </Section>
  );
}
