# CloseButton

A round, icon-only close control — built 2026-09-19 for `BottomSheet`'s
own close button, replacing a borrowed `IconButton` instance.

## Why a dedicated component instead of reusing `IconButton`

`IconButton`/`IconNavButton` both take an `icon` prop because they're
genuinely generic — different callers put different glyphs in them. A
close button never varies: it's always the X glyph, always "closes the
nearest dismissible surface." Giving it its own component means:

- No `icon` prop to (mis)configure — one less thing for every call site
  to get right.
- `label` defaults to `"Close"` (still overridable for a more specific
  name, e.g. two nested dismissible panels on one screen) instead of
  every caller re-typing the same string.
- Its own size/color defaults can diverge from `IconButton`'s without
  a `size`/`variant` prop bolted on to a component that was never
  designed to vary those.

## Dimensions match `IconNavButton`, not `IconButton`

32px (`size-x-large`) circle, 16px (`size-medium`) icon — explicitly
matching `IconNavButton`'s own dimensions, not `IconButton`'s (40px/
24px), on request. The two components share a size by coincidence of
this decision, not because they're the same thing — `IconNavButton` is
still a content-level "see more"/navigation affordance with its own
`hover:scale-105` grow trait; `CloseButton` doesn't have that, matching
`IconButton`'s plain (no-scale) hover treatment instead.

## Surface color: `button/tertiary/background`, not `IconButton`'s grey

`IconButton` uses `surface-background-overlay` (grey). `CloseButton`
uses `bg-button-tertiary-background` (white/`surface-background`) — an
explicit choice for this component, not a Figma-derived value. Icon
color stays `text-text-base` (the same neutral dark used everywhere
else an icon sits on a light surface) — only the background surface
token changed, not the icon/text color.

## Hover/press: `IconButton`'s state-layer scrim, preserved as-is

Same Material 3 treatment as `IconButton`/`IconNavButton` — a
`before:bg-current` scrim at 0 opacity, rising to
`opacity-state-hover`/`opacity-state-pressed`, tucked behind the icon
via `isolate` + `-z-10`. Explicitly asked to be preserved when this
component was split out; nothing about the interaction changed, only
the size and surface color.

## Not yet used by `Dialog`

`Dialog`'s own close control still uses `IconButton` — this component
was built specifically for `BottomSheet`'s request, not as a blanket
replacement. Worth reconciling the two once there's a second real
`CloseButton` usage to confirm the pattern generalizes, rather than
swapping `Dialog` over speculatively now.
