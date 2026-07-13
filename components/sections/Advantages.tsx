import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { advantages } from "@/lib/content";

export function Advantages() {
  return (
    <Section
      id="advantages"
      eyebrow="Почему нам доверяют"
      title="Ремонт без сюрпризов в счёте"
      subtitle="Мы убрали главные страхи заказчика: рост сметы, срыв сроков и «а гарантии никакой»."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {advantages.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-sand-200 bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-clay-50 text-clay-500">
              <Icon name={item.icon} className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
