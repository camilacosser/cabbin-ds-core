import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Menu as MenuIcon } from "lucide-react";
import { IconButton } from "./IconButton";

describe("IconButton", () => {
  it("renders a real button with the given accessible name", () => {
    render(<IconButton icon={<MenuIcon />} label="Menu" />);
    const button = screen.getByRole("button", { name: "Menu" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("type", "button");
  });

  it("the icon is decorative — aria-hidden, not part of the accessible name", () => {
    render(<IconButton icon={<MenuIcon data-testid="icon" />} label="Menu" />);
    const button = screen.getByRole("button", { name: "Menu" });
    expect(button.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("sizes the icon ELEMENT ITSELF to 24px (size-relaxed), not just a wrapper", () => {
    // Regression test — same bug class found and fixed on IconNavButton:
    // sizing a wrapping <span> instead of the icon does nothing, since a
    // Lucide icon defaults to its own 24px regardless of a wrapper's
    // size. This component's own target (24px) happened to match
    // Lucide's default, masking the bug here — confirm there's no
    // wrapper and the icon SVG itself carries the class regardless.
    render(<IconButton icon={<MenuIcon data-testid="icon" />} label="Menu" />);
    const icon = screen.getByTestId("icon");
    expect(icon).toHaveClass("size-relaxed");
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon.parentElement).toBe(screen.getByRole("button", { name: "Menu" }));
  });

  it("fires onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton icon={<MenuIcon />} label="Menu" onClick={onClick} />);
    await user.click(screen.getByRole("button", { name: "Menu" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("Tab reaches it and Enter activates it", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton icon={<MenuIcon />} label="Menu" onClick={onClick} />);
    await user.tab();
    expect(screen.getByRole("button", { name: "Menu" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled blocks interaction", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconButton icon={<MenuIcon />} label="Menu" onClick={onClick} disabled />);
    const button = screen.getByRole("button", { name: "Menu" });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("applies the round/size/background classes", () => {
    render(<IconButton icon={<MenuIcon />} label="Menu" />);
    const button = screen.getByRole("button", { name: "Menu" });
    expect(button).toHaveClass("rounded-full", "size-xx-large", "bg-surface-background-overlay");
  });

  it("className appends, not replaces", () => {
    render(<IconButton icon={<MenuIcon />} label="Menu" className="mt-medium" />);
    const button = screen.getByRole("button", { name: "Menu" });
    expect(button).toHaveClass("mt-medium", "rounded-full");
  });

  it("forwards a ref to the button element", () => {
    const ref = { current: null as HTMLButtonElement | null };
    render(<IconButton ref={ref} icon={<MenuIcon />} label="Menu" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("shows a cursor-pointer hand on hover — a native <button> has no pointer cursor by default", () => {
    render(<IconButton icon={<MenuIcon />} label="Menu" />);
    expect(screen.getByRole("button", { name: "Menu" })).toHaveClass("cursor-pointer");
  });
});
