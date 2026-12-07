import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionHeader } from "./SectionHeader";

describe("SectionHeader", () => {
  it("renders the eyebrow and title", () => {
    render(<SectionHeader eyebrow="What people are bringing" title="Insider finds" />);
    expect(screen.getByText("What people are bringing")).toBeInTheDocument();
    expect(screen.getByText("Insider finds")).toBeInTheDocument();
  });

  it("defaults to the onLight tone", () => {
    const { container } = render(<SectionHeader eyebrow="Eyebrow" title="Title" />);
    expect(container.firstElementChild).toHaveClass("text-brand-one");
  });

  it("applies the onDark tone", () => {
    const { container } = render(<SectionHeader eyebrow="Eyebrow" title="Title" tone="onDark" />);
    expect(container.firstElementChild).toHaveClass("text-text-white");
    expect(container.firstElementChild).not.toHaveClass("text-brand-one");
  });

  it("accepts a rich title with a differently-colored word", () => {
    render(
      <SectionHeader
        eyebrow="Eyebrow"
        title={
          <>
            Plain text <span className="text-brand-two">accent</span>
          </>
        }
      />,
    );
    expect(screen.getByText("accent")).toHaveClass("text-brand-two");
  });

  it("appends className instead of replacing the component's own classes", () => {
    const { container } = render(
      <SectionHeader eyebrow="Eyebrow" title="Title" className="mb-relaxed" />,
    );
    expect(container.firstElementChild).toHaveClass("mb-relaxed");
    expect(container.firstElementChild).toHaveClass("gap-x-small");
  });

  it("gaps the eyebrow and title by 4px and sets the title's line-height to 100%", () => {
    const { container } = render(<SectionHeader eyebrow="Eyebrow" title="Title" />);
    expect(container.firstElementChild).toHaveClass("gap-x-small");
    expect(screen.getByText("Title")).toHaveClass("leading-none");
  });
});
