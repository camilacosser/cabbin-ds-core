import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Select } from "./Select";

// Opening the popup, keyboard navigation, and selection are Base UI's
// behaviour (tested upstream) and don't run reliably under jsdom + user-event
// anyway — they're covered by cabbin-app's Playwright e2e in a real browser.
// These tests cover what this DS wrapper actually owns: the trigger's
// accessible name, the styling hooks per state, and the label/description/
// error rendering logic.

const AIRLINES = [
  { label: "Emirates", value: "EK" },
  { label: "Other", value: "OTHER" },
];

describe("Select", () => {
  it("renders a labelled combobox trigger (button) showing the placeholder", () => {
    render(<Select label="Airline" name="airline" items={AIRLINES} placeholder="Choose one" />);
    const trigger = screen.getByRole("combobox", { name: /Airline/ });
    expect(trigger.tagName).toBe("BUTTON");
    expect(trigger).toHaveTextContent("Choose one");
    expect(trigger).toHaveAttribute("data-placeholder");
  });

  it("shows the defaultValue's label in the trigger (not the raw value)", () => {
    render(<Select label="Airline" name="airline" items={AIRLINES} defaultValue="EK" />);
    const trigger = screen.getByRole("combobox", { name: /Airline/ });
    expect(trigger).toHaveTextContent("Emirates");
    expect(trigger).not.toHaveTextContent("EK");
    expect(trigger).not.toHaveAttribute("data-placeholder");
  });

  it("shows the error, hides the description, and flags the trigger invalid", () => {
    render(
      <Select
        label="Airline"
        name="airline"
        items={AIRLINES}
        description="Pick the airline on your ID"
        error="Select an airline"
      />,
    );
    const trigger = screen.getByRole("combobox", { name: /Airline/ });
    expect(trigger).toHaveAttribute("data-invalid");
    expect(trigger).toHaveClass("data-[invalid]:border-field-border-error");
    expect(screen.getByText("Select an airline")).toBeInTheDocument();
    expect(screen.queryByText("Pick the airline on your ID")).not.toBeInTheDocument();
  });

  it("renders the description when there's no error", () => {
    render(
      <Select
        label="Airline"
        name="airline"
        items={AIRLINES}
        description="Pick the airline on your ID"
      />,
    );
    expect(screen.getByText("Pick the airline on your ID")).toBeInTheDocument();
  });

  it("disables the trigger", () => {
    render(<Select label="Airline" name="airline" items={AIRLINES} disabled />);
    expect(screen.getByRole("combobox", { name: /Airline/ })).toBeDisabled();
  });

  it("shows a cursor-pointer hand on hover — a native <button> has no pointer cursor by default", () => {
    render(<Select label="Airline" name="airline" items={AIRLINES} />);
    expect(screen.getByRole("combobox", { name: /Airline/ })).toHaveClass("cursor-pointer");
  });

  it("marks required with no visible marker and a required hidden input", () => {
    const { container } = render(
      <Select label="Airline" name="airline" items={AIRLINES} required />,
    );
    expect(screen.queryByText(/optional/i)).not.toBeInTheDocument();
    expect(screen.queryByText("*", { exact: false })).not.toBeInTheDocument();
    expect(container.querySelector('input[name="airline"]')).toBeRequired();
  });

  it("labels an un-required field '(Optional)'", () => {
    render(<Select label="Preferred hub" name="hub" items={AIRLINES} />);
    expect(screen.getByText(/\(optional\)/i)).toBeInTheDocument();
  });

  it("appends className to the wrapper only", () => {
    const { container } = render(
      <Select label="Airline" name="airline" items={AIRLINES} className="mt-medium" />,
    );
    expect(container.firstElementChild).toHaveClass("mt-medium", "flex", "flex-col");
  });

  it("renders a hidden input under the field name for form submission", () => {
    const { container } = render(
      <Select label="Airline" name="airline" items={AIRLINES} defaultValue="OTHER" />,
    );
    const hidden = container.querySelector('input[name="airline"]');
    expect(hidden).not.toBeNull();
    expect(hidden).toHaveValue("OTHER");
  });
});
