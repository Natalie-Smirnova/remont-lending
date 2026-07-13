import type { Lead } from "@/lib/types";

const fieldLabels: { key: keyof Lead; label: string }[] = [
  { key: "name", label: "Имя" },
  { key: "phone", label: "Телефон" },
  { key: "preferredTime", label: "Время замера" },
  { key: "objectType", label: "Объект" },
  { key: "area", label: "Площадь" },
  { key: "repairType", label: "Тип ремонта" },
  { key: "budget", label: "Бюджет" },
  { key: "city", label: "Город" },
];

// Блок «заявка отправлена менеджеру» — имитация ухода лида в CRM.
export function LeadCard({ lead }: { lead: Lead }) {
  const rows = fieldLabels.filter(({ key }) => {
    const value = lead[key];
    return value !== undefined && value !== null && value !== "";
  });

  return (
    <div className="rounded-2xl border border-clay-100 bg-clay-50 p-4">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-clay-500 text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 5 5L20 7" />
          </svg>
        </span>
        <p className="font-display font-bold text-ink">Заявка отправлена менеджеру</p>
      </div>

      <dl className="mt-3 space-y-1.5 text-sm">
        {rows.map(({ key, label }) => (
          <div key={key} className="flex gap-2">
            <dt className="min-w-24 text-ink-muted">{label}:</dt>
            <dd className="font-medium text-ink">
              {key === "area" ? `${lead[key]} м²` : String(lead[key])}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-3 text-xs text-ink-muted">
        Демо: заявка не уходит в реальную CRM. Данные также выведены в консоль сервера.
      </p>
    </div>
  );
}
