import { ButtonLink } from "@/components/ui/Button";
import { company } from "@/lib/content";

const navLinks = [
  { href: "#services", label: "Услуги" },
  { href: "#process", label: "Как работаем" },
  { href: "#pricing", label: "Цены" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand-200/70 bg-sand-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-clay-500 text-white">
            Р
          </span>
          {company.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-muted transition-colors hover:text-clay-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${company.phone.replace(/[^\d+]/g, "")}`}
            className="hidden text-sm font-medium text-ink lg:block"
          >
            {company.phone}
          </a>
          <ButtonLink href="#contacts" size="md">
            Записаться на замер
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
