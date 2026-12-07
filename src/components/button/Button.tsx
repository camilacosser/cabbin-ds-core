"use client";

import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { Loader2 } from "lucide-react";
import { cx } from "../../utils/cx";

type ButtonVariant = "primary" | "secondary" | "secondaryNeutral" | "tertiary";
type ButtonSize = "md" | "sm";

type BaseButtonProps = React.ComponentPropsWithoutRef<typeof BaseButton>;

export interface ButtonProps extends Omit<BaseButtonProps, "className"> {
  /**
   * Visual weight. `primary` is the filled accent action, `secondary` the
   * filled lower-emphasis action, `secondaryNeutral` a filled action using
   * this DS's neutral gray fill instead of the brand-tinted `secondary`
   * (added 2026-09-19 for the Profile page's "Edit" button — Figma node
   * 300:9269 — a filled control that shouldn't compete visually with a
   * real primary/secondary action on the same screen), `tertiary` a
   * text-only action with an underlined label (no visible container).
   */
  variant?: ButtonVariant;
  /**
   * `md` is the default full-size control. `sm` is the compact control used
   * in dense contexts such as a page header. Also controls icon size (see
   * `leadingIcon`/`trailingIcon`) — `sm`'s icons are `size-medium` (16px),
   * `md`'s stay `size-relaxed` (24px, the original, only size before
   * `leadingIcon` existed).
   */
  size?: ButtonSize;
  /**
   * Optional element rendered before the label — e.g. a small `sm` button
   * with an icon that reads as "acting on" something next to it (the
   * Profile page's "Edit" button uses a `Camera` icon this way). Sized by
   * `size` (see above), same as `trailingIcon`. Decorative: marked
   * `aria-hidden`, so the label must still describe the action on its own.
   * Hidden while `loading` (the spinner takes the same leading position).
   */
  leadingIcon?: React.ReactNode;
  /**
   * Optional element rendered after the label. Sized by `size` (see
   * above). Decorative: it is marked `aria-hidden`, so the label must
   * still describe the action on its own. Hidden while `loading`.
   */
  trailingIcon?: React.ReactNode;
  /**
   * Shows a leading spinner and blocks activation while an action the
   * button started is in flight (a form submitting, a mutation running).
   * The label stays visible and in the accessibility tree; the button
   * also gets `aria-busy`. Implies `disabled` for the duration (so it
   * also dims via the disabled treatment) — see docs/components.json.
   */
  loading?: boolean;
  /**
   * Extra classes appended to the root element (never replace the
   * component's own classes). Use for layout only — margin, width, flex
   * placement — not to restyle the button.
   */
  className?: string;
}

// Shared across every variant and size. Focus ring, the Material 3 state
// layer, disabled treatment, and the label typography live here; only color
// and box metrics vary below.
const baseClasses = cx(
  "relative isolate inline-flex cursor-pointer items-center justify-center gap-small",
  "rounded-x-large font-content text-body font-semibold whitespace-nowrap",
  // Caps how wide a `w-full` button can ever grow (Figma bakes max-w-360
  // directly into the button components, not just this one composition;
  // snapped to the existing spacing/colossal token — see
  // docs/components.json). No align-self override: once max-width caps a
  // `w-full` button below its flex parent's width, the flex default
  // (stretch, which falls back to flex-start positioning once it can't
  // actually stretch further) leaves it flush with the start edge — that's
  // deliberate, not an oversight; alignment is the caller's layout call
  // like everything else `className` controls, not something this
  // component should decide for every usage.
  "max-w-colossal",
  "outline-none transition-colors duration-fast ease-standard",
  "focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2",
  // Material 3 state layer: an on-color scrim over the fill — 0 at rest,
  // rising to opacity/state-hover on hover and opacity/state-pressed while
  // pressed. `isolate` + `-z-10` keep it above the background but under the
  // label.
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-x-large before:bg-current before:opacity-0 before:transition-opacity before:duration-fast before:ease-standard",
  "hover:before:opacity-state-hover active:before:opacity-state-pressed",
  // Base UI blocks interaction when disabled (and sets `data-disabled`, plus
  // `aria-disabled` in link mode); native buttons also match `:disabled`.
  "disabled:cursor-not-allowed disabled:opacity-disabled disabled:pointer-events-none",
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none",
);

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-button-primary-background text-button-primary-text",
  secondary: "bg-button-secondary-background text-button-secondary-text",
  secondaryNeutral: "bg-button-secondary-neutral-background text-button-secondary-neutral-text",
  tertiary: "bg-button-tertiary-background text-button-tertiary-text underline",
};

