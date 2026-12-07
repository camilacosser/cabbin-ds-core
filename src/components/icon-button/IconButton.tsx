"use client";

import * as React from "react";
import { cx } from "../../utils/cx";

export interface IconButtonProps extends Omit<React.ComponentPropsWithoutRef<"button">, "className"> {
  /**
   * The icon to render — a `lucide-react` element. Sized to 24px
   * (`size-relaxed`) and marked decorative (`aria-hidden`) here,
   * regardless of any className the element itself carries — this
   * button's own `label` carries the meaning, matching `Button`'s
   * `trailingIcon` convention.
   */
  icon: React.ReactNode;
  /**
   * Accessible name. Required — an icon alone is never sufficient for a
   * standalone icon-only control (see `AGENTS.md`'s icon rule).
   */
  label: string;
  /**
   * Extra classes appended to the root element (never replace the
   * component's own classes). Layout only.
   */
  className?: string;
}

// Round, 40px (changed from 32px 2026-09-14, matching UserAvatar's own
// size). Icon-only. Built for NavHeader's hamburger-menu trigger and
// Dialog's close control (see both README's "Known deviations") — kept
// generic (an `icon` prop, not a fixed glyph) since a standalone icon
// action recurs: a notification bell, later, is the same shape.
//
// Interaction treatment is copied from Button's own state layer 1:1 (same
// tokens, same timing): a `bg-current` scrim at 0 opacity, rising to
// `opacity-state-hover` on hover / `opacity-state-pressed` while pressed,
// tucked behind the icon via `isolate` + `-z-10`. This works here for the
// same reason it works on Button: the root's own background
// (`surface/background-overlay`) is a single flat color the scrim tints —
// see `UserAvatar` for why that same trick had to be adapted differently
// there (its "background" is a per-person photo/color, not one flat DS
// color, so the scrim has to sit on TOP of the avatar instead).
const baseClasses = cx(
  "relative isolate inline-flex size-xx-large shrink-0 cursor-pointer items-center justify-center",
  "rounded-full bg-surface-background-overlay text-text-base",
  "outline-none transition-colors duration-fast ease-standard",
  "focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2",
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-current before:opacity-0 before:transition-opacity before:duration-fast before:ease-standard",
  "hover:before:opacity-state-hover active:before:opacity-state-pressed",
  "disabled:cursor-not-allowed disabled:opacity-disabled disabled:pointer-events-none",
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none",
);

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, className, type = "button", ...props },
  ref,
) {
  return (
    <button ref={ref} type={type} aria-label={label} className={cx(baseClasses, className)} {...props}>
      {/* Sized on the icon element itself (AGENTS.md's icon rule), not a
          wrapping span — a Lucide icon defaults to its OWN 24px size
          regardless of a wrapper's dimensions, so wrapping it in a
          differently-sized span doesn't actually resize it, only clips/
          off-centers it (found as a real, reported bug on IconNavButton,
          whose 16px icon target doesn't match Lucide's 24px default —
          this component's own 24px target happened to match by
          coincidence, masking the same latent issue here). */}
      {React.isValidElement<{ className?: string }>(icon)
        ? React.cloneElement(icon, {
            className: cx("size-relaxed shrink-0", icon.props.className),
            "aria-hidden": "true",
          } as { className: string; "aria-hidden": string })
        : icon}
    </button>
  );
});

IconButton.displayName = "IconButton";

export { IconButton };
