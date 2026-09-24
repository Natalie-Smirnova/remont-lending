import { describe, expect, it } from "vitest";
import { SYSTEM_PROMPT } from "./chat-prompt";
import { evidence, objectScenarios, portfolioAuthor, projectFacts, sampleLead } from "./content";

describe("portfolio content", () => {
  it("uses one project and the real author contacts", () => {
    expect(projectFacts.map((fact) => fact.value)).toContain("72 м²");
    expect(evidence).toHaveLength(4);
    expect(objectScenarios.map((item) => item.name)).toEqual([
      "White Box",
      "Новостройка в бетоне",
      "Вторичка с демонтажем",
    ]);
    expect(portfolioAuthor.telegram).toBe("https://t.me/nsmirnova_dev");
    expect(portfolioAuthor.email).toBe("hello@nsmirnova.dev");
  });

  it("prices the Belarusian market in BYN and always as a range", () => {
    for (const scenario of objectScenarios) {
      expect(scenario.priceRange).toContain("BYN");
      expect(scenario.priceRange).not.toContain("₽");
      // «350–500», а не «от 350»: страница обещает вилку «от и до».
      expect(scenario.priceRange).toMatch(/\d+–\d+/);
    }

    expect(SYSTEM_PROMPT).toContain("BYN");
    expect(SYSTEM_PROMPT).not.toContain("₽");
    expect(SYSTEM_PROMPT).toContain("Минск");
    expect(sampleLead.city).toBe("Минск");
  });
});
