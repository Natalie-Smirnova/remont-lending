# Демо-лендинг «Ремонт под ключ» + AI-виджет — Implementation Plan

> **For agentic workers:** Реализуется inline в текущей сессии. Шаги помечены чекбоксами (`- [ ]`). Спек исключает автотесты (YAGNI для портфолио-демо) — верификация ручная: `next build`, сценарий чата, мобильный вьюпорт ~375px.

**Goal:** Собрать одностраничный лендинг вымышленной компании по ремонту квартир под ключ с реально работающим AI-чат-виджетом на OpenAI, готовый к деплою на Vercel.

**Architecture:** Next.js 15 (App Router) + TypeScript + Tailwind. Контент отделён от вёрстки (`lib/content.ts`), секции получают данные пропсами. AI-виджет — клиентский компонент, общается с серверным `/api/chat`, который проксирует запрос к OpenAI `gpt-4o-mini` и через tool calling (`save_lead`) собирает структурированного лида. Ключ API только на сервере.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, `openai` SDK, `next/image` + Unsplash remotePatterns.

## Global Constraints

- Next.js App Router + TypeScript, деплой на Vercel.
- `OPENAI_API_KEY` — только в серверном коде (`process.env`), никогда на фронте.
- Модель: `gpt-4o-mini`.
- Палитра: тёплые нейтрали + акцент терракота/глина. Без ядовитых цветов.
- Русскоязычный контент (рынок СНГ). Данные вымышлены.
- Пометка «Демонстрационный проект. Компания и данные вымышлены» — в шапке и футере.
- Mobile-first, адаптив в каждой секции сразу. Чат на мобильном — почти на весь экран.
- Чистый компонентный код с понятными именами.

---

