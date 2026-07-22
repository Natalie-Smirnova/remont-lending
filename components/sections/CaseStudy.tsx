import { Section } from "@/components/ui/Section";
import { caseStudy, projectFacts } from "@/lib/content";

export function CaseStudy() {
  return (
    <Section id="case" eyebrow="Кейс объекта" title="72 м². Один проект вместо галереи случайных интерьеров">
      {/*
        Три колонки одного ряда: вертикальные линейки — единственные разделители
        между ними. Внутри колонки ритм задаёт divide-y, поэтому линии никогда
        не притворяются «общей сеткой» и не обязаны совпадать по высоте.
      */}
      <div className="grid border-t border-line lg:grid-cols-[1.1fr_0.95fr_0.95fr]">
        <div className="min-w-0 border-b border-line py-8 lg:border-b-0 lg:border-r lg:pb-12 lg:pr-10 xl:pr-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">Задача</p>
          <h3 className="mt-6 max-w-[22ch] font-display text-3xl font-normal leading-[1.1] tracking-[-0.025em] text-ink sm:text-[2.5rem]">
            {caseStudy.title}
          </h3>
          <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted">{caseStudy.brief}</p>
        </div>

        <div className="min-w-0 border-b border-line py-8 lg:border-b-0 lg:border-r lg:px-10 lg:pb-12 xl:px-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">Ограничения</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {caseStudy.constraints.map((item) => (
              <li key={item} className="py-4 text-sm leading-relaxed text-ink">{item}</li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 py-8 lg:pb-12 lg:pl-10 xl:pl-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">Состав работ</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {caseStudy.scope.map((item) => (
              <li key={item} className="py-4 text-sm leading-relaxed text-ink">{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Факты — отдельной полосой во всю ширину: выравнивает низ секции и убирает пустоту под короткими колонками. */}
      <dl className="grid grid-cols-2 border-y border-line sm:grid-cols-4">
        {projectFacts.map((fact, index) => (
          <div
            key={fact.label}
            /* even:pl-5 — на мобиле сетка 2 колонки, и у правого столбца (чётные ячейки)
               без левого отступа «Срок сценария / 11 недель» прижимались к разделителю.
               Отступ симметричен pr-5; на sm его перекрывает sm:pl-5/sm:first:pl-0. */
            className={`flex min-w-0 flex-col py-5 pr-5 even:pl-5 ${
              index % 2 === 0 ? "border-r border-line" : ""
            } ${index < 2 ? "border-b border-line sm:border-b-0" : ""} sm:border-r sm:pl-5 sm:first:pl-0 sm:last:border-r-0`}
          >
            <dt className="text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.14em] text-muted">{fact.label}</dt>
            {/* mt-auto прижимает значение к низу: строки-ячейки растягиваются гридом до общей высоты,
                поэтому значения выравниваются по одной линии даже при подписи в две строки. */}
            <dd className="mt-auto pt-3 text-sm font-medium text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
