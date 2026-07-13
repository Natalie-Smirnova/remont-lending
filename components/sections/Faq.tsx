import { Section } from "@/components/ui/Section";
import { faq } from "@/lib/content";

export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="Вопросы и ответы"
      title="Частые вопросы"
    >
      <div className="mx-auto max-w-3xl divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white">
        {faq.map((item) => (
          <details key={item.question} className="group px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display font-semibold text-ink marker:content-none">
              {item.question}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 text-clay-500 transition-transform group-open:rotate-45"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
