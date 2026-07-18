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
    expect(screen.getByRole("link", { name: "Telegram · @nsmirnova_dev" })).toHaveAttribute(
      "href",
      "https://t.me/nsmirnova_dev",
    );
    expect(screen.getByRole("link", { name: "hello@nsmirnova.dev" })).toHaveAttribute(
      "href",
      "mailto:hello@nsmirnova.dev",
    );
    expect(screen.getByRole("link", { name: "Открыть портфолио" })).toHaveAttribute(
      "href",
      "https://www.nsmirnova.dev/",
    );
  });
});
