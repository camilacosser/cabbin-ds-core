import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PageHeader } from "./PageHeader";

describe("PageHeader", () => {
  it("renders the title text", () => {
    render(<PageHeader title="Profile" />);
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  it("renders as an <h1>", () => {
    render(<PageHeader title="Profile" />);
    expect(screen.getByRole("heading", { level: 1, name: "Profile" })).toBeInTheDocument();
  });

  it("applies the page-title typography classes", () => {
    render(<PageHeader title="Profile" />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveClass("font-display", "text-heading-3", "font-semibold", "text-text-base");
  });

  it("appends className instead of replacing the component's own classes", () => {
    render(<PageHeader title="Profile" className="mb-small" />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveClass("mb-small");
    expect(heading).toHaveClass("text-heading-3");
  });

  it("forwards arbitrary heading props", () => {
    render(<PageHeader title="Profile" data-testid="page-header" />);
    expect(screen.getByTestId("page-header")).toBeInTheDocument();
  });
});
