import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders the initials as visible text", () => {
    render(<Avatar initials="CH" color="cyan" />);
    expect(screen.getByText("CH")).toBeInTheDocument();
  });

  it.each([
    ["cyan", "bg-user-cyan-backgroud", "text-user-cyan-accent"],
    ["magenta", "bg-user-magenta-background", "text-user-magenta-accent"],
  ] as const)("applies the %s color classes", (color, bgClass, textClass) => {
    render(<Avatar initials="AM" color={color} />);
    const el = screen.getByText("AM");
    expect(el).toHaveClass(bgClass);
    expect(el).toHaveClass(textClass);
  });

  it("is a fixed-size circle, bordered by default (x-large, 32px)", () => {
    render(<Avatar initials="CC" color="cyan" />);
    const el = screen.getByText("CC");
    expect(el).toHaveClass("size-x-large");
    expect(el).toHaveClass("rounded-full");
    expect(el).toHaveClass("border-2", "border-surface-background");
  });

  it("size=\"xx-large\" renders at 40px instead of the 32px default", () => {
    render(<Avatar initials="CC" color="cyan" size="xx-large" />);
    const el = screen.getByText("CC");
    expect(el).toHaveClass("size-xx-large");
    expect(el).not.toHaveClass("size-x-large");
  });

  it('size="giant" renders at 160px (the Profile page\'s photo size)', () => {
    render(<Avatar initials="CC" color="cyan" size="giant" />);
    const el = screen.getByText("CC");
    expect(el).toHaveClass("size-giant");
    // rounded-full, not a fixed radius token, is what keeps this a true
    // circle at 160px — see the component's own comment on why the
    // original rounded-x-large would render a rounded square here.
    expect(el).toHaveClass("rounded-full");
  });

  it("bordered={false} omits the surface-background ring", () => {
    render(<Avatar initials="CC" color="cyan" bordered={false} />);
    const el = screen.getByText("CC");
    expect(el).not.toHaveClass("border-2");
    expect(el).not.toHaveClass("border-surface-background");
  });

  it("appends className instead of replacing the component's own classes", () => {
    render(<Avatar initials="CH" color="cyan" className="-mr-x-small" />);
    const el = screen.getByText("CH");
    expect(el).toHaveClass("-mr-x-small");
    expect(el).toHaveClass("bg-user-cyan-backgroud");
  });

  it("forwards arbitrary div props (e.g. aria-hidden for decorative usage)", () => {
    render(<Avatar initials="CH" color="cyan" aria-hidden="true" data-testid="avatar" />);
    expect(screen.getByTestId("avatar")).toHaveAttribute("aria-hidden", "true");
  });

  describe("photo variant", () => {
    // jsdom never actually loads an <img> (no real network fetch), so
    // Base UI's Avatar.Image never mounts in these tests — only the
    // Fallback does, immediately. That's realistic behavior (show the
    // fallback until the image is confirmed loaded), just not something
    // these tests can observe the <img> element itself for — assert
    // against the root (via data-testid) and the visible fallback instead.
    it("renders without error and shows the initials fallback while unresolved", () => {
      render(
        <Avatar
          initials="CH"
          color="cyan"
          photoSrc="/photo.jpg"
          photoAlt="Cameron Ha"
          data-testid="avatar"
        />,
      );
      expect(screen.getByText("CH")).toBeInTheDocument();
    });

    it("still carries the color classes on the root, as the fallback background", () => {
      render(
        <Avatar
          initials="CH"
          color="magenta"
          photoSrc="/photo.jpg"
          photoAlt="Cameron Ha"
          data-testid="avatar"
        />,
      );
      const root = screen.getByTestId("avatar");
      expect(root).toHaveClass("bg-user-magenta-background");
      expect(root).toHaveClass("text-user-magenta-accent");
    });

    it("appends className on the photo variant's root too", () => {
      render(
        <Avatar
          initials="CH"
          color="cyan"
          photoSrc="/photo.jpg"
          photoAlt="Cameron Ha"
          className="-mr-x-small"
          data-testid="avatar"
        />,
      );
      expect(screen.getByTestId("avatar")).toHaveClass("-mr-x-small");
    });

    it("is still a fixed-size circle in the photo variant", () => {
      render(
        <Avatar
          initials="CH"
          color="cyan"
          photoSrc="/photo.jpg"
          photoAlt="Cameron Ha"
          data-testid="avatar"
        />,
      );
      const root = screen.getByTestId("avatar");
      expect(root).toHaveClass("size-x-large");
      expect(root).toHaveClass("rounded-full");
    });
  });
});
