import { Plus } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { faq } from "@/lib/content";

export function Faq() {
  return (
    <Section id="faq" eyebrow="Вопросы" title="До начала работ">
      <div className="border-t border-line">
        {faq.map((item) => (
          <details key={item.question} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-base font-medium text-ink marker:content-none sm:text-lg">
              {item.question}
              <Plus className="h-5 w-5 shrink-0 text-cobalt transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="max-w-3xl pb-6 text-sm leading-relaxed text-muted sm:text-base">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
