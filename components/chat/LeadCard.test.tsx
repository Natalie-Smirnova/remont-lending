import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LeadCard } from "./LeadCard";
import { sampleLead } from "@/lib/content";

describe("LeadCard", () => {
  it("explains what the contractor receives and shows client readiness in words", () => {
    render(<LeadCard lead={sampleLead} heading="Пример заявки" />);

    expect(screen.getByText("Пример заявки")).toBeInTheDocument();
    expect(screen.getByText(/Вот такая заявка приходит подрядчику/)).toBeInTheDocument();
    expect(screen.getByText("58 м²")).toBeInTheDocument();
    expect(screen.getByText("готов записаться на замер")).toBeInTheDocument();
    expect(screen.getByText(/не уходят в реальную CRM/)).toBeInTheDocument();
  });
});
