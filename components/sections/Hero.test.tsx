import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("presents the approved project-first offer", () => {
    render(<Hero />);

    expect(
      screen.getByRole("heading", { name: "Из бетона — в готовый интерьер", level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText("Демо-кейс · UX/UI + разработка + AI")).toBeInTheDocument();
    expect(screen.getByText("72 м²")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Получить предварительный диапазон" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Посмотреть кейс 72 м²" })).toHaveAttribute(
      "href",
      "#case",
    );
    expect(
      screen.getByAltText("Одна и та же комната до и после ремонта"),
    ).toBeInTheDocument();
  });
});
