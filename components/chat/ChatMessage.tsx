import type { ChatMessage as ChatMessageType } from "@/lib/types";

export function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex min-w-0 ${isUser ? "justify-end" : "justify-start"}`}>
      {/* min-w-0 + break-words: без них flex-элемент не сжимается меньше своего min-content
          и пузырь вылезает за правый край на узких экранах. */}
      <div className={`min-w-0 max-w-[85%] overflow-hidden whitespace-pre-wrap break-words border px-4 py-3 text-sm leading-relaxed ${isUser ? "border-cobalt bg-cobalt text-white" : "border-line bg-white text-ink"}`}>
        {message.content}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start" aria-label="Сметчик печатает">
      <div className="flex items-center gap-1 border border-line bg-white px-4 py-3">
        {[0, 150, 300].map((delay) => (
          <span key={delay} className="h-1.5 w-1.5 animate-bounce rounded-full bg-cobalt" style={{ animationDelay: `${delay}ms` }} />
        ))}
      </div>
    </div>
  );
}
