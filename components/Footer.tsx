import { company } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-sand-100">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-clay-500 text-white">
                Р
              </span>
              {company.name}
            </div>
            <p className="mt-3 text-sm text-ink-muted">
              Ремонт квартир под ключ в срок и по смете.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Разделы</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              <li><a href="#services" className="hover:text-clay-600">Услуги</a></li>
              <li><a href="#pricing" className="hover:text-clay-600">Цены</a></li>
              <li><a href="#reviews" className="hover:text-clay-600">Отзывы</a></li>
              <li><a href="#faq" className="hover:text-clay-600">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Контакты</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              <li>{company.phone}</li>
              <li>{company.email}</li>
              <li>{company.city}</li>
              <li>{company.workingHours}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">О проекте</h3>
            <p className="mt-3 text-sm text-ink-muted">
              Демонстрационный проект для портфолио. Компания «{company.name}» и все
              данные вымышлены.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-sand-200 pt-6 text-center text-xs text-ink-muted">
          © 2026 {company.name} (демо). Дизайн и разработка — демонстрационный кейс
          «лендинг + AI-ассистент».
        </div>
      </div>
    </footer>
  );
}
