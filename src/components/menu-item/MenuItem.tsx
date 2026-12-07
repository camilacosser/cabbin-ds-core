import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cx } from "../../utils/cx";

export interface MenuItemProps {
  /**
   * A `lucide-react` icon, sized and colored by this component (24px,
   * `currentColor`) — pass the bare icon element, no size/color props of
   * your own (matches this DS's icon rule; see `AGENTS.md`). Decorative:
   * marked `aria-hidden`, so `children` must describe the action/
   * destination on its own.
   */
  icon: React.ReactNode;
  children: React.ReactNode;
  /**
   * Renders as this element instead of a plain `<button type="button">`
   * — e.g. `render={<Link href="/settings" />}` for a navigation item.
   * Same simple `React.cloneElement` pattern as `HotCard`/`RequestCard`/
   * `FooterLink`'s own `render` (see any of their READMEs for why this
   * isn't Base UI's `render` mechanism). The default root is a `<button>`,
   * not an `<a>` (unlike `FooterLink`) — this component is as often an
   * action trigger (the Profile page's own "Log out" row) as a link, and
   * a button is the safe default when there's no `href` to speak of.
   */
  render?: React.ReactElement;
  onClick?: React.MouseEventHandler;
  /**
   * Only meaningful on the default `<button>` root (no `render`) — a
   * rendered link element (e.g. Next's `<Link>`) has no real "disabled"
   * state to forward this to.
   */
  disabled?: boolean;
  className?: string;
}

// Purely presentational — same reasoning as FooterLink (no state of its
// own; a click handler alone doesn't need "use client" any more than
// Button's own onClick prop does — the CALLER decides whether it needs
// one, this component just forwards it). Built 2026-09-19 for the
// Profile page's "More options" list (Figma node 300:9269): "Account
// settings" / "Get help" / "Invite a friend" / "Log out", each an
// icon + label row. No Figma reference for a REUSABLE version of this
// row — only this one screen uses it so far — but the row itself
// (icon, gap, label typography) is read directly off Figma's real
// values, not M3 fallback.
function MenuItem({ icon, children, render, onClick, disabled, className }: MenuItemProps) {
  const rootClassName = cx(
    "relative flex w-full cursor-pointer items-center justify-between gap-regular outline-none",
    "focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-disabled disabled:pointer-events-none",
    "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none",
    className,
  );

  const content = (
    <>
      <span className="flex items-center gap-regular">
        <span className="flex size-relaxed shrink-0 items-center justify-center text-text-base" aria-hidden="true">
          {icon}
        </span>
        <span className="font-content text-body font-regular text-text-base">{children}</span>
      </span>
      {/* Right chevron, size-relaxed (24px), subdued — a plain
          navigational affordance every row on this list needs (each one
          leads somewhere: a page, or an immediate action), so it's
          built into the component rather than an opt-in prop; revisit
          if a future MenuItem usage genuinely doesn't want one. Pinned
          to the row's own right edge via the root's `justify-between` +
          `w-full`, which lines it up with the profile card's right
          border since both share the same unpadded-beyond-the-page
          width. */}
      <ChevronRight className="size-relaxed shrink-0 text-text-subdued" aria-hidden="true" />
    </>
  );

  if (render) {
    return React.cloneElement(
      render,
      {
        className: cx(rootClassName, (render.props as { className?: string }).className),
        onClick,
      },
      content,
    );
  }

  return (
    <button type="button" className={rootClassName} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}

export { MenuItem };
