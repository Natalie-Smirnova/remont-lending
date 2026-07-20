import { EstimatorButton } from "@/components/ui/EstimatorButton";
import { Section } from "@/components/ui/Section";

export function ContactForm() {
  return (
    <Section id="contacts" className="bg-cobalt text-white [&_h2]:text-white">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">Предварительная оценка</p>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-normal leading-[0.96] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
            Сначала — диапазон и состав работ. Потом — замер и точная смета.
          </h2>
        </div>
        <div className="border-t border-white/30 pt-6">
          <p className="text-sm leading-relaxed text-white/80">Ответьте на несколько вопросов об объекте. Сметчик покажет ориентир только за работы и объяснит, что может изменить расчёт.</p>
          <EstimatorButton variant="outline" className="mt-6 border-white bg-white text-cobalt hover:border-white hover:bg-paper">
            Открыть Сметчик
          </EstimatorButton>
          <p className="mt-4 text-[11px] leading-relaxed text-white/65">Демонстрационный сценарий: заявка не отправляется реальной ремонтной компании.</p>
        </div>
      </div>
    </Section>
  );
}
