import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CloseButton } from "./CloseButton";

describe("CloseButton", () => {
  it("renders a real button, accessible name defaults to Close", () => {
    render(<CloseButton />);
    const button = screen.getByRole("button", { name: "Close" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("type", "button");
  });

  it("accepts a more specific accessible name", () => {
    render(<CloseButton label="Close photo preview" />);
    expect(screen.getByRole("button", { name: "Close photo preview" })).toBeInTheDocument();
  });

  it("always renders the X icon, decorative", () => {
    render(<CloseButton />);
    const button = screen.getByRole("button", { name: "Close" });
    const icon = button.querySelector("svg");
    expect(icon).not.toBeNull();
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).toHaveClass("size-medium");
  });

  it("sizes and colors the root: size-x-large (matching IconNavButton), button/tertiary/background surface", () => {
    render(<CloseButton />);
    const button = screen.getByRole("button", { name: "Close" });
    expect(button).toHaveClass("size-x-large", "rounded-full", "bg-button-tertiary-background");
  });

  it("shows a cursor-pointer hand on hover", () => {
    render(<CloseButton />);
    expect(screen.getByRole("button", { name: "Close" })).toHaveClass("cursor-pointer");
  });

  it("fires onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<CloseButton onClick={onClick} />);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("Tab reaches it and Enter activates it", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<CloseButton onClick={onClick} />);
    await user.tab();
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled blocks interaction", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<CloseButton onClick={onClick} disabled />);
    const button = screen.getByRole("button", { name: "Close" });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("className appends, not replaces", () => {
    render(<CloseButton className="mt-medium" />);
    const button = screen.getByRole("button", { name: "Close" });
    expect(button).toHaveClass("mt-medium", "rounded-full");
  });

  it("forwards a ref to the button element", () => {
    const ref = { current: null as HTMLButtonElement | null };
    render(<CloseButton ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});
