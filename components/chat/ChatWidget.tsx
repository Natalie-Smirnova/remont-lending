"use client";

import { useEffect, useRef, useState } from "react";
import { ChatMessage, TypingIndicator } from "./ChatMessage";
import { LeadCard } from "./LeadCard";
import type { ChatMessage as ChatMessageType, Lead } from "@/lib/types";

const GREETING: ChatMessageType = {
  role: "assistant",
  content:
    "Здравствуйте! Я ассистент РемонтДом 👋 Подскажу по услугам, срокам и примерной стоимости, помогу записаться на бесплатный замер. Расскажите, что за квартира и что хотите сделать?",
};

const SUGGESTIONS = [
  "Сколько стоит ремонт под ключ?",
  "Делаете ремонт в новостройке?",
  "За сколько сделаете двушку?",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageType[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lead, setLead] = useState<Lead | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  // Автоскролл к последнему сообщению.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, lead, open]);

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
      const data: { reply: string; lead?: Lead } = await res.json();

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      if (data.lead) setLead(data.lead);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Не получилось связаться с сервером. Проверьте соединение и попробуйте ещё раз.",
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
      {/* Плавающая кнопка */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Открыть чат с ассистентом"
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-clay-500 text-white shadow-lg shadow-clay-500/30 transition-transform hover:scale-105 hover:bg-clay-600"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.9-.9L3 21l1.9-5.6A8.5 8.5 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5Z" />
          </svg>
        </button>
      )}

      {/* Панель чата */}
      {open && (
        <div className="fixed bottom-0 right-0 z-50 flex h-[85vh] w-full flex-col overflow-hidden border border-sand-200 bg-white shadow-2xl sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[400px] sm:rounded-3xl">
          {/* Шапка */}
          <div className="flex items-center justify-between bg-clay-500 px-4 py-3 text-white">
            <div>
              <p className="font-display font-bold">Ассистент РемонтДом</p>
              <p className="text-xs text-white/80">Обычно отвечает сразу</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Свернуть чат"
              className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-white/15"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Лента сообщений */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, i) => (
              <ChatMessage key={i} message={message} />
            ))}

            {loading && <TypingIndicator />}
            {lead && <LeadCard lead={lead} />}

            {/* Стартовые подсказки (пока идёт только приветствие) */}
            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-sand-300 px-3 py-1.5 text-xs text-ink-muted transition-colors hover:border-clay-400 hover:text-clay-600"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Поле ввода */}
          <div className="border-t border-sand-200 p-3">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Напишите сообщение…"
                className="max-h-28 flex-1 resize-none rounded-xl border border-sand-300 bg-sand-50 px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-muted/60 focus:border-clay-400 focus:ring-2 focus:ring-clay-400/30"
              />
              <button
                onClick={() => send(input)}
                disabled={loading || !input.trim()}
                aria-label="Отправить"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-clay-500 text-white transition-colors hover:bg-clay-600 disabled:opacity-50"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                </svg>
              </button>
            </div>
            <p className="mt-1.5 text-center text-[11px] text-ink-muted">
              Демо-ассистент на базе ИИ. Ответы предварительные.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
