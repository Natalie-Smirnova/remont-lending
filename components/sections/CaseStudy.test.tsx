import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CaseStudy } from "./CaseStudy";
import { ProcessEvidence } from "./ProcessEvidence";
import { Pricing } from "./Pricing";
import { Process } from "./Process";

describe("editorial case sections", () => {
  it("shows a specific project, proof and object scenarios without numbered steps", () => {
    const { container } = render(
      <>
        <CaseStudy />
        <ProcessEvidence />
        <Pricing />
        <Process />
      </>,
    );

    expect(screen.getAllByText("72 м²").length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: "Смета" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Акт скрытых работ" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "White Box" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Новостройка в бетоне" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Вторичка с демонтажем" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Обследование" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "У каждого этапа есть результат" })).toHaveClass(
      "text-white",
    );
    expect(container.textContent).not.toMatch(/\b0[1-5]\b/);
  });

  // Баг: на мобиле плашка фактов — 2 колонки, но у правого столбца не было левого
  // отступа, и «Срок сценария / 11 недель» прижимались вплотную к разделителю.
  // Правый столбец — чётные элементы (:nth-child(even)); им нужен pl, симметричный pr.
  it("gives the right-hand fact column a left inset in the two-column layout", () => {
    const { container } = render(<CaseStudy />);
    const facts = container.querySelector("dl");
    expect(facts).not.toBeNull();
    for (const cell of Array.from(facts!.children)) {
      expect(cell.className).toContain("even:pl-5");
    }
  });
});
