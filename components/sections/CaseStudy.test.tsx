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
});
