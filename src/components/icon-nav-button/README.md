# IconNavButton

A round, 32px, icon-only button for a content-level "see more" / "go to"
action — built to replace a text-label "View all" next to a feed's
section titles.

## Not the same component as `IconButton` — on purpose

Both are round, icon-only, and share similar visual DNA (bg
`surface/background-overlay`, an icon in `text/base`, the same
state-layer scrim), but they're deliberately separate components, not
one component with more props:

- **`IconButton`** (40px): a persistent app-chrome control — a menu
  trigger, a dialog close. Never navigates; a plain native `<button>`.
- **`IconNavButton`** (32px, this component): a content-level action
  that typically navigates somewhere — built on Base UI's own `Button`
  primitive (the same one `Button.tsx` wraps) specifically for its
  `render` polymorphism, so a caller can render it as a real `<Link>`
  (`render={<Link href="/hot" />} nativeButton={false}`). `IconButton`'s
  two current uses never need that, so it doesn't carry the extra
  primitive.

It also has one interaction trait `IconButton` doesn't: it grows
slightly on hover (`hover:scale-105`). Retrofitting either the `render`
polymorphism or the hover-grow onto `IconButton` to accommodate this use
would add real complexity to a component whose own README already
commits to staying minimal ("no speculative props"). These two look
similar today because they happen to share a visual language, not
because they're the same thing — expect them to diverge further as more
uses show up (a badge/counter on this one for "view all 12", a
pressed/active state on `IconButton` for a toggleable trigger, etc.).

## `label` is required, not optional

Same reasoning as every icon-only control in this DS: the icon alone
conveys nothing to assistive tech. **Name the actual destination**
("View all hot posts"), not a generic "View all" — two of these on one
page (the Dashboard has exactly that: one per section) would be
indistinguishable to someone navigating by a screen reader's buttons
list if both just said "View all."

## Interaction states

The state layer (hover/press scrim, focus ring) is `IconButton`'s own
treatment, copied 1:1 — same tokens, same timing, same reasoning (the
root's flat `surface/background-overlay` fill is what the scrim tints).
`hover:scale-105` is the one addition — a plain Tailwind transform
utility, not a token (same "layout mechanism, not a design value"
category as Button's chevron rotation or Marquee's translate).

## Icon size is 16px (`size-medium`) — smaller than `IconButton`'s 24px

Reduced 2026-09-14 (on request) from `size-relaxed` (24px, `IconButton`'s
own icon size) to `size-medium` (16px), the next step down the semantic
scale — one more real, deliberate difference from `IconButton`, not just
a copy-paste oversight if the two ever look inconsistent side by side.

## Fixed: the icon wasn't actually centered

**Found and fixed the same day as the 16px change.** The size was
originally applied to a wrapping `<span>` around the icon, not the icon
itself — a Lucide icon defaults to its own 24px size regardless of what
size its wrapper is given, so a 24px icon sat inside a 16px flex box,
overflowing off-center rather than actually shrinking. Fixed by sizing
the icon **element itself** (`React.cloneElement`, injecting
`size-medium` — and preserving any className the caller's own icon
element already carried) instead of a wrapper span — matching
`AGENTS.md`'s own icon rule ("size via a class on the icon itself,
never a wrapper") more literally than the original implementation did.
`IconButton` had the identical latent bug, invisible only because its
24px wrapper happened to match Lucide's 24px default by coincidence —
fixed there too in the same pass. `Button`'s `trailingIcon` uses the
same wrapper-span pattern and has the same latent issue, but has zero
real product usages today (only a placeholder `<span>` in its own
tests) — flagged, not fixed, since there's no live bug to reproduce
there yet.

## Known deviations (pending review)

No Figma reference (session-wide OAuth gap) — Material 3 Expressive's
icon-button baseline, reskinned with tokens, following `IconButton`'s
own established visual treatment.
