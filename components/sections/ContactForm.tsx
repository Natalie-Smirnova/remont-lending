import { LeadCard } from "@/components/chat/LeadCard";
import { EstimatorButton } from "@/components/ui/EstimatorButton";
import { Section } from "@/components/ui/Section";
import { sampleLead } from "@/lib/content";

export function ContactForm() {
  return (
    <Section id="contacts" className="bg-cobalt text-white [&_h2]:text-white">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Предварительная оценка</p>
          <h2 className="mt-5 max-w-4xl font-display text-4xl font-normal leading-[0.96] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
            Сначала — диапазон и состав работ. Потом — замер и точная смета.
          </h2>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-white/85">
            Ответьте на несколько вопросов об объекте. Сметчик покажет вилку «от и до» только за
            работы и объяснит, что двигает цифру внутри неё.
          </p>
          <EstimatorButton variant="outline" className="mt-6 border-white bg-white text-cobalt hover:border-white hover:bg-paper">
            Открыть Сметчик
          </EstimatorButton>
          <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/85">Демонстрационный сценарий: заявка не отправляется реальной ремонтной компании.</p>
        </div>

        <div className="border-t border-white/30 pt-6 lg:border-0 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
            Что вы получаете в конце диалога
          </p>
          <div className="mt-5 text-ink">
            <LeadCard lead={sampleLead} heading="Пример заявки" />
          </div>
        </div>
      </div>
    </Section>
  );
}
