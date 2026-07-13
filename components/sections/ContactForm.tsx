"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { company } from "@/lib/content";

const repairTypes = ["Косметический", "Капитальный", "Дизайнерский", "Под ключ"];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    // Демо: имитируем отправку заявки менеджеру.
    console.log("[CONTACT FORM]", data);
    setSubmitted(true);
  }

  return (
    <Section
      id="contacts"
      className="scroll-mt-20"
    >
      <div className="grid gap-10 rounded-3xl border border-sand-200 bg-white p-8 sm:p-12 lg:grid-cols-2">
        {/* Левая колонка — контакты */}
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-clay-600">
            Бесплатный замер
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Оставьте заявку — рассчитаем стоимость
          </h2>
          <p className="mt-4 text-ink-muted">
            Приедем на объект, снимем размеры и подготовим точную смету. Замер и
            консультация — бесплатно и ни к чему не обязывают.
          </p>

          <dl className="mt-8 space-y-3 text-sm">
            <div className="flex gap-2">
              <dt className="text-ink-muted">Телефон:</dt>
              <dd className="font-medium text-ink">{company.phone}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-ink-muted">Email:</dt>
              <dd className="font-medium text-ink">{company.email}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-ink-muted">Часы работы:</dt>
              <dd className="font-medium text-ink">{company.workingHours}</dd>
            </div>
          </dl>
        </div>

        {/* Правая колонка — форма или подтверждение */}
        <div className="rounded-2xl bg-sand-50 p-6 sm:p-8">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-clay-500 text-white">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">
                Заявка отправлена
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Это демонстрация — заявка не уходит реальному менеджеру. Данные выведены
                в консоль браузера.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => setSubmitted(false)}
              >
                Отправить ещё раз
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Field label="Ваше имя" name="name" placeholder="Как к вам обращаться" required />
              <Field
                label="Телефон"
                name="phone"
                type="tel"
                placeholder="+7 (___) ___-__-__"
                required
              />
              <div>
                <label htmlFor="repairType" className="mb-1.5 block text-sm font-medium text-ink">
                  Тип ремонта
                </label>
                <select
                  id="repairType"
                  name="repairType"
                  className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-ink outline-none focus:border-clay-400 focus:ring-2 focus:ring-clay-400/40"
                  defaultValue={repairTypes[3]}
                >
                  {repairTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
              <Field
                label="Площадь, м²"
                name="area"
                type="number"
                min={1}
                placeholder="Например, 45"
              />
              <Button type="submit" size="lg" className="w-full">
                Записаться на замер
              </Button>
              <p className="text-center text-xs text-ink-muted">
                Нажимая кнопку, вы соглашаетесь на обработку данных. Это демо — заявка
                никуда не отправляется.
              </p>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-ink outline-none placeholder:text-ink-muted/60 focus:border-clay-400 focus:ring-2 focus:ring-clay-400/40"
        {...rest}
      />
    </div>
  );
}
