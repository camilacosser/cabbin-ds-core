# Principles

The rules elsewhere in this repo (`AGENTS.md`, `component-authoring.md`)
tell an agent *what* to do. This doc explains *why*, because the reasoning
is what should survive if a rule ever needs to be reconsidered.

## Tokens are tool-agnostic; components are not — and that's correct, not a compromise

A token is inert data — "brand primary is `#0B5FFF`" has no behavior, no
runtime, no framework opinion. It can be losslessly serialized into any
format: a CSS variable, a Swift constant, a JSON blob. That's why the
token layer (`tokens/source/tokens.json` → Style Dictionary) has zero
framework opinion until the very last, generated step.

A component is executable behavior — state, event handling, accessibility
wiring, a rendering model — and every one of those is bound to a specific
framework's paradigm. There's no lossless, neutral way to express "this
dropdown's keyboard behavior" the way there is for "this color is blue."
Abstracting it away means either a real lowest-common-denominator format
(weaker SSR, awkward styling, smaller ecosystem) or maintaining parallel
implementations per framework — a cost worth paying only if there's more
than one real framework consumer. Cabbin has exactly one: React + Tailwind
v4. This mirrors how mature design systems actually work in practice —
Material Design's tokens get separately implemented per platform; Adobe's
Spectrum tokens back React Spectrum specifically, not a framework-neutral
component layer.

## The Primitive → Semantic split is what makes future change cheap

Primitives are a fixed, raw scale (`color.blue.500`, `spacing.4`).
Semantics are role-based names aliased to primitives (`color.interactive.primary`,
`spacing.medium`). The rule that makes this actually pay off:

**Components and Tailwind classes reference semantic tokens exclusively —
never primitives, no exceptions, in any category.**

This is what turns "add dark mode" or "rebrand a color" from a
find-and-replace across every component into a value swap inside the
Semantic layer alone. The discipline only works if it's exceptionless —
the one time a component reaches past a semantic name to a raw primitive
is the one place a future systemic change will silently miss.

## Don't build for a future that isn't real yet

We deliberately don't have a dark mode, and spacing/color primitives
aren't pre-filled with values nobody's using. Two different reasons:

- **Unused modes are unmonitored debt, not free insurance.** A dormant
  dark-mode value that nobody's testing goes stale silently — you'd only
  find out when it ships. The Primitive/Semantic split is what makes
  adding a real mode cheap *later*; building one now buys nothing.
- **New tokens and components are added opportunistically, never
  speculatively.** When a real, repeated need shows up, add exactly the
  token or component variant that need calls for. Pre-filling gaps "just
  in case" produces things nobody asked for and nobody's validated.

## The review gate is structural, not a suggestion

An agent can move a component to `in-review`. Only a human, after
checking it in Storybook, moves it to `stable`. This split exists because
`stable` is a promise to `cabbin-app`: this component is safe to import
without re-checking it. That promise can't be automated away — Storybook
review against `component-authoring.md`'s Definition of Done is what
backs it.

## Docs are living, not frozen

`component-authoring.md` was written before any component existed —
deliberately, so the first component (not a hand-picked "reference"
component) tests the workflow itself. It's explicitly a working draft:
when real practice reveals a gap or ambiguity, the rule is *update the
doc, then continue* — not quietly work around it. A doc that's stopped
matching reality is worse than no doc, because it's actively misleading.
