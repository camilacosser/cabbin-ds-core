import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Chip } from "./Chip";

describe("Chip", () => {
  it("renders its label text", () => {
    render(<Chip>Fragile</Chip>);
    expect(screen.getByText("Fragile")).toBeInTheDocument();
  });

  it("renders as a span, not an interactive element", () => {
    render(<Chip>Fragile</Chip>);
    expect(screen.getByText("Fragile").tagName).toBe("SPAN");
  });

  it("appends className instead of replacing the component's own classes", () => {
    render(<Chip className="ml-small">Fragile</Chip>);
    const el = screen.getByText("Fragile");
    expect(el).toHaveClass("ml-small");
    expect(el).toHaveClass("bg-surface-background-overlay");
  });

  it("forwards arbitrary span props", () => {
    render(<Chip data-testid="chip">Fragile</Chip>);
    expect(screen.getByTestId("chip")).toBeInTheDocument();
  });
});
