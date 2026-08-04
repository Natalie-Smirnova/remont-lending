// Простой in-memory rate limiter (sliding window) для API-роутов.
// На serverless живёт в пределах тёплого инстанса — для демо этого достаточно,
// это костыль: в долгую нужен внешний стор (Upstash/Redis) поверх всех инстансов.

export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
export const RATE_LIMIT_MAX_REQUESTS = 20;

// Ключ (IP) → отметки времени запросов внутри окна.
const requestLog = new Map<string, number[]>();

/**
 * Регистрирует запрос и отвечает, превышен ли лимит для ключа.
 * Возвращает true, если запрос НАДО отклонить (429).
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (requestLog.get(key) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(key, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(key, recent);
  cleanup(windowStart);
  return false;
}

// Не даём Map расти бесконечно: изредка выкидываем ключи без свежих запросов.
function cleanup(windowStart: number) {
  if (requestLog.size < 500) return;
  for (const [key, timestamps] of requestLog) {
    if (timestamps.every((ts) => ts <= windowStart)) requestLog.delete(key);
  }
}
