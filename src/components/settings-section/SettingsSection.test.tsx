import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SettingsSection } from "./SettingsSection";

describe("SettingsSection", () => {
  it("is a named region: an h2 heading labels the section", () => {
    render(
      <SettingsSection title="Privacy">
        <p>row</p>
      </SettingsSection>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Privacy" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Privacy" })).toContainElement(screen.getByText("row"));
  });

  it("two sections get distinct heading ids", () => {
    render(
      <>
        <SettingsSection title="A">a</SettingsSection>
        <SettingsSection title="B">b</SettingsSection>
      </>,
    );
    expect(screen.getByRole("region", { name: "A" })).not.toBe(screen.getByRole("region", { name: "B" }));
  });

  it("appends className", () => {
    render(
      <SettingsSection title="A" className="pt-small">
        a
      </SettingsSection>,
    );
    expect(screen.getByRole("region")).toHaveClass("pt-small", "flex-col");
  });
});