// `md`'s horizontal padding was `px-humongous` (64px/side) until
// 2026-09-19 — calibrated against Figma's standalone hero CTA, and never
// actually visible as a width difference anywhere in the product: every
// existing `md` usage (checked across both repos) sets `className="w-full"`,
// which overrides the button's own box width outright, so padding only
// ever controlled its intrinsic MINIMUM width, not anything on screen.
// That minimum only became a real, visible problem inside `ButtonGroup`'s
// shared row — the primary button's own 128px of reserved padding alone
// could exceed the space left over after the tertiary button at a mobile
// viewport, and it visibly overflowed (found live in Storybook). Fixed
// here, at the source, rather than in `ButtonGroup` via a prop override —
// `px-medium` (16px/side, `sm`'s own value) leaves enough room to
// actually shrink, verified safe down to a 320px viewport. Consequence:
// `md` and `sm` now share identical horizontal padding, differing only in
// height (48px vs 40px) and icon size (24px vs 16px) — every existing
// `w-full` usage is visually unaffected (confirmed: none of them are
// intrinsically sized), and `ButtonGroup` no longer needs to override
// `size` at all, so its buttons render at Figma's real 48px `md` height.
const sizeClasses: Record<ButtonSize, string> = {
  md: "h-xxx-large px-medium",
  sm: "h-xx-large px-medium",
};

// Icon size follows button size — added alongside `leadingIcon` (Figma's
// Edit button specifies a 16px icon on an `sm` button, not the original
// unconditional 24px). Applied to `trailingIcon` and the loading spinner
// too, not just the new `leadingIcon` — leaving those at a fixed 24px
// while only the new prop scaled down would put a 24px trailing icon and
// a 16px leading icon on the same `sm` button, a real, visible
// inconsistency this change would otherwise introduce.
const iconSizeClasses: Record<ButtonSize, string> = {
  md: "size-relaxed",
  sm: "size-medium",
};

// Sized on the icon element itself (AGENTS.md's icon rule), not a
// wrapping span — a Lucide icon defaults to its OWN 24px size regardless
// of a wrapper's dimensions, so a `sm` button's 16px-target wrapper
// around an unsized 24px icon didn't shrink it, only clipped/off-centered
// it (the same bug already found and fixed this way on IconButton/
// IconNavButton — see either's own comment). Cloning the size class onto
// the icon directly also means the root's existing `items-center` now
// genuinely centers it against the label, instead of centering an
// oversized wrapper box around an icon that overflowed it.
function renderIcon(icon: React.ReactNode, sizeClass: string) {
  return React.isValidElement<{ className?: string }>(icon)
    ? React.cloneElement(icon, {
        className: cx(sizeClass, "shrink-0", icon.props.className),
        "aria-hidden": "true",
      } as { className: string; "aria-hidden": string })
    : icon;
}

const Button = React.forwardRef<HTMLElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    leadingIcon,
    trailingIcon,
    loading = false,
    disabled,
    className,
    children,
    ...props
  },
  ref,
) {
  const iconSize = iconSizeClasses[size];
  return (
    <BaseButton
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {loading && (
        // `animate-spin` is a Tailwind built-in (its own keyframes + a
        // literal 1s linear loop) — no motion tokens exist yet, flagged
        // in docs/components.json alongside Marquee's keyframe. `motion-safe`
        // drops the spin under prefers-reduced-motion. Takes the leading
        // position — same spot `leadingIcon` would occupy — since both
        // represent "what's happening at the start of this button" and
        // are mutually exclusive (leadingIcon is hidden while loading).
        <Loader2 className={cx(iconSize, "shrink-0 motion-safe:animate-spin")} aria-hidden="true" />
      )}
      {leadingIcon != null && !loading && renderIcon(leadingIcon, iconSize)}
      {children}
      {trailingIcon != null && !loading && renderIcon(trailingIcon, iconSize)}
    </BaseButton>
  );
});

Button.displayName = "Button";

export { Button };