### Task 1: Скелет проекта и палитра

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx` (заглушка), `.env.example`, `.gitignore` (уже есть)

**Deliverable:** `npm install` + `npm run build` проходит, страница рендерит заглушку, палитра-токены доступны как CSS-переменные/Tailwind-классы.

- [ ] Создать `package.json` с зависимостями: `next@15`, `react@19`, `react-dom@19`, `openai`, dev: `typescript`, `@types/*`, `tailwindcss@4`, `@tailwindcss/postcss`.
- [ ] `next.config.ts` с `images.remotePatterns` для `images.unsplash.com`.
- [ ] `app/globals.css`: подключить Tailwind v4 (`@import "tailwindcss"`), объявить токены палитры через `@theme` (terracotta, sand/neutral, ink).
- [ ] `app/layout.tsx`: шрифты (next/font — Inter + заголовочный), метаданные (ru), `<html lang="ru">`, глобальный фон, sticky демо-пометка сверху.
- [ ] `app/page.tsx`: временная заглушка.
- [ ] `npm install` && `npm run build` → PASS.
- [ ] Commit.

---

### Task 2: Типы и контент

**Files:**
- Create: `lib/types.ts`, `lib/content.ts`

**Interfaces:**
- Produces: типы `Service`, `Advantage`, `ProcessStep`, `PortfolioItem`, `PricingPackage`, `Review`, `FaqItem`, `Lead`, `ChatMessage`; объект `content` со всеми данными лендинга.

**Deliverable:** Данные и типы доступны для импорта секциями. `npm run build` проходит.

- [ ] `lib/types.ts`: определить все типы (см. спек, `Lead` — как в разделе 6 спека).
- [ ] `lib/content.ts`: заполнить реальным русскоязычным демо-контентом — компания (напр. «РемонтДом»), услуги, преимущества, этапы, портфолио (Unsplash URL), 3 пакета цен, 3–4 отзыва, 5–6 FAQ.
- [ ] `npm run build` → PASS.
- [ ] Commit.

---

### Task 3: UI-примитивы

**Files:**
- Create: `components/ui/Button.tsx`, `components/ui/Section.tsx`, `components/ui/Badge.tsx`

**Interfaces:**
- Produces: `Button` (variant primary/outline, as link/button), `Section` (обёртка с id, заголовком, отступами), `Badge`.

**Deliverable:** Примитивы готовы, используются секциями.

- [ ] Реализовать три компонента с Tailwind-классами палитры.
- [ ] Commit.

---

### Task 4: Секции лендинга (статика)

**Files:**
- Create: `components/sections/Hero.tsx`, `Advantages.tsx`, `Services.tsx`, `Process.tsx`, `Portfolio.tsx`, `Pricing.tsx`, `Reviews.tsx`, `Faq.tsx`, `ContactForm.tsx`, `components/Footer.tsx`
- Modify: `app/page.tsx` (сборка всех секций)

**Interfaces:**
- Consumes: `content`, типы из Task 2; `Button`/`Section`/`Badge` из Task 3.

**Deliverable:** Полный статический лендинг, mobile-first, все 9 блоков + футер с демо-пометкой.

- [ ] Hero: оффер, подзаголовок, 2 CTA, крупный визуал (Unsplash), лёгкая асимметрия.
- [ ] Advantages: 3–4 плитки.
- [ ] Services: карточки типов ремонта с «от … за м²».
- [ ] Process: горизонтальный таймлайн (5 этапов), на мобильном — вертикальный.
- [ ] Portfolio: сетка до/после, аккуратная адаптивная grid.
- [ ] Pricing: 3 пакета, средний выделен.
- [ ] Reviews: 3–4 карточки, помечены «демо».
- [ ] Faq: аккордеон (нативный `<details>`), 5–6 вопросов.
- [ ] ContactForm: имя/телефон/тип ремонта/площадь, клиентская валидация, имитация отправки.
- [ ] Footer: контакты + демо-пометка.
- [ ] `app/page.tsx`: собрать всё сверху вниз.
- [ ] `npm run build` → PASS; визуальная проверка десктоп + ~375px.
- [ ] Commit.

---

### Task 5: Серверный `/api/chat` + системный промпт + tool

**Files:**
- Create: `lib/chat-prompt.ts`, `app/api/chat/route.ts`

**Interfaces:**
- Consumes: тип `Lead`, `ChatMessage` из Task 2; `OPENAI_API_KEY` из env.
- Produces: POST `/api/chat` принимает `{ messages: ChatMessage[] }`, возвращает `{ reply: string, lead?: Lead }`.

**Deliverable:** Эндпоинт отвечает через OpenAI, вызывает `save_lead`, логирует лид, не падает без ключа.

- [ ] `lib/chat-prompt.ts`: экспорт `SYSTEM_PROMPT` (из спека) и описание tool `save_lead` (JSON-schema параметров по `Lead`).
- [ ] `route.ts`: `runtime = 'nodejs'`; инициализация `openai`; вызов `chat.completions.create` с `tools`; обработка `tool_calls` → распарсить аргументы → `console.log('[LEAD]', lead)` → вернуть `{ reply, lead }`.
- [ ] Обработка ошибок: нет ключа / ошибка API → `{ reply: 'дружелюбное сообщение' }`, HTTP 200, без падения.
- [ ] Проверка `curl` локально (или через UI в Task 6).
- [ ] Commit.

---

### Task 6: Клиентский чат-виджет

**Files:**
- Create: `components/chat/ChatWidget.tsx`, `components/chat/ChatMessage.tsx`, `components/chat/LeadCard.tsx`
- Modify: `app/page.tsx` (примонтировать `ChatWidget`)

**Interfaces:**
- Consumes: `/api/chat` из Task 5; типы `ChatMessage`, `Lead`.

**Deliverable:** Плавающая кнопка → окно чата, реальный диалог, индикатор «печатает…», `LeadCard` при получении лида. Адаптив: на мобильном почти на весь экран.

- [ ] `ChatMessage`: пузырь user/assistant.
- [ ] `LeadCard`: блок «Заявка отправлена менеджеру» + собранные поля.
- [ ] `ChatWidget`: состояние `messages`/`lead`/`loading`; кнопка-триггер; окно; отправка на `/api/chat`; приветственное сообщение; автоскролл; Enter для отправки; обработка ошибок сети.
- [ ] Примонтировать в `page.tsx`.
- [ ] Проверка сценария: цена → квалификация → контакт → `LeadCard` + `[LEAD]` в консоли сервера.
- [ ] Commit.

---

### Task 7: Мобильная проверка и полировка

**Deliverable:** Все секции и чат корректны на ~375px.

- [ ] Пройти каждую секцию на узком вьюпорте, поправить переносы/отступы/сетки.
- [ ] Проверить чат: кнопка не перекрывает контент, окно не выходит за экран, клавиатура не ломает layout.
- [ ] Commit при изменениях.

---

### Task 8: README, env, подготовка к Vercel

**Files:**
- Create: `README.md`
- Verify: `.env.example`

**Deliverable:** README (что это, стек, как запустить, куда положить ключ на Vercel). Финальный `npm run build`.

- [ ] README: одна строка «что это» + стек + `npm install && npm run dev` + инструкция про `OPENAI_API_KEY` в Vercel (Project Settings → Environment Variables).
- [ ] `.env.example` с `OPENAI_API_KEY=`.
- [ ] Финальный `npm run build` → PASS.
- [ ] Commit.

---

## Self-Review

**Spec coverage:** Task 1 (стек/палитра/демо-пометка), Task 2 (контент/типы/Lead), Task 3–4 (все 10 блоков лендинга, адаптив), Task 5 (`/api/chat`, системный промпт, tool save_lead, ключ на сервере, ошибки), Task 6 (виджет, LeadCard, «печатает…»), Task 7 (мобильный), Task 8 (README/env/Vercel). Все разделы спека покрыты.

**Placeholder scan:** Контент в Task 2 — реальный демо-текст, не заглушки. Нет TBD/TODO.

**Type consistency:** `Lead`, `ChatMessage` определены в Task 2 и используются в Task 5/6 с тем же именованием. `/api/chat` контракт `{ messages }` → `{ reply, lead? }` согласован между Task 5 и 6.
