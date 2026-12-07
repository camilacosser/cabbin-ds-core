"use client";

import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { cx } from "../../utils/cx";

type BaseButtonProps = React.ComponentPropsWithoutRef<typeof BaseButton>;

export interface IconNavButtonProps extends Omit<BaseButtonProps, "className"> {
  /**
   * The icon to render — a `lucide-react` element. Sized to 16px
   * (`size-medium`) and marked decorative (`aria-hidden`) here,
   * regardless of any className the element itself carries — this
   * button's own `label` carries the meaning, matching `Button`'s
   * `trailingIcon` / `IconButton`'s `icon` convention.
   */
  icon: React.ReactNode;
  /**
   * Accessible name. Required — an icon alone is never sufficient (see
   * `AGENTS.md`'s icon rule). Name the actual destination/action ("View
   * all hot posts"), not a generic placeholder — two of these on one
   * page with an identical label ("View all") would be indistinguishable
   * to anyone navigating by a screen reader's buttons list.
   */
  label: string;
  /**
   * Extra classes appended to the root element (never replace the
   * component's own classes). Layout only.
   */
  className?: string;
}

// Round, 32px, icon-only — a content-level "see more" / "go to" affordance
// (e.g. a "View all" link next to a section title). Deliberately a SEPARATE component from `IconButton`
// (round, 40px, no navigation) rather than a size/behavior variant of it:
// this one navigates — built on Base UI's own `Button` primitive (same
// one `Button.tsx` itself wraps) specifically for its `render`
// polymorphism, so a caller can render it as a real `<Link>`
// (`render={<Link href="/hot" />} nativeButton={false}`) — `IconButton`'s
// two current uses (a menu trigger, a dialog close) never navigate, so
// it's a plain native `<button>` with no such need. Retrofitting `render`
// support onto IconButton to accommodate a use it doesn't have would add
// real complexity to a component that deliberately stays minimal (see its
// own README, "no speculative props"). These two are visually similar
// today by coincidence, not because they're the same thing — they serve
// different roles (persistent app-chrome trigger vs. a content-level
// "see more") and are expected to diverge further as the product grows.
const baseClasses = cx(
  "relative isolate inline-flex size-x-large shrink-0 cursor-pointer items-center justify-center",
  // Icon color: color/interactive/primary — a Lucide icon defaults to
  // stroke="currentColor", so this root text-* class is what actually
  // colors it (no color prop on the icon itself, per AGENTS.md's icon
  // rule). Also, as a direct consequence of `before:bg-current` below,
  // this is the SAME color the hover/press state-layer scrim tints —
  // intentional (IconButton's own README already established this
  // shared-currentColor pattern for a flat-background icon button), not
  // a separate thing to keep in sync by hand.
  "rounded-full bg-surface-background-overlay text-interactive-primary",
  "outline-none transition-[transform,opacity] duration-fast ease-standard",
  // "slight increase in size on hover" — the one interaction trait that
  // doesn't exist on IconButton/Button. scale-105 (not a token — a
  // transform utility, same "layout mechanism, not a design value"
  // category as Button's chevron rotation or Marquee's translate).
  "hover:scale-105",
  "focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2",
  // Everything else is IconButton's own state layer, copied 1:1 (same
  // tokens, same timing, same reasoning: the root's background is a
  // single flat DS color, so a scrim tucked behind the icon works here
  // too — see IconButton's README for the contrasting UserAvatar case).
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-current before:opacity-0 before:transition-opacity before:duration-fast before:ease-standard",
  "hover:before:opacity-state-hover active:before:opacity-state-pressed",
  "disabled:cursor-not-allowed disabled:opacity-disabled disabled:pointer-events-none",
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none",
);

const IconNavButton = React.forwardRef<HTMLElement, IconNavButtonProps>(function IconNavButton(
  { icon, label, className, ...props },
  ref,
) {
  return (
    <BaseButton ref={ref} aria-label={label} className={cx(baseClasses, className)} {...props}>
      {/* Sized on the icon element itself (AGENTS.md's icon rule), not a
          wrapping span — a Lucide icon defaults to its OWN 24px size
          regardless of a wrapper's dimensions, so a 16px span around an
          unsized 24px icon doesn't shrink it, just clips/off-centers it.
          `size-medium` here overrides whatever the caller's own icon
          element carries (or didn't set at all), so this always renders
          correctly regardless of what's passed in — the root's own
          items-center/justify-center then centers the (correctly-sized)
          icon directly, no extra wrapper needed. */}
      {React.isValidElement<{ className?: string }>(icon)
        ? React.cloneElement(icon, {
            className: cx("size-medium shrink-0", icon.props.className),
            "aria-hidden": "true",
          } as { className: string; "aria-hidden": string })
        : icon}
    </BaseButton>
  );
});

IconNavButton.displayName = "IconNavButton";

export { IconNavButton };
