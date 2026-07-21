"use client";

import { MessageSquareText, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ChatMessage, TypingIndicator } from "./ChatMessage";
import { LeadCard } from "./LeadCard";
import { ESTIMATOR_OPEN_EVENT } from "@/lib/estimator";
import type { ChatMessage as ChatMessageType, Lead } from "@/lib/types";

const GREETING: ChatMessageType = {
  role: "assistant",
  content:
    "Здравствуйте. Я Сметчик — помогу определить предварительный диапазон стоимости работ. Для начала выберите состояние объекта или опишите квартиру своими словами.",
};

const SUGGESTIONS = [
  "Оценить новостройку в бетоне",
  "Посчитать ремонт White Box",
  "Оценить вторичку с демонтажем",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageType[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lead, setLead] = useState<Lead | null>(null);
  const [viewportBox, setViewportBox] = useState<{ height: string; top: string } | undefined>();
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener(ESTIMATOR_OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(ESTIMATOR_OPEN_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!open) return;

    // Блокируем скролл на обеих осях и на <html> тоже: overflow только на <body>
    // пропагируется на viewport и в Safari не удерживает страницу от горизонтального сдвига,
    // из-за которого fixed-диалог визуально уезжает за правый край экрана.
    const root = document.documentElement;
    const previous = {
      bodyOverflow: document.body.style.overflow,
      rootOverflow: root.style.overflow,
      rootOverscroll: root.style.overscrollBehavior,
    };
    document.body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    if (window.scrollX !== 0) window.scrollTo(0, window.scrollY);
    closeRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previous.bodyOverflow;
      root.style.overflow = previous.rootOverflow;
      root.style.overscrollBehavior = previous.rootOverscroll;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  /*
    Safari не уменьшает layout viewport под клавиатуру — уменьшается только visual viewport.
    Поэтому на мобильном высоту и смещение диалога берём из VisualViewport API:
    иначе диалог остаётся во всю высоту экрана и поле ввода прячется под клавиатурой.
  */
  useEffect(() => {
    const vv = window.visualViewport;
    if (!open || !vv) return;

    const sync = () => {
      if (!window.matchMedia("(min-width: 640px)").matches) {
        setViewportBox({ height: `${vv.height}px`, top: `${vv.offsetTop}px` });
      } else {
        setViewportBox(undefined);
      }
    };

    sync();
    vv.addEventListener("resize", sync);
    vv.addEventListener("scroll", sync);
    return () => {
      vv.removeEventListener("resize", sync);
      vv.removeEventListener("scroll", sync);
      setViewportBox(undefined);
    };
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, lead, open, viewportBox]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMessage: ChatMessageType = { role: "user", content: trimmed };
    const next = [...messages, userMessage];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data: { reply?: string; lead?: Lead } = await res.json();
      if (!res.ok || !data.reply) throw new Error("Estimator request failed");

      setMessages((previous) => [...previous, { role: "assistant", content: data.reply! }]);
      if (data.lead) setLead(data.lead);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: "Не получилось получить оценку. Попробуйте ещё раз или напишите позже — ваши данные не были отправлены.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      send(input);
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Открыть Сметчик"
          className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-[4px] border border-cobalt-dark bg-cobalt text-white shadow-[0_12px_40px_rgba(20,84,216,0.28)] transition-colors hover:bg-cobalt-dark sm:bottom-6 sm:right-6"
        >
          <MessageSquareText size={23} aria-hidden="true" />
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="estimator-title"
          /* 100dvh вместо inset-0: на мобильном Safari inset-0 меряется по «большому»
             вьюпорту (без адресной строки), из-за чего шапка или поле ввода оказываются
             за пределами видимой области. */
          style={viewportBox}
          className="fixed inset-x-0 top-0 z-50 flex h-[100dvh] w-full max-w-full flex-col overflow-hidden bg-white shadow-2xl sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[640px] sm:max-h-[calc(100dvh-3rem)] sm:w-[420px] sm:border sm:border-line"
        >
          <div className="flex shrink-0 items-start justify-between border-b border-cobalt-dark bg-cobalt px-5 py-4 text-white">
            <div className="min-w-0">
              <h2 id="estimator-title" className="text-lg font-semibold">Сметчик</h2>
              <p className="mt-1 text-xs text-white/75">Предварительный диапазон, не смета</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Закрыть Сметчик"
              className="grid h-11 w-11 place-items-center border border-white/35 text-white transition-colors hover:bg-white/10"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto overflow-x-hidden bg-paper p-4 sm:p-5">
            {messages.map((message, index) => (
              <ChatMessage key={`${message.role}-${index}`} message={message} />
            ))}
            {loading && <TypingIndicator />}
            {lead && <LeadCard lead={lead} />}

            {messages.length === 1 && !loading && (
              <div className="grid gap-2 pt-1">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    type="button"
                    key={suggestion}
                    onClick={() => send(suggestion)}
                    className="min-h-11 border border-line bg-white px-3 py-2 text-left text-xs leading-relaxed text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* pb с env(safe-area-inset-bottom) — чтобы поле ввода не пряталось под home indicator на iPhone. */}
          <div className="shrink-0 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4 sm:pb-4">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                aria-label="Сообщение Сметчику"
                placeholder="Например: новостройка, 72 м²…"
                /* text-base (16px) на мобильном обязателен: при кегле < 16px iOS Safari
                   принудительно зумит страницу на фокусе, и вся вёрстка «съезжает» —
                   fixed-элементы позиционируются по layout viewport, а видно меньшую область. */
                className="max-h-28 min-h-11 w-full min-w-0 flex-1 resize-none border border-line bg-white px-3 py-2.5 text-base text-ink outline-none placeholder:text-muted focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 sm:text-sm"
              />
              <button
                type="button"
                onClick={() => send(input)}
                disabled={loading || !input.trim()}
                aria-label="Отправить сообщение"
                className="grid h-11 w-11 shrink-0 place-items-center bg-cobalt text-white transition-colors hover:bg-cobalt-dark disabled:opacity-40"
              >
                <Send size={18} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] leading-relaxed text-muted">
              Демо на базе AI. Расчёт предварительный; данные не сохраняются в CRM.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
