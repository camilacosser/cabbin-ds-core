"use client";

import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { cx } from "../../utils/cx";

type AvatarColor = "cyan" | "magenta";

export type PhotoProps =
  | {
      /** A real user photo — a signed Storage URL in cabbin-app, never a public URL. */
      photoSrc: string;
      /** Required whenever `photoSrc` is given — a real photo needs real alt text. */
      photoAlt: string;
    }
  | { photoSrc?: undefined; photoAlt?: undefined };

/**
 * The person-identity portion of `AvatarProps` — `initials`/`color` plus
 * the `photoSrc`/`photoAlt` union, with no root-DOM props mixed in.
 * Exported separately so a composing component (`PersonSummary`,
 * `NavHeader`) can accept "an avatar to render" as one clean prop without
 * losing the photoSrc/photoAlt pairing — `Pick<AvatarProps, ...>` would
 * flatten the union into two independently-optional strings and silently
 * stop enforcing "both or neither."
 */
export type AvatarPersonProps = {
  /**
   * 1–2 characters shown when there's no photo, or while one is loading /
   * if it fails to load. Not derived or truncated here — pass initials
   * already computed from the person's name.
   */
  initials: string;
  /**
   * Which user-color pair (from the DS's `user/*` tokens) fills the
   * circle behind the initials. No default on purpose: these exist to
   * visually distinguish people, so pick one per-person (e.g. hash the
   * user id) rather than defaulting everyone to the same color. Still
   * used when `photoSrc` is set, as the fallback's background.
   */
  color: AvatarColor;
} & PhotoProps;

export type AvatarProps = AvatarPersonProps &
  Omit<React.ComponentPropsWithoutRef<"span">, "color"> & {
    /**
     * Circle diameter. `x-large` (32px) is the original default and
     * every existing caller's size — the landing page's overlapping
     * trust-row stack, `PersonSummary`, `HotCard`/`RequestCard`,
     * `ProfilePhotoEdit`. `xx-large` (40px) is `UserAvatar`'s own size —
     * set it there via this prop, not a `className` override: a
     * `size-*` utility can't reliably win against this component's own
     * baked-in one by CSS specificity alone (same class of bug already
     * hit twice this project — TextField's height, HotCard's width —
     * so this is a real prop, not a className trick, on purpose).
     * `giant` (160px) added 2026-09-19 for the Profile page's own photo
     * (Figma node 300:9269) — Figma specifies 144px, which has no
     * matching token (nearest are `xxx-large`/48 and `giant`/160); a
     * ~55px-away `xxx-large` is far too small, so `giant` was the only
     * reasonable pick despite the ~11% gap — flagged, not silently
     * treated as exact.
     */
    size?: "x-large" | "xx-large" | "giant";
    /**
     * The 2px `surface/background` ring around the circle. On by
     * default, matching every existing caller — it's load-bearing on
     * the landing page's overlapping stack (it's what visually
     * separates one avatar from the next). Set `false` to omit it
     * entirely — `UserAvatar` does, since it doesn't overlap anything
     * and already gets its own edge from its hover/focus ring. Same
     * "real prop, not a className override" reasoning as `size` above —
     * you can't reliably remove a baked-in `border-2` via a competing
     * class.
     */
    bordered?: boolean;
    /**
     * Extra classes appended to the root element (never replace the
     * component's own classes) — e.g. a negative margin to overlap avatars
     * in a stack. That layout is the caller's job, not this component's.
     */
    className?: string;
  };

const colorClasses: Record<AvatarColor, string> = {
  cyan: "bg-user-cyan-backgroud text-user-cyan-accent",
  magenta: "bg-user-magenta-background text-user-magenta-accent",
};

const sizeClasses: Record<"x-large" | "xx-large" | "giant", string> = {
  "x-large": "size-x-large",
  "xx-large": "size-xx-large",
  giant: "size-giant",
};

const rootBaseClasses =
  "relative inline-flex shrink-0 items-center justify-center overflow-clip " +
  // `rounded-full`, not a fixed radius token — changed 2026-09-19 while
  // adding the `giant` (160px) size. The original `rounded-x-large`
  // (32px) only LOOKED correct because both prior sizes (32px, 40px)
  // already have a diameter smaller than 2×32px, so any radius ≥ half
  // the box already renders a full circle — it was never really "32px
  // rounding" doing the work, just an oversized value that happened to
  // clear the bar. At 160px that bar is 80px, so the same fixed 32px
  // would render a rounded SQUARE, not a circle. `rounded-full` (CSS's
  // own "always exactly half the box, whatever the box is" mechanism)
  // is correct at every size, including the two existing ones — same
  // "layout mechanism, not a design value" exemption `w-full`/
  // `aspect-square` already have elsewhere in this DS, not a token gap.
  // Verified no visual change at x-large/xx-large (both already
  // exceeded 50% under the old class).
  "rounded-full " +
  "font-content text-caption font-semibold whitespace-nowrap";

// "use client" now unconditionally (see README) because the photo variant
// wraps Base UI's Avatar — which owns image-load/error timing, so this
// component never hand-rolls that state itself. The initials-only path
// (still used by e.g. the landing page's decorative avatar stack) doesn't
// need client JS on its own, but a single Avatar component with two
// rendering paths was preferred over forking a second "PhotoAvatar" —
// see README for the tradeoff.
//
// Both branches render a <span> (not <div>) — Base UI's Avatar.Root
// renders one by default, and keeping both branches the same element
// avoids a real type conflict (their event-handler generics differ per
// element type) as well as an inconsistent DOM output between the two
// variants.
function Avatar({
  initials,
  color,
  photoSrc,
  photoAlt,
  size = "x-large",
  bordered = true,
  className,
  ...props
}: AvatarProps) {
  const rootClasses = cx(
    rootBaseClasses,
    sizeClasses[size],
    bordered && "border-2 border-surface-background",
    colorClasses[color],
    className,
  );

  if (!photoSrc) {
    return (
      <span className={rootClasses} {...props}>
        {initials}
      </span>
    );
  }

  return (
    <BaseAvatar.Root className={rootClasses} {...props}>
      <BaseAvatar.Image src={photoSrc} alt={photoAlt} className="size-full object-cover" />
      {/* Renders automatically on load failure, or immediately if the
          image never loads at all — Base UI owns this timing, not us. */}
      <BaseAvatar.Fallback className="flex size-full items-center justify-center">
        {initials}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}

export { Avatar };
