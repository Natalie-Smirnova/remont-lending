import { Check } from "lucide-react";
import type { Lead } from "@/lib/types";

const temperatureLabels: Record<NonNullable<Lead["temperature"]>, string> = {
  hot: "готов записаться на замер",
  warm: "присматривается",
  cold: "пока просто интересуется",
};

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

export function LeadCard({ lead, heading = "Заявка собрана" }: { lead: Lead; heading?: string }) {
  const rows: { key: string; label: string; value: string }[] = fieldLabels
    .filter(({ key }) => {
      const value = lead[key];
      return value !== undefined && value !== null && value !== "";
    })
    .map(({ key, label }) => ({
      key,
      label,
      value: key === "area" ? `${lead.area} м²` : String(lead[key]),
    }));

  // Готовность клиента модель оценивает сама — для подрядчика это половина
  // ценности заявки, поэтому показываем её словами, а не кодом hot/warm/cold.
  if (lead.temperature) {
    rows.push({
      key: "temperature",
      label: "Готовность",
      value: temperatureLabels[lead.temperature],
    });
  }

  return (
    <div className="border border-cobalt bg-white p-4 sm:p-5">
      <div className="flex items-center gap-2 text-cobalt">
        <Check size={18} aria-hidden="true" />
        <p className="font-semibold">{heading}</p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Вот такая заявка приходит подрядчику: имя, телефон, площадь, тип объекта, бюджет и
        готовность клиента.
      </p>
      <dl className="mt-4 space-y-2 text-sm">
        {rows.map(({ key, label, value }) => (
          <div key={key} className="grid grid-cols-[88px_1fr] gap-2 border-t border-line pt-2">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Демонстрационный сценарий: данные показаны в интерфейсе и не уходят в реальную CRM.
      </p>
    </div>
  );
}
