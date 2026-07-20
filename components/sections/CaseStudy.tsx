import { Section } from "@/components/ui/Section";
import { caseStudy, projectFacts } from "@/lib/content";

export function CaseStudy() {
  return (
    <Section id="case" eyebrow="Кейс объекта" title="72 м². Один проект вместо галереи случайных интерьеров">
      <div className="grid border-y border-line lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border-b border-line py-8 lg:border-b-0 lg:border-r lg:pr-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">Задача</p>
          <h3 className="mt-5 max-w-xl font-display text-3xl font-normal leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
            {caseStudy.title}
          </h3>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{caseStudy.brief}</p>

          <dl className="mt-10 grid grid-cols-2 border-t border-line">
            {projectFacts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-4 pr-5 odd:border-r even:pl-5">
                <dt className="min-h-[3em] text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{fact.label}</dt>
                <dd className="mt-2 min-h-[2.5em] text-sm font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid sm:grid-cols-2 lg:pl-12">
          <div className="border-b border-line py-8 sm:border-b-0 sm:border-r sm:pr-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">Ограничения</p>
            <ul className="mt-6 space-y-5">
              {caseStudy.constraints.map((item) => (
                <li key={item} className="border-t border-line pt-4 text-sm leading-relaxed text-ink">{item}</li>
              ))}
            </ul>
          </div>
          <div className="py-8 sm:pl-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">Состав работ</p>
            <ul className="mt-6 space-y-5">
              {caseStudy.scope.map((item) => (
                <li key={item} className="border-t border-line pt-4 text-sm leading-relaxed text-ink">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
