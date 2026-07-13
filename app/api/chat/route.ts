import OpenAI from "openai";
import { NextResponse } from "next/server";
import { SAVE_LEAD_TOOL, SYSTEM_PROMPT } from "@/lib/chat-prompt";
import type { ChatMessage, Lead } from "@/lib/types";

export const runtime = "nodejs";

const MODEL = "gpt-4o-mini";

// Дружелюбный фолбэк, когда LLM недоступна (нет ключа / ошибка API).
const FALLBACK_REPLY =
  "Извините, ассистент сейчас недоступен. Попробуйте написать чуть позже или оставьте заявку через форму на сайте — менеджер перезвонит.";

type ChatRequest = { messages: ChatMessage[] };

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    // Ключ не задан — не роняем UI, возвращаем понятное сообщение.
    return NextResponse.json({ reply: FALLBACK_REPLY });
  }

  let body: ChatRequest;
  try {
    body = (await request.json()) as ChatRequest;
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const history = Array.isArray(body.messages) ? body.messages : [];
  const openai = new OpenAI({ apiKey });

  const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history.map((m) => ({ role: m.role, content: m.content })),
  ];

  try {
    // Шаг 1: обычный ответ ассистента (модель может вызвать save_lead).
    const first = await openai.chat.completions.create({
      model: MODEL,
      messages,
      tools: [SAVE_LEAD_TOOL],
      tool_choice: "auto",
      temperature: 0.6,
    });

    const choice = first.choices[0].message;
    const toolCall = choice.tool_calls?.[0];

    // Модель не собирала заявку — просто отдаём текст.
    if (!toolCall) {
      return NextResponse.json({ reply: choice.content ?? "" });
    }

    // Шаг 2: заявка собрана. Парсим лид и логируем (имитация ухода в CRM).
    const lead = safeParseLead(toolCall.function.arguments);
    console.log("[LEAD]", lead);

    // Возвращаем результат функции модели, чтобы она сформулировала
    // естественное завершающее сообщение.
    const second = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        ...messages,
        choice,
        {
          role: "tool",
          tool_call_id: toolCall.id,
          content: JSON.stringify({ status: "ok", saved: true }),
        },
      ],
      temperature: 0.6,
    });

    return NextResponse.json({
      reply: second.choices[0].message.content ?? "Спасибо! Заявка передана менеджеру.",
      lead,
    });
  } catch (error) {
    console.error("[api/chat] OpenAI error:", error);
    return NextResponse.json({ reply: FALLBACK_REPLY });
  }
}

// Аккуратно разбираем аргументы функции в объект Lead.
function safeParseLead(raw: string): Lead {
  try {
    const parsed = JSON.parse(raw) as Partial<Lead>;
    return {
      name: parsed.name ?? "",
      phone: parsed.phone ?? "",
      preferredTime: parsed.preferredTime,
      objectType: parsed.objectType,
      area: parsed.area,
      repairType: parsed.repairType,
      budget: parsed.budget,
      city: parsed.city,
      temperature: parsed.temperature,
    };
  } catch {
    return { name: "", phone: "" };
  }
}
