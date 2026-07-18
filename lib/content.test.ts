import { describe, expect, it } from "vitest";
import { evidence, objectScenarios, portfolioAuthor, projectFacts } from "./content";

describe("portfolio content", () => {
  it("uses one project and the real author contacts", () => {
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
