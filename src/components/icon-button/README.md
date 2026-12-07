# IconButton

A round, 40px, icon-only action button. Built for NavHeader's
hamburger-menu trigger and reused for Dialog's close control — see
"Known deviations" below for why Dialog's close button changed shape.

## When to use it

A standalone action with no text label that fits in a small fixed square
— a menu trigger, a close control, a notification bell. Not a size or
shape variant of `Button`: `Button` always has (or implies, via
`aria-label` conventions elsewhere) room for a text label and comes in
rectangular md/sm sizes; this is icon-only and round, a different shape
for a different job. If the action needs visible text, use `Button`
instead.

## `label` is required, not optional

Same reasoning as every icon-only control in this DS (see `AGENTS.md`'s
icon rule): the icon alone conveys nothing to assistive tech. `label`
becomes the button's `aria-label` — pass the actual action name ("Menu",
"Close", "Notifications"), not a generic placeholder.

## One size for now

Only the 40px size the current designs call for is built — no `size`
prop. Add one the same way `Button` did (only once a second real size is
needed), not speculatively. Was 32px (`size-x-large`) originally, bumped
to 40px (`size-xx-large`) on 2026-09-14 to match `UserAvatar`'s own size
— both sit side by side in `NavHeader`, so they need to read as one
consistent row of controls.

## Interaction states

Copied from `Button`'s own state layer 1:1 (same `opacity-state-hover`/
`opacity-state-pressed` tokens, same timing) — the root's background
(`surface/background-overlay`) is a single flat DS color, so the same
"scrim tucked behind the icon" trick that works for Button's flat fill
works here too. If you're building a similar icon-only control over
content that ISN'T a flat DS color (a photo, a per-user color) — see
`UserAvatar`'s README for why that needs the scrim on top instead.

## Fixed 2026-09-14: the icon wasn't reliably centered

Found while fixing the identical, more visible bug on `IconNavButton`
(a user-reported off-center icon there). The size was originally
applied to a wrapping `<span>` around the icon, not the icon itself — a
Lucide icon defaults to its own 24px size regardless of its wrapper's
size, so sizing only the wrapper does nothing to the icon; it just
happened to render correctly here because this component's own 24px
target coincidentally matches Lucide's 24px default. Fixed by sizing
the icon **element itself** (`React.cloneElement`, injecting
`size-relaxed`, preserving any className the caller's icon already
carried) instead of a wrapper — the same fix, for the same reason, as
`IconNavButton`'s.

## Known deviations (pending review)

- **Dialog's close control now uses this component**, composed via
  `BaseDialog.Close`'s own `render` prop — it used to be a hand-styled
  icon with a hover color change and no button-shaped container at all.
  Flagged for review since it's a real visual change (a filled circular
  background where there wasn't one) made for consistency ("no random
  one-off button styling") rather than because the old treatment was
  broken.
- No Figma reference (session-wide OAuth gap) — Material 3 Expressive's
  icon-button baseline, reskinned with tokens.
