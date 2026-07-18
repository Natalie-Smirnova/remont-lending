import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ESTIMATOR_OPEN_EVENT } from "@/lib/estimator";
import { EstimatorButton } from "./EstimatorButton";

describe("EstimatorButton", () => {
  it("dispatches the shared estimator event", async () => {
    const listener = vi.fn();
    window.addEventListener(ESTIMATOR_OPEN_EVENT, listener, { once: true });

    render(<EstimatorButton>Открыть</EstimatorButton>);
    await userEvent.click(screen.getByRole("button", { name: "Открыть" }));

    expect(listener).toHaveBeenCalledOnce();
  });
});
