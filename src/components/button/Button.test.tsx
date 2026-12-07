import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("renders a native <button> with type=button by default", () => {
    render(<Button>Go</Button>);
    const button = screen.getByRole("button", { name: "Go" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("type", "button");
  });

  it("shows a cursor-pointer hand on hover, and cursor-not-allowed when disabled", () => {
    render(<Button>Go</Button>);
    expect(screen.getByRole("button", { name: "Go" })).toHaveClass("cursor-pointer");

    render(<Button disabled>Blocked</Button>);
    expect(screen.getByRole("button", { name: "Blocked" })).toHaveClass("disabled:cursor-not-allowed");
  });

  it.each([
    ["primary", "bg-button-primary-background"],
    ["secondary", "bg-button-secondary-background"],
    ["secondaryNeutral", "bg-button-secondary-neutral-background"],
    ["tertiary", "bg-button-tertiary-background"],
  ] as const)("applies the %s variant classes", (variant, expectedClass) => {
    render(<Button variant={variant}>Label</Button>);
    expect(screen.getByRole("button", { name: "Label" })).toHaveClass(expectedClass);
  });

  it("underlines the label only for the tertiary variant", () => {
    const { rerender } = render(<Button variant="primary">Label</Button>);
    expect(screen.getByRole("button")).not.toHaveClass("underline");
    rerender(<Button variant="tertiary">Label</Button>);
    expect(screen.getByRole("button")).toHaveClass("underline");
  });

  it.each([
    ["md", "h-xxx-large"],
    ["sm", "h-xx-large"],
  ] as const)("applies the %s size classes", (size, expectedClass) => {
    render(<Button size={size}>Label</Button>);
    expect(screen.getByRole("button", { name: "Label" })).toHaveClass(expectedClass);
  });

  it("carries the Material 3 state-layer hooks for hover and press", () => {
    render(<Button>Label</Button>);
    const button = screen.getByRole("button", { name: "Label" });
    // The scrim itself is a ::before; assert the utilities that drive it.
    expect(button).toHaveClass("before:bg-current");
    expect(button).toHaveClass("hover:before:opacity-state-hover");
    expect(button).toHaveClass("active:before:opacity-state-pressed");
  });

  it("renders the label in the content (Inter) font, not display", () => {
    render(<Button>Label</Button>);
    expect(screen.getByRole("button", { name: "Label" })).toHaveClass("font-content");
  });

  it("caps width so a w-full button never overgrows, without forcing its own alignment", () => {
    render(
      <Button className="w-full" size="md">
        Join with invite code
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Join with invite code" });
    expect(button).toHaveClass("max-w-colossal");
    expect(button).toHaveClass("w-full");
    // No self-* class: alignment once the cap binds is the caller's call
    // (flex's own default leaves it flush with the start edge), not
    // something baked into the component.
    expect(button.className).not.toMatch(/\bself-\w+/);
  });

  it("appends className instead of replacing the component's own classes", () => {
    render(<Button className="mt-medium">Label</Button>);
    const button = screen.getByRole("button", { name: "Label" });
    expect(button).toHaveClass("mt-medium");
    expect(button).toHaveClass("bg-button-primary-background");
  });

  it("renders a decorative trailing icon", () => {
    render(
      <Button trailingIcon={<span data-testid="icon" />}>Continue</Button>,
    );
    const icon = screen.getByTestId("icon");
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });

  it("renders a decorative leading icon, before the label", () => {
    render(
      <Button leadingIcon={<span data-testid="icon" />}>Edit</Button>,
    );
    const icon = screen.getByTestId("icon");
    expect(icon).toHaveAttribute("aria-hidden", "true");
    const button = screen.getByRole("button", { name: "Edit" });
    // Icon is the first child (sized directly, no wrapper span), the
    // label text node comes after.
    expect(button.firstElementChild).toBe(icon);
  });

  it("hides the leading icon while loading, same as the trailing icon", () => {
    render(
      <Button loading leadingIcon={<span data-testid="icon" />}>
        Submit
      </Button>,
    );
    expect(screen.queryByTestId("icon")).toBeNull();
  });

  it.each([
    ["md", "size-relaxed"],
    ["sm", "size-medium"],
  ] as const)("sizes leading/trailing icons to match the %s button size", (size, expectedClass) => {
    render(
      <Button size={size} leadingIcon={<span data-testid="leading" />} trailingIcon={<span data-testid="trailing" />}>
        Label
      </Button>,
    );
    // Sized directly on the icon element itself, not a wrapping span —
    // see Button.tsx's own `renderIcon` comment for why (a wrapper's
    // size class doesn't shrink a Lucide icon's own default dimensions).
    expect(screen.getByTestId("leading")).toHaveClass(expectedClass);
    expect(screen.getByTestId("trailing")).toHaveClass(expectedClass);
  });

  it("fires onClick on click and on keyboard activation", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    const button = screen.getByRole("button", { name: "Go" });

    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);

    button.focus();
    expect(button).toHaveFocus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("does not fire onClick when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Go
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("while loading: shows a spinner, keeps the label, sets aria-busy, blocks onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Submit
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Submit" });
    // Label still in the accessibility tree (name resolves to "Submit").
    expect(button).toHaveAttribute("aria-busy", "true");
    // Spinner present and decorative.
    const spinner = button.querySelector("svg");
    expect(spinner).not.toBeNull();
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(spinner).toHaveClass("motion-safe:animate-spin");
    // Not activatable while loading.
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("hides the trailing icon while loading", () => {
    render(
      <Button loading trailingIcon={<span data-testid="icon" />}>
        Submit
      </Button>,
    );
    expect(screen.queryByTestId("icon")).toBeNull();
  });

  it("is not loading by default (no spinner, not aria-busy)", () => {
    render(<Button>Go</Button>);
    const button = screen.getByRole("button", { name: "Go" });
    expect(button).not.toHaveAttribute("aria-busy");
    expect(button.querySelector("svg")).toBeNull();
  });

  it("can render as a link while keeping button semantics and click behavior", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button render={<a href="#signup" />} nativeButton={false} onClick={onClick}>
        Sign up
      </Button>,
    );
    const link = screen.getByRole("button", { name: "Sign up" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "#signup");
    await user.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
