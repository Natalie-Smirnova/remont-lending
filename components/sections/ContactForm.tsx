import { EstimatorButton } from "@/components/ui/EstimatorButton";
import { Section } from "@/components/ui/Section";

export function ContactForm() {
  return (
    <Section id="contacts" className="bg-cobalt text-white [&_h2]:text-white">
      {/*
        Заголовок был 72 px с leading 0.96 — строки слипались и читались как одно пятно.
        Здесь: умеренный кегль, leading > 1, ширина ограничена по символам (ch),
        чтобы строка ломалась осмысленно, а не по случайной ширине колонки.
      */}
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
        Предварительная оценка
      </p>
      {/* Линейка общая для обеих колонок — так они стартуют с одной высоты,
          вместо «висящего» разделителя только в правой части. */}
      <div className="mt-6 grid gap-10 border-t border-white/40 pt-8 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div className="min-w-0">
          <h2 className="max-w-[24ch] font-display text-[clamp(1.875rem,3.2vw,2.875rem)] font-normal leading-[1.1] tracking-[-0.025em] text-white">
            Сначала — диапазон и состав работ. Потом — замер и точная смета.
          </h2>
        </div>

        <div className="min-w-0">
          <p className="max-w-[52ch] text-base leading-relaxed text-white">
            Ответьте на несколько вопросов об объекте. Сметчик покажет ориентир только за
            работы и объяснит, что может изменить расчёт.
          </p>
          <EstimatorButton
            variant="outline"
            size="lg"
            className="mt-7 border-white bg-white text-cobalt hover:border-white hover:bg-paper"
          >
            Открыть Сметчик
          </EstimatorButton>
          <p className="mt-5 max-w-[52ch] text-xs leading-relaxed text-white/90">
            Демонстрационный сценарий: заявка не отправляется реальной ремонтной компании.
          </p>
        </div>
      </div>
    </Section>
  );
}
