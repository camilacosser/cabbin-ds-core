# Avatar

A fixed-size circle showing a person's initials, or a real photo over an
initials fallback, in one of the DS's two `user/*` color pairs.

## Initials-only vs. photo

Pass `photoSrc` + `photoAlt` (both, or neither — a real photo needs real
alt text) to show a photo; otherwise the circle shows initials. Wraps
Base UI's `Avatar` primitive so image-load and error timing is handled
correctly (never a blank circle while a photo is loading, or after a
broken URL) — this component doesn't hand-roll that state itself. `color`
is still required either way: it's the fallback's background, shown while
loading and on any load failure.

This makes the whole component `"use client"` now, including the
initials-only path (e.g. the landing page's decorative avatar stack),
which technically doesn't need client JS on its own. That's a deliberate
tradeoff — one Avatar with two rendering paths, over forking a second
"PhotoAvatar" component that every future caller would have to remember
to choose between.

## Choosing a color

`color` is required, with no default, on purpose. `cyan` and `magenta`
exist specifically to visually tell people apart in a group (e.g. an
avatar stack) — pick one per person, deterministically (e.g. hash the
user id), not a fixed default that would make every avatar the same color.

Only two colors exist right now. If a screen needs to distinguish more
than two people at once with reliably different colors, that's a token gap
— flag it rather than reusing a color and hoping context disambiguates.

## Accessibility

The initials render as real, visible text — not `aria-hidden` by default —
so a screen reader gets *something* identifying, even though "C H" read as
letters isn't the same as hearing the person's name. When Avatar is used
decoratively (the landing page's trust-row stack, where the adjacent
caption carries the actual meaning), the caller should mark the wrapping
element `aria-hidden="true"` itself, same as `OverlappingStack` does in
Storybook — don't hide it by default in the component, since most future
uses (chat, profile, request cards) will want it announced.

## Layout is the caller's job

Overlapping avatars into a stack (a negative margin between them) is
layout, not something this component does itself — pass it via
`className`, same convention as every other component's `className`.

## `size` and `bordered` — real props, not a `className` override

Added 2026-09-14 for `UserAvatar`'s own needs (40px, no border), both
default to the original behavior (`x-large`/32px, `bordered={true}`) so
every existing caller — the landing page's trust-row stack,
`PersonSummary`, `HotCard`/`RequestCard`, the profile page's own photo —
is unaffected. These are real props rather than something a caller
overrides via `className` on purpose: a `size-*` or `border-*` utility
passed through `className` can't reliably win against this component's
own baked-in ones (same class of CSS-specificity bug already hit twice
elsewhere in this project — TextField's height, HotCard's width — so it
was avoided here from the start rather than retrofit later).

`bordered` matters beyond just "on or off": the border is load-bearing
on the landing page's overlapping stack (`OverlappingStack` story) —
it's what visually separates one avatar from the next where they
overlap. Don't default it to `false` for a future caller without
checking whether that caller's avatars ever overlap.

## Known deviations (pending review)

- Border width is `border-2` (2px, a Tailwind built-in step) — Figma showed
  1.5px, and the DS has no border-width tokens to reference. Same kind of
  snap as Button's small-size radius. Only applies when `bordered` is
  left at its default `true`.
- `size="xx-large"` (40px) has no Figma reference — it's `UserAvatar`'s
  own size, not a value from a design. Only `x-large` (32px) traces back
  to Figma.
