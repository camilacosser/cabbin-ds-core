# React + Tailwind implementation

The rules here are enforced by `AGENTS.md` and `component-authoring.md`;
this doc explains the mechanics behind them in more depth.

## Tailwind v4 is CSS-first — there is no `tailwind.config.js`

Tailwind v4 replaced the JS config file with a CSS-native `@theme` block.
This repo's theme values live in `src/tokens/semantic.css`, generated from
`tokens/source/tokens.json` — see `token-pipeline.md` for the full chain.
The practical implication: adding a new theme value is never a matter of
editing a JS object. It's always: add the token in Figma → re-export →
`npm run tokens:build`.

Never write an arbitrary Tailwind value like `bg-[#123456]` or `p-[13px]`.
If a value the design calls for doesn't exist as a token, that's a signal
the token layer has a real gap — flag it, don't route around it with an
arbitrary value.

`semantic.css` is generated from two Figma Variable collections —
Primitives (raw scale values) and Semantics (aliases onto Primitives) —
but only Semantics is wired into Tailwind's `@theme` block, so only
semantic names (`bg-brand-one`, `text-heading-2`, `gap-x-small`, …)
produce real utility classes. `primitives.css` sets its variables in a
plain `:root` block outside `@theme` on purpose — there's no Tailwind
utility for a primitive name at all unless you hand-write one via
arbitrary-value syntax (`bg-[var(--primitives-color-...)]`), which is
exactly as disallowed as a bare hex value. The same split applies to
`tokens.ts`: only its non-`Primitives`-prefixed exports are meant for
component use. See `src/tokens/README.md` and `component-authoring.md`'s
"Token usage rules".

## Icons size through the same token mechanism as everything else

`lucide-react` icons are SVGs with their own `width`/`height` attributes
(24px by default) — but a CSS class always wins over a presentational
attribute, so `<ChevronRight className="size-relaxed" />` renders at the
token's size, not Lucide's default. That's why icon sizing goes through a
Tailwind class, never Lucide's `size` prop (which only accepts a raw
number — no way to point it at a token) and never an inline style. Color
needs no special handling at all: Lucide's default `stroke="currentColor"`
already picks up whatever `text-*` token class is set on the icon or an
ancestor, the same `currentColor` pattern this DS already used for its
one hand-inlined icon before this rule existed (`Marquee`'s separator —
see that component's README for why it's grandfathered, not retrofitted).

## Mobile-first, always

Cabbin is a mobile-first product — this applies to every screen, not just the ones built so
far. In Tailwind terms: a component or page's **unprefixed classes are the
mobile styles**; a breakpoint prefix (`sm:`, `md:`, …) only *adds*
behavior for wider viewports, it never removes or overrides a mobile
default to make room for a "real" desktop design underneath. Concretely:

- Write the narrow-viewport layout first with plain classes, then layer on
  `sm:`/`md:` overrides for what changes at a wider viewport — not the
  other way around (a `lg:`-first layout with mobile overrides fighting it
  is a sign the component was designed desktop-first and mobile-fixed).
- A responsive grid/flex floor-then-grow pattern (see `ProductHighlightCard`'s
  `min-w-giant` + `sm:grid-cols-[repeat(4,...)]`, or `InfoCard`'s
  `min-w-colossal flex-1` inside a plain `flex-wrap`) is the preferred
  shape for "N columns on mobile, more on desktop" — start from the
  narrowest case and let the layout naturally reflow wider, rather than
  hardcoding a column count per breakpoint.
- A component's own intrinsic sizing decisions (e.g. `Button`'s
  `max-w-colossal` cap) apply at every breakpoint uniformly — they're not
  something `sm:`/`md:` should conditionally turn on, since a "not mobile"
  branch is the opposite of mobile-first.

## Horizontal scroll containers never show a scrollbar

Any element with `overflow-x-auto` or `overflow-x-scroll` — a card
carousel, a photo gallery, a chip row — pairs it with the `scrollbar-hide`
utility (`src/tokens/index.css`, hand-written since there's no Tailwind
core utility or token for this): `flex gap-medium overflow-x-auto
scrollbar-hide`. Scrolling itself still works (touch, trackpad, drag,
keyboard) — only the browser's own scrollbar track/thumb is hidden, so a
horizontally-scrolling row reads as a deliberate carousel (Airbnb's own
category rows are the reference) rather than a plain overflowing box.
This applies everywhere a horizontal scroll container is built — inside
a `cabbin-ds` component (`PhotoCarousel`) or composed directly in
product page code — not just
components that ship from this repo.

## The Next.js App Router client/server boundary

`cabbin-app` uses Next.js's App Router, where every component defaults to
a Server Component unless told otherwise. This DS has no visibility into
how `cabbin-app` composes its component tree, so the rule has to be
conservative and mechanical:

- Any component with a hook (`useState`, `useReducer`, `useEffect`, etc.),
  an event handler (`onClick`, `onChange`), or a Base UI primitive needs
  `"use client";` as the literal first line of the file.
- Purely presentational components (a static Badge, an Avatar with no
  interaction) should NOT have it — adding it unnecessarily forces more of
  the consuming app's tree to hydrate on the client than needed, which is
  a real performance cost, not just a style preference.

## Prop modeling patterns

- **Mutually exclusive states are one prop with a string-literal union**,
  never competing booleans. `variant: "primary" | "secondary" | "ghost"`,
  not `isPrimary` / `isSecondary` — booleans like that can contradict each
  other and don't self-document the full set of options.
- **`size` and `variant` stay independent props** even when only some
  combinations make sense — collapsing them into one combined enum
  (`"primary-large"`) multiplies the option count unnecessarily and can't
  be controlled independently in Storybook's controls panel.
- **Every component accepts and appends a `className` prop** (never
  replaces the component's own classes with it) — this is what lets
  `cabbin-app` add layout-only classes (margin, flex placement) without
  forking the component.

## Named exports, not default exports

`export { ButtonGroup }`, not `export default`. This keeps every import
across the whole DS and product consistent and greppable —
`import { ButtonGroup } from ...` always looks the same, regardless of
which component.

## Composition with Base UI

Keep the DS component as a thin, styled wrapper. Don't re-implement props
a Base UI primitive already exposes (`open` / `onOpenChange` for a
dialog, for instance) — forward them through. All visual styling is
Tailwind classes applied to the elements Base UI renders, using whatever
styling hook (its `render` prop, typically) the current Base UI docs
specify for that particular primitive — check the actual docs per
primitive rather than assuming one pattern holds everywhere, since Base UI
is still evolving its exact API surface.
