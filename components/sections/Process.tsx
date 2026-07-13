import { Section } from "@/components/ui/Section";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <Section
      id="process"
      eyebrow="Как работаем"
      title="Пять понятных этапов"
      subtitle="Прозрачный процесс от заявки до сдачи. Вы всегда знаете, что происходит на объекте."
    >
      <ol className="relative grid gap-8 md:grid-cols-5 md:gap-4">
        {/* Соединительная линия на десктопе */}
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-sand-300 md:block" />

        {processSteps.map((step) => (
          <li key={step.step} className="relative flex gap-4 md:flex-col md:gap-0">
            <div className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-clay-500 font-display text-lg font-bold text-white">
              {step.step}
            </div>
            <div className="md:mt-5">
              <h3 className="font-display text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted md:pr-3">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
