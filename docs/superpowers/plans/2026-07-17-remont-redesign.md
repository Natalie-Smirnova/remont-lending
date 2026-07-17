# «РемонтДом» Editorial Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Перестроить существующий демо-лендинг ремонта в авторский портфолио-кейс Натальи Смирновой с редакционным дизайном, правдоподобным визуалом «до/после» и работающим AI-сметчиком.

**Architecture:** Сохраняем Next.js 15 App Router и серверный `/api/chat`. Контент становится предметной моделью одного проекта и трёх сценариев объекта; секции рендерят данные из `lib/content.ts`. Общий клиентский `EstimatorButton` открывает существующий `ChatWidget` через browser event, поэтому hero, header и портфолио-handoff используют одно поведение без prop drilling.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, OpenAI SDK, next/font, next/image, lucide-react, Vitest, Testing Library.

---

## File map

- Modify `app/layout.tsx`: новая типографика, metadata, без глобальной демо-полосы.
- Modify `app/globals.css`: paper/ink/cobalt/status токены, focus и reduced-motion.
- Modify `app/page.tsx`: новая композиция секций без Reviews и случайного Portfolio.
- Modify `lib/types.ts`: типы ProjectFact, EvidenceItem, ObjectScenario, WorkflowStep.
- Replace `lib/content.ts`: единый проект 72 м², доказательства, сценарии и FAQ.
- Modify `lib/chat-prompt.ts`: роль «Сметчика», диапазоны только за работы и оговорки.
- Create `lib/estimator.ts`: имя DOM-события для открытия чата.
- Modify `components/ui/Button.tsx`, `Section.tsx`, `Badge.tsx`: прямоугольная геометрия и cobalt states.
- Create `components/ui/EstimatorButton.tsx`: единый action для открытия AI-сметчика.
- Modify `components/Header.tsx`: desktop nav, mobile menu, portfolio badge.
- Modify `components/sections/Hero.tsx`: editorial 40/60 hero и локальный before/after asset.
- Create `components/sections/CaseStudy.tsx`: подробный проект 72 м².
- Create `components/sections/ProcessEvidence.tsx`: смета, акт, отчёт и чек-лист.
- Replace `components/sections/Pricing.tsx`: сценарии объекта вместо SaaS-тарифов.
- Replace `components/sections/Process.tsx`: этапы без декоративной нумерации.
- Modify `components/sections/Faq.tsx`: новая геометрия и предметный FAQ.
- Replace `components/sections/ContactForm.tsx`: финальный product CTA к «Сметчику».
- Create `components/sections/PortfolioHandoff.tsx`: авторство, компетенции и реальные контакты.
- Modify `components/Footer.tsx`: компактный авторский footer.
- Modify `components/chat/*`: cobalt UI, event opening, Escape, scroll lock, mobile full-screen.
- Create `public/images/hero-before-after.png`: утверждённый локальный asset.
- Create `vitest.config.ts`, `src-tests/setup.ts`, focused component/content tests.

### Task 1: Test foundation and content contract

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `src-tests/setup.ts`
- Create: `lib/content.test.ts`
- Modify: `lib/types.ts`
- Replace: `lib/content.ts`

- [ ] **Step 1: Add test scripts and dependencies**

Add `"test": "vitest run"` and `"test:watch": "vitest"`. Install `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, and `lucide-react`.

- [ ] **Step 2: Write the failing content contract**

```ts
import { describe, expect, it } from "vitest";
import { projectFacts, evidence, objectScenarios, portfolioAuthor } from "./content";

