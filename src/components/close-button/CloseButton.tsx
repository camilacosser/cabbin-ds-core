"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cx } from "../../utils/cx";

export interface CloseButtonProps extends Omit<React.ComponentPropsWithoutRef<"button">, "className"> {
  /**
   * Accessible name. Defaults to "Close" — override only when the
   * dismissed surface needs a more specific name (e.g. two nested
   * dismissible panels on the same screen).
   */
  label?: string;
  /**
   * Extra classes appended to the root element (never replace the
   * component's own classes) — layout only.
   */
  className?: string;
}

// Round, size-x-large (32px) — the same dimensions as IconNavButton,
// reused here for a different reason (dismissing a surface, not
// navigating). Built 2026-09-19 for BottomSheet's own close control,
// which previously borrowed IconButton (40px, bg-surface-background-
// overlay) as the nearest existing icon-only button. A close button is
// its own distinct, single-purpose control — always the X glyph, always
// "closes the nearest dismissible surface" — so it gets a dedicated
// component instead of a borrowed one with an icon prop it never
// varies. `icon` is deliberately NOT a prop here, unlike IconButton/
// IconNavButton — this component only ever renders X.
//
// Surface color is `button/tertiary/background` (white/surface-
// background) rather than IconButton's `surface-background-overlay`
// (grey) — an explicit choice for this component, not a Figma read.
// Hover/press treatment is IconButton/IconNavButton's own Material 3
// state-layer scrim, preserved as-is: a `before:bg-current` scrim at 0
// opacity, rising to `opacity-state-hover`/`opacity-state-pressed`,
// tucked behind the icon via `isolate` + `-z-10`.
const baseClasses = cx(
  "relative isolate inline-flex size-x-large shrink-0 cursor-pointer items-center justify-center",
  "rounded-full bg-button-tertiary-background text-text-base",
  "outline-none transition-colors duration-fast ease-standard",
  "focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2",
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-current before:opacity-0 before:transition-opacity before:duration-fast before:ease-standard",
  "hover:before:opacity-state-hover active:before:opacity-state-pressed",
  "disabled:cursor-not-allowed disabled:opacity-disabled disabled:pointer-events-none",
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none",
);

const CloseButton = React.forwardRef<HTMLButtonElement, CloseButtonProps>(function CloseButton(
  { label = "Close", className, type = "button", ...props },
  ref,
) {
  return (
    <button ref={ref} type={type} aria-label={label} className={cx(baseClasses, className)} {...props}>
      {/* Sized on the icon element itself (AGENTS.md's icon rule) —
          size-medium (16px), matching IconNavButton's own icon size at
          this button diameter. */}
      <X className="size-medium shrink-0" aria-hidden="true" />
    </button>
  );
});

CloseButton.displayName = "CloseButton";

export { CloseButton };
