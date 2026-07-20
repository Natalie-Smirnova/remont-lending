"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { EstimatorButton } from "@/components/ui/EstimatorButton";

const navLinks = [
  { href: "#case", label: "Кейс" },
  { href: "#scope", label: "Что входит" },
  { href: "#process", label: "Как работаем" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#top" className="flex items-baseline gap-3 focus-visible:outline-2">
          <span className="text-lg font-semibold tracking-[-0.03em] text-ink">РемонтДом</span>
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-muted xl:inline">
            Демо-кейс · UX/UI + разработка + AI
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <EstimatorButton size="md">Сметчик</EstimatorButton>
          </div>
          <button
            type="button"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center border border-line bg-white text-ink md:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-paper px-5 py-5 md:hidden">
          <nav className="grid" aria-label="Мобильная навигация">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-3 text-base text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <EstimatorButton className="mt-5 w-full" onClick={() => setMenuOpen(false)}>
            Открыть Сметчик
          </EstimatorButton>
        </div>
      )}
    </header>
  );
}
