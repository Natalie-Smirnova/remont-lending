import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PortfolioHandoff } from "./PortfolioHandoff";

describe("PortfolioHandoff", () => {
  it("identifies the author and exposes real contact links", () => {
    render(<PortfolioHandoff />);

    expect(
      screen.getByRole("heading", { name: "Демонстрационный сайт ремонта с AI-сметчиком" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Наталья Смирнова")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Telegram · @smirnova_natallia" })).toHaveAttribute(
      "href",
      "https://t.me/smirnova_natallia",
    );
    expect(screen.getByRole("link", { name: "nvsmirnova.work@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:nvsmirnova.work@gmail.com",
    );
    expect(screen.getByRole("link", { name: "Открыть портфолио" })).toHaveAttribute(
      "href",
      "https://www.nsmirnova.dev/",
    );
  });
});
