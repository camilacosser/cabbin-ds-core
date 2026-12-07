# BottomSheet

A mobile-style modal that slides up from the bottom — title, a close
(X) button, and a `children` slot for whatever the caller composes
inside. Built 2026-09-19 for the "Edit photo" flow (Figma node
316:10032: a photo preview + `ButtonGroup`), but deliberately generic —
no photo-specific logic lives here.

## Compound component, same shape as Dialog/Menu/Toast

`BottomSheet.Root` (state), `BottomSheet.Trigger` (opens it),
`BottomSheet.Popup` (title + your content), `BottomSheet.Close` (a
styled close control you can also place inside your own content). The
caller owns open state (controlled via `Root`'s `open`/`onOpenChange`,
or leave it uncontrolled) and all logic — this component owns styling
and Base UI's drawer behavior (swipe-to-dismiss, focus trap,
Escape-to-close, backdrop click, ARIA), not re-implemented here.

## `@base-ui/react/drawer`, not `Dialog`

Base UI ships a dedicated `Drawer` primitive, separate from `Dialog`,
purpose-built for exactly this "slides up from an edge" case:
gesture/swipe-to-dismiss out of the box (`swipeDirection` defaults to
`"down"` — a bottom sheet), snap points, a `VirtualKeyboardProvider`
for a future sheet that hosts form fields. Per `AGENTS.md`'s "use Base
UI, don't hand-roll behavior" rule, this is the correct foundation —
building a slide-up-with-swipe-to-dismiss panel on top of `Dialog`
(centered-only, no gesture support) by hand would be exactly the kind
of interaction logic that rule exists to avoid. No `Drawer.SwipeArea`
is used — that part is specifically for edge-swipe-to-*open* from a
closed state (like a native app drawer), which this flow doesn't need
since a real trigger button (e.g. the Profile page's "Edit" button)
opens it.

## Close button: `CloseButton`, a dedicated component

Originally reused `IconButton` (40px, flagged as a ~10% snap against
Figma's literal 36px close-button circle). Split out into its own
`CloseButton` component (32px, matching `IconNavButton`'s dimensions,
`button/tertiary/background` surface) later the same day, on request —
see that component's own README for the full reasoning.

## Mobile height: `h-[80dvh]`, matching Base UI's own bottom-sheet demo

An earlier version kept the sheet content-sized at every width, flagged
as a simplification vs. Figma's own near-full-screen frame — reversed
on request. `h-[80dvh]` at mobile isn't an invented figure: it's the
exact height Base UI's own official Drawer documentation uses for its
bottom-sheet example (`max-h-[calc(80vh+3rem)]` in their demo, which
resolves to 80dvh once you subtract their "bleed" — a deliberate few
pixels of overhang this DS's version doesn't use). It also matches the
common native convention (iOS large-detent sheets, Material modal
bottom sheets) of leaving a sliver of the backdrop visible above the
sheet rather than going fully edge-to-edge vertically. `Content`
(the `children` wrapper) gets `flex-1` at mobile so its own
`justify-between` has real free space to distribute — header pinned to
the top, content spread across the rest — matching Figma's own
`justify-between` frame. `sm:h-auto` + `sm:flex-none sm:justify-start`
on `Content` reverts to a plain content-sized stack once the sheet is a
floating panel, not an edge-to-edge one.

## Responsive: edge-to-edge on mobile, a centered floating panel from `sm:` up

No desktop Figma reference exists for this sheet (the frame is
explicitly named ".../mobile"). Per this DS's mobile-first convention
(`docs/implementation/react-tailwind.md`): base classes are full-width,
top-corners-only rounded, flush with the screen edge, bottom-anchored
(`items-end` on `Viewport`) — the mobile default. `sm:max-w-colossal`
caps the width, `sm:rounded-x-large` rounds all four corners, and
`sm:items-center` vertically centers the panel on screen (not still
pinned to the bottom of a tall viewport) once the sheet is no longer
edge-to-edge.

## The header: a 3-column grid, not relative+absolute positioning

An earlier version pinned the close button with `className="absolute
left-0"` on `IconButton` — a real bug: `IconButton`'s own root already
carries a hardcoded `relative` class, and a passed `className` can't
reliably beat an existing same-specificity utility already on an
element (the exact class of bug this DS has hit before on
`TextField`/`HotCard`). The `absolute` never reliably won, so the close
button silently stayed in normal flow, rendering as a centered PAIR
with the title instead of pinned left with the title independently
centered on the row. Fixed with `grid-cols-[1fr_auto_1fr]`: the close
button in the first column (`justify-self-start`), the title in the
middle (naturally centered against the WHOLE row, not just the leftover
space next to the close button), and an empty third column — genuinely
needed, not decorative, since two equal `1fr` side columns are what
make the middle column center correctly regardless of what does or
doesn't occupy either side.

## `hideTitle` — for a sheet whose content already carries its own headline

Built 2026-09-19 for the "Invite a friend" flow's "Copy invite code"
sheet (Figma node 325:10775) — that design has no small title-bar text
at all; the sheet's own big 32px headline is part of the scrollable
`children` content, not the title bar. Passing `hideTitle` keeps
`Drawer.Title` in the DOM (`sr-only`) — so the dialog still has a real
accessible name for screen readers — but doesn't render it visibly, and
collapses the header row from the 3-column centering grid to a plain
flex-start (nothing to center the close button against once there's no
visible title). The "Edit photo" sheet's own small-title-bar look is
unaffected — `hideTitle` defaults to `false`.

## Preserving Drawer's own swipe-gesture tracking

The Popup's transform isn't just an enter/exit animation value — Base
UI continuously updates a `--drawer-swipe-movement-y` CSS custom
property while the user is actively dragging the sheet, so the
*resting* transform has to reference that variable
(`[transform:translateY(var(--drawer-swipe-movement-y))]`) for the
sheet to visually track the user's finger during a swipe-to-dismiss
gesture — a plain conditional-only transform (only set during
`data-[starting-style]`/`data-[ending-style]`) handles the open/close
animation fine but leaves the live drag untracked. This pattern —
including `data-[swiping]:select-none` (no accidental text selection
mid-drag) and a swipe-strength-based exit duration
(`data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)]`,
a snappier close for a fast swipe) — is copied directly from Base UI's
own documented bottom-sheet demo, not reinvented; see the `Drawer` docs
shipped in `node_modules/@base-ui/react/docs/react/components/drawer.md`
for the source. No `bleed` offset (the demo's own few-px overhang
effect) — not needed without snap points.

## Testing note: the sheet is not opened in unit tests

Same conclusion already reached for `Dialog`/`Select`/`NavHeader`'s own
Base UI popups — opening a portal-based primitive under jsdom +
`user-event` was measured (on `NavHeader`'s `Menu`) to hang the test
process for 10+ minutes. `BottomSheet.test.tsx` only covers the closed
state and the trigger; the real open → interact → close round trip
(including swipe-to-dismiss) is covered by cabbin-app's Playwright e2e
in a real browser.

## Known deviations (pending review)

Title typography (`font-display text-body font-semibold`, 16px) is
Figma's own literal spec for this node, not `Dialog`'s own
no-Figma-reference `text-heading-4` default — the two components'
titles look different on purpose. Enter/exit transition uses literal
`duration-normal`/`ease-standard` off Base UI's `data-[starting-style]`/
`data-[ending-style]` attributes — same "no dedicated motion token" gap
as `Dialog`/`Toast`/`Marquee`.
