import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SettingRow } from "./SettingRow";

describe("SettingRow", () => {
  it("field row: label above value, with a named Edit action", () => {
    render(<SettingRow title="Airline" value="Emirates" actionLabel="Edit" />);
    expect(screen.getByText("Airline")).toBeInTheDocument();
    expect(screen.getByText("Emirates")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit airline" })).toHaveTextContent("Edit");
  });

  it("field row bottom-aligns its action; title row centres it", () => {
    const { container, rerender } = render(<SettingRow title="Airline" value="Emirates" actionLabel="Edit" />);
    expect(container.firstElementChild).toHaveClass("items-end");
    rerender(<SettingRow title="Password" actionLabel="Update" />);
    expect(container.firstElementChild).toHaveClass("items-center");
  });

  it("title row: renders the description and a semibold title only when strong", () => {
    const { rerender } = render(<SettingRow title="Password" description="Last updated 2 days ago." />);
    expect(screen.getByText("Last updated 2 days ago.")).toBeInTheDocument();
    expect(screen.getByText("Password")).toHaveClass("font-regular");
    rerender(<SettingRow title="Password" strong />);
    expect(screen.getByText("Password")).toHaveClass("font-semibold");
  });

  it("with no action it renders no button", () => {
    render(<SettingRow title="Password" />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("fires onAction on click and on keyboard activation", async () => {
    const onAction = vi.fn();
    render(<SettingRow title="Email address" value="a***m@gmail.com" actionLabel="Edit" onAction={onAction} />);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.keyboard("{Enter}");
    expect(onAction).toHaveBeenCalledTimes(2);
  });

  it("disabled action is inert, dimmed, and not clickable", async () => {
    const onAction = vi.fn();
    render(<SettingRow title="Airline" value="Emirates" actionLabel="Edit" onAction={onAction} disabled />);
    const action = screen.getByRole("button", { name: "Edit airline" });
    expect(action).toBeDisabled();
    expect(action).toHaveClass("opacity-disabled");
    await userEvent.click(action);
    expect(onAction).not.toHaveBeenCalled();
  });

  it("action can render as a link", () => {
    render(<SettingRow title="Password" actionLabel="Update" render={<a href="/update" />} />);
    expect(screen.getByRole("link", { name: "Update password" })).toHaveAttribute("href", "/update");
  });

  it("chevron row: the whole row is one button with a decorative chevron", () => {
    render(<SettingRow title="Cookie preferences" description="Control cookies" chevron />);
    const row = screen.getByRole("button");
    expect(row).toHaveTextContent("Cookie preferences");
    expect(row).toHaveTextContent("Control cookies");
    expect(row.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("chevron row can render as a link, and disabled takes it out of the tab order", () => {
    render(<SettingRow title="Delete my account" chevron render={<a href="/delete" />} disabled />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("aria-disabled", "true");
    expect(link).toHaveAttribute("tabindex", "-1");
  });

  it("appends className", () => {
    const { container } = render(<SettingRow title="Password" className="mt-small" />);
    expect(container.firstElementChild).toHaveClass("mt-small", "flex");
  });
});
