import { Section } from "@/components/ui/Section";
import { workflow } from "@/lib/content";

export function Process() {
  return (
    <Section
      id="process"
      eyebrow="Как работаем"
      title="У каждого этапа есть результат"
      subtitle="Клиент принимает не обещание «всё идёт по плану», а конкретную работу и документ."
      className="bg-ink text-white"
      theme="dark"
    >
      <div className="border-t border-white/25">
        {workflow.map((step) => (
          <article key={step.title} className="grid gap-5 border-b border-white/25 py-7 md:grid-cols-[0.7fr_1.3fr_1fr]">
            <h3 className="font-display text-2xl font-normal tracking-[-0.02em] text-white">{step.title}</h3>
            <p className="text-sm leading-relaxed text-white/75">{step.result}</p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-status">{step.document}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
