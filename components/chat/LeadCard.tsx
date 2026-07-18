import { Check } from "lucide-react";
import type { Lead } from "@/lib/types";

const fieldLabels: { key: keyof Lead; label: string }[] = [
  { key: "name", label: "Имя" },
  { key: "phone", label: "Телефон" },
  { key: "preferredTime", label: "Время" },
  { key: "objectType", label: "Объект" },
  { key: "area", label: "Площадь" },
  { key: "repairType", label: "Ремонт" },
  { key: "budget", label: "Бюджет" },
  { key: "city", label: "Город" },
];

export function LeadCard({ lead }: { lead: Lead }) {
  const rows = fieldLabels.filter(({ key }) => {
    const value = lead[key];
    return value !== undefined && value !== null && value !== "";
  });

  return (
    <div className="border border-cobalt bg-white p-4">
      <div className="flex items-center gap-2 text-cobalt">
        <Check size={18} aria-hidden="true" />
        <p className="font-semibold">Контакт собран</p>
      </div>
      <dl className="mt-4 space-y-2 text-sm">
        {rows.map(({ key, label }) => (
          <div key={key} className="grid grid-cols-[88px_1fr] gap-2 border-t border-line pt-2">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium text-ink">{key === "area" ? `${lead[key]} м²` : String(lead[key])}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-muted">Демо: данные показаны в интерфейсе и не передаются в реальную CRM.</p>
    </div>
  );
}
