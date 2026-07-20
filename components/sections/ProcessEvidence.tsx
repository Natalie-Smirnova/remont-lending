import { Section } from "@/components/ui/Section";
import { evidence } from "@/lib/content";

export function ProcessEvidence() {
  return (
    <Section
      id="proof"
      eyebrow="Контроль работ"
      title="Не обещания, а документы"
      subtitle="Каждый этап заканчивается проверяемым результатом. Именно это снижает риск неожиданной доплаты и скрытых дефектов."
      className="bg-white"
    >
      <div className="border-t border-line">
        {evidence.map((item) => (
          <article key={item.title} className="grid gap-6 border-b border-line py-7 md:grid-cols-[0.65fr_1fr_1.2fr] md:items-start">
            <h3 className="font-display text-2xl font-normal tracking-[-0.02em] text-ink">{item.title}</h3>
            <p className="text-sm leading-relaxed text-ink">{item.result}</p>
            <ul className="grid gap-2 text-sm text-muted sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
              {item.details.map((detail) => (
                <li key={detail} className="border-l-2 border-cobalt pl-3">{detail}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
