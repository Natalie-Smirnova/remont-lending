import type { ChatMessage as ChatMessageType } from "@/lib/types";

export function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[88%] whitespace-pre-wrap border px-4 py-3 text-sm leading-relaxed ${isUser ? "border-cobalt bg-cobalt text-white" : "border-line bg-white text-ink"}`}>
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
