import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toggle } from "./Toggle";

describe("Toggle", () => {
  it("is a labelled switch, named by its visible label", () => {
    render(<Toggle label="Email" />);
    expect(screen.getByRole("switch", { name: "Email" })).toBeInTheDocument();
  });

  it("is named by explicit aria-labelledby, not just the wrapping label (a span[role=switch] isn't labelable)", () => {
    render(<Toggle label="Email" />);
    const sw = screen.getByRole("switch");
    const labelledBy = sw.getAttribute("aria-labelledby");
    expect(labelledBy).toBeTruthy();
    expect(document.getElementById(labelledBy!)).toHaveTextContent("Email");
  });

  it("is off by default and on with defaultChecked", () => {
    const { unmount } = render(<Toggle label="Email" />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    unmount();
    render(<Toggle label="Email" defaultChecked />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("toggles on click and reports the new value", async () => {
    const onCheckedChange = vi.fn();
    render(<Toggle label="Email" onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    await userEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it("toggles with the keyboard (Tab to focus, Space to flip)", async () => {
    render(<Toggle label="Email" />);
    await userEvent.tab();
    expect(screen.getByRole("switch")).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("clicking the label text also toggles", async () => {
    render(<Toggle label="Email" />);
    await userEvent.click(screen.getByText("Email"));
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("locked on: stays on, can't be switched off, still focusable, read-only", async () => {
    const onCheckedChange = vi.fn();
    render(<Toggle label="Email" defaultChecked locked onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole("switch");
    await userEvent.click(sw);
    await userEvent.keyboard(" ");
    expect(sw).toHaveAttribute("aria-checked", "true");
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(sw).toHaveAttribute("aria-readonly", "true");
    sw.focus();
    expect(sw).toHaveFocus();
  });

  it("locked off: stays off, can't be switched on", async () => {
    const onCheckedChange = vi.fn();
    render(<Toggle label="WhatsApp" locked onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("locked is dimmed with the disabled-opacity token", () => {
    render(<Toggle label="Email" locked />);
    expect(screen.getByRole("switch")).toHaveClass("data-[readonly]:opacity-disabled", "data-[readonly]:cursor-not-allowed");
  });

  it("shows a check icon in the thumb, revealed only when on", () => {
    render(<Toggle label="Email" defaultChecked />);
    const icon = screen.getByRole("switch").querySelector("svg");
    expect(icon).not.toBeNull();
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).toHaveClass("opacity-0", "group-data-[checked]:opacity-100");
  });

  it("has M3 hover and pressed state layers behind the thumb", () => {
    render(<Toggle label="Email" />);
    const thumb = screen.getByRole("switch").firstElementChild;
    expect(thumb?.className).toContain("group-hover:before:opacity-state-hover");
    expect(thumb?.className).toContain("group-active:before:opacity-state-pressed");
  });

  it("appends className to the row", () => {
    const { container } = render(<Toggle label="Email" className="mt-small" />);
    expect(container.firstElementChild).toHaveClass("mt-small", "justify-between");
  });
});
