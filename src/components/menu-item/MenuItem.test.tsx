import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MenuItem } from "./MenuItem";

const icon = <span data-testid="icon" />;

describe("MenuItem", () => {
  it("renders as a native <button type=button> by default", () => {
    render(<MenuItem icon={icon}>Log out</MenuItem>);
    const item = screen.getByRole("button", { name: "Log out" });
    expect(item.tagName).toBe("BUTTON");
    expect(item).toHaveAttribute("type", "button");
  });

  it("renders as the given element when `render` is passed, e.g. Next's Link", () => {
    render(
      <MenuItem icon={icon} render={<a href="/settings" />}>
        Account settings
      </MenuItem>,
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/settings");
    expect(link).toHaveTextContent("Account settings");
  });

  it("the icon is decorative — aria-hidden, not part of the accessible name", () => {
    render(<MenuItem icon={icon}>Get help</MenuItem>);
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("button", { name: "Get help" })).toBeInTheDocument();
  });

  it("fires onClick when rendered as a button", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <MenuItem icon={icon} onClick={onClick}>
        Log out
      </MenuItem>,
    );
    await user.click(screen.getByRole("button", { name: "Log out" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("fires onClick when rendered as a link too", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <MenuItem icon={icon} render={<a href="/invite" />} onClick={onClick}>
        Invite a friend
      </MenuItem>,
    );
    await user.click(screen.getByRole("link", { name: "Invite a friend" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled blocks click and dims the row", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <MenuItem icon={icon} onClick={onClick} disabled>
        Log out
      </MenuItem>,
    );
    const item = screen.getByRole("button", { name: "Log out" });
    expect(item).toBeDisabled();
    await user.click(item);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("Tab reaches it and Enter activates it", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <MenuItem icon={icon} onClick={onClick}>
        Log out
      </MenuItem>,
    );
    await user.tab();
    expect(screen.getByRole("button", { name: "Log out" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("has a visible focus-visible ring — never a bare outline-none", () => {
    render(<MenuItem icon={icon}>Log out</MenuItem>);
    const item = screen.getByRole("button", { name: "Log out" });
    expect(item).toHaveClass("outline-none", "focus-visible:ring-2", "focus-visible:ring-interactive-primary");
  });

  it("appends className instead of replacing the component's own classes", () => {
    render(
      <MenuItem icon={icon} className="mt-small">
        Log out
      </MenuItem>,
    );
    expect(screen.getByRole("button", { name: "Log out" })).toHaveClass("mt-small", "gap-regular");
  });

  it("shows a cursor-pointer hand on hover, same as a rendered link", () => {
    const { rerender } = render(<MenuItem icon={icon}>Log out</MenuItem>);
    expect(screen.getByRole("button", { name: "Log out" })).toHaveClass("cursor-pointer");

    rerender(
      <MenuItem icon={icon} render={<a href="/settings" />}>
        Account settings
      </MenuItem>,
    );
    expect(screen.getByRole("link")).toHaveClass("cursor-pointer");
  });

  it("renders a decorative, subdued right chevron on every row", () => {
    const { container } = render(<MenuItem icon={icon}>Log out</MenuItem>);
    const chevron = container.querySelector("svg.lucide-chevron-right");
    expect(chevron).not.toBeNull();
    expect(chevron).toHaveAttribute("aria-hidden", "true");
    expect(chevron).toHaveClass("size-relaxed", "text-text-subdued");
  });
});
