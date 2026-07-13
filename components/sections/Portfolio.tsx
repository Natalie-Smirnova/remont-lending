import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { portfolio } from "@/lib/content";

function Frame({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <div className="relative aspect-square overflow-hidden">
      <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
      <span className="absolute left-2 top-2 rounded-full bg-ink/75 px-2.5 py-1 text-xs font-medium text-white">
        {label}
      </span>
    </div>
  );
}

export function Portfolio() {
  return (
    <Section
      id="portfolio"
      eyebrow="Портфолио"
      title="Работы «до» и «после»"
      subtitle="Несколько наших объектов. Фото — демонстрационные плейсхолдеры."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {portfolio.map((item) => (
          <figure
            key={item.id}
            className="overflow-hidden rounded-2xl border border-sand-200 bg-white"
          >
            <div className="grid grid-cols-2">
              <Frame src={item.beforeImage} alt={`${item.title} — до ремонта`} label="До" />
              <Frame src={item.afterImage} alt={`${item.title} — после ремонта`} label="После" />
            </div>
            <figcaption className="flex items-center justify-between px-5 py-4">
              <span className="font-display font-bold text-ink">{item.title}</span>
              <span className="text-sm text-ink-muted">{item.area}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