describe("portfolio content", () => {
  it("uses one project and real author contacts", () => {
    expect(projectFacts.map((fact) => fact.value)).toContain("72 м²");
    expect(evidence).toHaveLength(4);
    expect(objectScenarios.map((item) => item.name)).toEqual([
      "White Box",
      "Новостройка в бетоне",
      "Вторичка с демонтажем",
    ]);
    expect(portfolioAuthor.telegram).toBe("https://t.me/smirnova_natallia");
    expect(portfolioAuthor.email).toBe("nvsmirnova.work@gmail.com");
  });
});
```

- [ ] **Step 3: Run the test and verify failure**

Run `npm test -- lib/content.test.ts`. Expected: FAIL because the new exports do not exist.

- [ ] **Step 4: Add focused types and content**

Define:

```ts
export type ProjectFact = { label: string; value: string };
export type EvidenceItem = { title: string; result: string; details: string[] };
export type ObjectScenario = {
  id: string;
  name: string;
  priceFrom: string;
  summary: string;
  includes: string[];
  excludes: string;
};
export type WorkflowStep = { title: string; result: string; document: string };
```

Replace generic service/review/portfolio arrays with the exact project facts, evidence, object scenarios, workflow, FAQ and portfolio author described in the spec.

- [ ] **Step 5: Run the test and commit**

Run `npm test -- lib/content.test.ts`; expected PASS. Commit only Task 1 files.

### Task 2: Design system and shared actions

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `components/ui/Button.tsx`
- Modify: `components/ui/Section.tsx`
- Modify: `components/ui/Badge.tsx`
- Create: `lib/estimator.ts`
- Create: `components/ui/EstimatorButton.tsx`
- Create: `components/ui/EstimatorButton.test.tsx`

- [ ] **Step 1: Write the failing estimator action test**

```tsx
it("dispatches the estimator event", async () => {
  const listener = vi.fn();
  window.addEventListener(ESTIMATOR_OPEN_EVENT, listener);
  render(<EstimatorButton>Открыть</EstimatorButton>);
  await userEvent.click(screen.getByRole("button", { name: "Открыть" }));
  expect(listener).toHaveBeenCalledOnce();
});
```

- [ ] **Step 2: Run and verify failure**

Run `npm test -- components/ui/EstimatorButton.test.tsx`; expected FAIL because files do not exist.

- [ ] **Step 3: Implement the event contract**

```ts
export const ESTIMATOR_OPEN_EVENT = "remontdom:open-estimator";
export function openEstimator() {
  window.dispatchEvent(new Event(ESTIMATOR_OPEN_EVENT));
}
```

Implement `EstimatorButton` as a client button that reuses the shared Button component and calls `openEstimator()`.

- [ ] **Step 4: Apply the visual system**

Use `Source_Serif_4` and `IBM_Plex_Sans`; replace sand/clay tokens with paper/ink/line/cobalt/status. Buttons use 4 px radius, no pills or arrows. Add global `:focus-visible`, `scroll-margin`, and reduced-motion rules.

- [ ] **Step 5: Run tests and commit**

Run `npm test`; expected PASS. Commit Task 2 files.

### Task 3: Header, hero and local asset

**Files:**
- Create: `public/images/hero-before-after.png`
- Modify: `components/Header.tsx`
- Modify: `components/sections/Hero.tsx`
- Create: `components/sections/Hero.test.tsx`

- [ ] **Step 1: Copy the approved image non-destructively**

Copy `exec-586f74de-1450-4771-bd07-76b6c984f348.png` to `public/images/hero-before-after.png`. Verify dimensions and file type.

- [ ] **Step 2: Write the failing hero test**

Assert the H1 `Из бетона — в готовый интерьер`, project facts, both CTA labels, and image alt describing one room before and after.

- [ ] **Step 3: Implement Header and Hero**

Header includes the wordmark, `Демо-кейс · UX/UI + разработка + AI`, four anchors, a mobile menu, and `Сметчик`. Hero uses a 40/60 grid on desktop, full image on mobile, project facts instead of fake company metrics, and no decorative arrows.

- [ ] **Step 4: Verify and commit**

Run the focused test and `npm run build`. Expected PASS. Commit Task 3 files.

### Task 4: Case narrative, evidence, scenarios and workflow

**Files:**
- Create: `components/sections/CaseStudy.tsx`
- Create: `components/sections/ProcessEvidence.tsx`
- Replace: `components/sections/Pricing.tsx`
- Replace: `components/sections/Process.tsx`
- Modify: `components/sections/Faq.tsx`
- Modify: `app/page.tsx`
- Create: `components/sections/CaseStudy.test.tsx`

- [ ] **Step 1: Write the failing case test**

Assert that the case renders `72 м²`, `Смета`, `Акт скрытых работ`, `White Box`, `Новостройка в бетоне`, `Вторичка с демонтажем`, and the named workflow stages without `01`/`02` text.

- [ ] **Step 2: Run and verify failure**

Run the focused test; expected FAIL because the new sections are missing.

- [ ] **Step 3: Implement content sections**

Use editorial rows, bordered tables and asymmetric columns. Evidence items render as document-like rows, scenarios explicitly label `только работы`, and workflow shows result + client document with no numbered circles or arrows.

- [ ] **Step 4: Recompose the page**

Render: Header → Hero → CaseStudy → ProcessEvidence → Pricing → Process → Faq → ContactForm → PortfolioHandoff → Footer → ChatWidget. Remove Advantages, Services, Portfolio and Reviews from the page composition.

- [ ] **Step 5: Test, build and commit**

Run `npm test` and `npm run build`; expected PASS. Commit Task 4 files.

### Task 5: AI estimator and mobile behavior

**Files:**
- Modify: `components/chat/ChatWidget.tsx`
- Modify: `components/chat/ChatMessage.tsx`
- Modify: `components/chat/LeadCard.tsx`
- Modify: `lib/chat-prompt.ts`
- Replace: `components/sections/ContactForm.tsx`
- Create: `components/chat/ChatWidget.test.tsx`

- [ ] **Step 1: Write failing interaction tests**

Test that the external estimator event opens the panel, heading is `Сметчик`, Escape closes it, suggestions ask for a preliminary range, and the demo notice remains visible.

- [ ] **Step 2: Run and verify failure**

Run the focused test; expected FAIL with the old assistant labels and no event listener.

- [ ] **Step 3: Implement estimator UI**

Listen to `ESTIMATOR_OPEN_EVENT`, focus the close button, close on Escape, lock body scroll while open, and restore it on cleanup. Mobile is `inset-0`; desktop is a 420×640 panel. Replace clay and pill shapes with cobalt and small radii. Use lucide icons.

- [ ] **Step 4: Update estimator copy and prompt**

Collect object state, area, scope and start date; return a preliminary work-only range and change factors. Always state that exact cost and duration require inspection. Keep `save_lead` tool calling and the API contract unchanged.

- [ ] **Step 5: Replace the fake company form**

The product CTA explains what the estimator returns and opens the same AI panel. No duplicate form or fake company phone/email remains.

- [ ] **Step 6: Test, build and commit**

Run `npm test` and `npm run build`; expected PASS. Commit Task 5 files.

### Task 6: Portfolio handoff and author contacts

**Files:**
- Create: `components/sections/PortfolioHandoff.tsx`
- Modify: `components/Footer.tsx`
- Create: `components/sections/PortfolioHandoff.test.tsx`

- [ ] **Step 1: Write the failing contact test**

Assert the links `https://t.me/smirnova_natallia`, `mailto:nvsmirnova.work@gmail.com`, and `https://www.nsmirnova.dev/`, plus `Наталья Смирнова` and `Демонстрационный сайт ремонта с AI-сметчиком`.

