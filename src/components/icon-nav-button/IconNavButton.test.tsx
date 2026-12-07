import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ArrowRight } from "lucide-react";
import { IconNavButton } from "./IconNavButton";

describe("IconNavButton", () => {
  it("renders a real button with the given accessible name", () => {
    render(<IconNavButton icon={<ArrowRight />} label="View all hot posts" />);
    const button = screen.getByRole("button", { name: "View all hot posts" });
    expect(button.tagName).toBe("BUTTON");
  });

  it("the icon is decorative — aria-hidden, not part of the accessible name", () => {
    render(<IconNavButton icon={<ArrowRight data-testid="icon" />} label="View all" />);
    const button = screen.getByRole("button", { name: "View all" });
    expect(button.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("sizes the icon ELEMENT ITSELF to 16px (size-medium), not just a wrapper", () => {
    // Regression test: an earlier version sized a wrapping <span> instead
    // of the icon, which does nothing — a Lucide icon defaults to its own
    // 24px regardless of a wrapper's size, so it overflowed/off-centered
    // rather than actually shrinking. Confirm there's no such wrapper and
    // the icon SVG itself carries the class.
    render(<IconNavButton icon={<ArrowRight data-testid="icon" />} label="View all" />);
    const icon = screen.getByTestId("icon");
    expect(icon).toHaveClass("size-medium");
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon.parentElement).toBe(screen.getByRole("button", { name: "View all" }));
  });

  it("keeps a className the caller already put on the icon, alongside size-medium", () => {
    render(
      <IconNavButton icon={<ArrowRight data-testid="icon" className="text-brand-one" />} label="View all" />,
    );
    expect(screen.getByTestId("icon")).toHaveClass("size-medium", "text-brand-one");
  });

  it("fires onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconNavButton icon={<ArrowRight />} label="View all" onClick={onClick} />);
    await user.click(screen.getByRole("button", { name: "View all" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("Tab reaches it and Enter activates it", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconNavButton icon={<ArrowRight />} label="View all" onClick={onClick} />);
    await user.tab();
    expect(screen.getByRole("button", { name: "View all" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled blocks interaction", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<IconNavButton icon={<ArrowRight />} label="View all" onClick={onClick} disabled />);
    const button = screen.getByRole("button", { name: "View all" });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("can render as a link while keeping button semantics and click behavior", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconNavButton
        icon={<ArrowRight />}
        label="View all hot posts"
        render={<a href="#hot" />}
        nativeButton={false}
        onClick={onClick}
      />,
    );
    const link = screen.getByRole("button", { name: "View all hot posts" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "#hot");
    await user.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies the round/size/background classes and the hover-grow transform", () => {
    render(<IconNavButton icon={<ArrowRight />} label="View all" />);
    const button = screen.getByRole("button", { name: "View all" });
    expect(button).toHaveClass("rounded-full", "size-x-large", "bg-surface-background-overlay");
    expect(button).toHaveClass("hover:scale-105");
  });

  it("icon color is color/interactive/primary — the icon inherits it via currentColor", () => {
    // Set on the ROOT (text-interactive-primary), not the icon element
    // itself: a Lucide icon defaults to stroke="currentColor" (AGENTS.md's
    // icon rule — no color prop on the icon), so the root's text-* class
    // is what actually colors it.
    render(<IconNavButton icon={<ArrowRight />} label="View all" />);
    expect(screen.getByRole("button", { name: "View all" })).toHaveClass("text-interactive-primary");
  });

  it("className appends, not replaces", () => {
    render(<IconNavButton icon={<ArrowRight />} label="View all" className="mt-medium" />);
    const button = screen.getByRole("button", { name: "View all" });
    expect(button).toHaveClass("mt-medium", "rounded-full");
  });

  it("forwards a ref to the button element", () => {
    const ref = { current: null as HTMLElement | null };
    render(<IconNavButton ref={ref} icon={<ArrowRight />} label="View all" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("shows a cursor-pointer hand on hover, in both native-button and link-rendered form", () => {
    const { rerender } = render(<IconNavButton icon={<ArrowRight />} label="View all" />);
    expect(screen.getByRole("button", { name: "View all" })).toHaveClass("cursor-pointer");

    rerender(
      <IconNavButton icon={<ArrowRight />} label="View all" render={<a href="#hot" />} nativeButton={false} />,
    );
    expect(screen.getByRole("button", { name: "View all" })).toHaveClass("cursor-pointer");
  });
});
