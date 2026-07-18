import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ESTIMATOR_OPEN_EVENT } from "@/lib/estimator";
import { ChatWidget } from "./ChatWidget";

describe("ChatWidget", () => {
  beforeEach(() => {
    Object.defineProperty(HTMLElement.prototype, "scrollTo", {
      configurable: true,
      value: vi.fn(),
    });
  });

  it("opens from the shared event and closes with Escape", () => {
    render(<ChatWidget />);

    act(() => window.dispatchEvent(new Event(ESTIMATOR_OPEN_EVENT)));
    expect(screen.getByRole("heading", { name: "Сметчик" })).toBeInTheDocument();
    expect(screen.getByText("Предварительный диапазон, не смета")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Оценить новостройку в бетоне" })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("heading", { name: "Сметчик" })).not.toBeInTheDocument();
  });
});