- [ ] **Step 2: Implement the handoff**

Create a dark section with portfolio label, two CTAs, competency list, author/contact column and demo disclosure. Footer repeats only the author, portfolio link and 2026 case label.

- [ ] **Step 3: Test and commit**

Run `npm test`; expected PASS. Commit Task 6 files.

### Task 7: Visual QA, accessibility and regression fixes

**Files:**
- Modify: only files implicated by verification.

- [ ] **Step 1: Run automated checks**

Run `npm test`, `npm run build`, and `git diff --check`; all must pass.

- [ ] **Step 2: Capture desktop and mobile**

Run the app and inspect 1440×1024 and 390×844. Verify hero image is fully visible, no horizontal overflow, header fits, portfolio links are visible, and mobile estimator fills the viewport.

- [ ] **Step 3: Compare against the approved target**

Place the approved mock direction and rendered screenshot in one comparison input. Fix typography, spacing, colors, crop, borders and radii that visibly drift.

- [ ] **Step 4: Interaction pass**

Test anchors, mobile menu, every estimator opener, Escape, scroll lock, FAQ keyboard behavior, prompt error state and external author links.

- [ ] **Step 5: Final commit**

Commit only verified fixes. Preserve the user's unrelated `.gitignore` modification.

### Task 8: Figma documentation artifact

**Files:**
- External Figma design file; no production code changes expected.

- [ ] **Step 1: Create one Figma file**

Create a design file named `РемонтДом — portfolio case redesign`.

- [ ] **Step 2: Build frames**

Add audit summary, design tokens, desktop 1440 frame, mobile 390 frame, estimator closed/open states and the before/after geometry note.

- [ ] **Step 3: Verify and hand off**

Capture screenshots of the main frames, check against the implemented page, and return the Figma URL with the local prototype URL.

## Self-review

- Spec coverage: visual system, coherent hero, single case, evidence, object scenarios, workflow, AI estimator, mobile behavior, portfolio author block, contacts, Figma and verification each map to a task.
- Проверка незаполненных мест: все шаги содержат конкретный результат и команду проверки.
- Type consistency: content exports and types used by Tasks 1, 4 and 6 have one naming scheme; estimator event and API contract stay stable across Tasks 2 and 5.
- Scope: one product redesign with one supporting documentation artifact; no CRM, CMS or server rewrite.
