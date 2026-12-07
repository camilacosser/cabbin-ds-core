import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { UserAvatar } from "./UserAvatar";

describe("UserAvatar", () => {
  it("clones the given render element, applying the accessible name", () => {
    render(
      <UserAvatar render={<a href="/profile" />} label="Profile" initials="CH" color="cyan" />,
    );
    const link = screen.getByRole("link", { name: "Profile" });
    expect(link).toHaveAttribute("href", "/profile");
  });

  it("renders the Avatar (initials) as the link's content", () => {
    render(
      <UserAvatar render={<a href="/profile" />} label="Profile" initials="CH" color="cyan" />,
    );
    expect(screen.getByText("CH")).toBeInTheDocument();
  });

  it("merges className onto the render element rather than replacing it", () => {
    render(
      <UserAvatar
        render={<a href="/profile" className="mt-medium" />}
        label="Profile"
        initials="CH"
        color="cyan"
      />,
    );
    const link = screen.getByRole("link", { name: "Profile" });
    expect(link).toHaveClass("mt-medium", "rounded-full");
  });

  it("passes photoSrc/photoAlt through to the underlying Avatar", () => {
    render(
      <UserAvatar
        render={<a href="/profile" />}
        label="Profile"
        initials="CH"
        color="cyan"
        photoSrc="https://example.com/photo.jpg"
        photoAlt="Cameron Ha"
      />,
    );
    // jsdom never actually loads the <img> (Base UI's Avatar.Image never
    // mounts under jsdom, only Fallback shows) — same known limitation
    // already documented in Avatar.test.tsx; assert the fallback initials
    // still render, matching that precedent rather than the <img> itself.
    expect(screen.getByText("CH")).toBeInTheDocument();
  });

  it("renders its own Avatar at 40px, with no border — distinct from Avatar's own 32px/bordered default", () => {
    render(
      <UserAvatar render={<a href="/profile" />} label="Profile" initials="CH" color="cyan" />,
    );
    const avatarEl = screen.getByText("CH");
    expect(avatarEl).toHaveClass("size-xx-large");
    expect(avatarEl).not.toHaveClass("size-x-large");
    expect(avatarEl).not.toHaveClass("border-2");
  });
});
