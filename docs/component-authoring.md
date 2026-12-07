# Component authoring guide

Status: v1, written before any component has been built through this
workflow. Treat it as a working draft — after the first component (Button
Group) goes through human review, revisit this doc and patch anything that
caused friction or ambiguity in practice. Update this doc, then continue,
rather than letting real practice silently drift from what's written here.

This doc is the structural authority for every component in this DS.
There is no hand-built "reference component" to copy instead — this
document, plus the visual reference resolution order below, is the whole
spec an agent needs.

## Visual reference resolution order

Before writing any code, determine what the component should look like:

1. **A Figma design exists for this component** → match it exactly. Extract
   any values you need that aren't already in `src/tokens/semantic.css` and
   flag them — don't invent a value to fill a gap.
2. **No Figma design exists** → use the equivalent Material 3 Expressive
   component as the structural and behavioral baseline, then reskin it
   completely using this DS's tokens. No M3 default color, spacing, radius,
   or type value should survive into the final component.

Either way, the component that comes out the other end must be built to
this doc's rules — the visual source only decides what it looks like, not
how the code is structured.

**Exception: icons.** Regardless of which path above applies, any generic
icon inside the component (chevron, close, check, etc.) comes from
`lucide-react`, not from copying Figma's exported SVG path data — see
"Icon usage rules" below.

## File structure

Each component lives in its own folder under `src/components/`, named in
kebab-case matching the component's PascalCase name (`ButtonGroup` →
`button-group/`). The component file itself uses the PascalCase name
directly (`ButtonGroup.tsx`), not a generic `index.tsx` — this makes
components distinguishable by filename alone when several are open at
once in an editor:

```
src/components/button-group/
  ButtonGroup.tsx          — the component itself, named export
  ButtonGroup.stories.tsx
  ButtonGroup.test.tsx
  README.md                — usage & behavior rules (see below)
```

`ButtonGroup.tsx` exports as a named export (not default) —
`export { ButtonGroup }`, not `export default`.

## Component README — scope and boundary

Every component needs a `README.md` covering **usage and behavior rules a
human decides**, not anything Storybook's autodocs already generates
automatically from props/types. Concretely:

- When to use this component vs. a similar one, if any ambiguity exists.
- Behavior notes that aren't obvious from the prop types (e.g. "disabled
  buttons in a group don't receive focus, matching M3 behavior").
- Any do/don't guidance specific to this component.

Do NOT duplicate the props table, type signatures, or variant list here —
that's Storybook autodocs' job (see below), and keeping it in one place
means it can't drift out of sync with the actual code.

## Prop modeling conventions

- Model mutually exclusive states as a single prop with a union of string
  literals, not multiple booleans. `variant: "primary" | "secondary" |
  "ghost"`, not `isPrimary` / `isSecondary` booleans that could
  contradict each other.
- `size` and `variant` are separate props when a component has both axes —
  don't collapse them into one combined enum (`"primary-large"`) since that
  multiplies combinations unnecessarily and can't be controlled
  independently in Storybook.
- Every component accepts a `className` prop and merges it onto the root
  element (append, don't replace) so consuming code in cabbin-app can add
  layout-only classes (margin, flex placement) without forking the
  component.
- Give every prop with a sensible default an actual default value in the
  function signature — don't require callers to pass props that have an
  obvious common case.
- Name boolean props for the state they represent, not the action
  (`disabled`, not `isDisabledState`).

## Composition with Base UI

For any component built on a Base UI primitive: keep the DS component as a
thin, styled wrapper around the primitive. Don't re-implement props the
primitive already exposes (e.g. `open`/`onOpenChange` for a dialog) —
forward them through. Apply all visual styling via Tailwind classes on the
elements Base UI renders, using its `render` prop or the element it exposes
for styling hooks, per whatever the current Base UI docs specify for that
primitive — check the actual Base UI documentation for the primitive in
question rather than assuming the pattern is identical across all of them.

## Token usage rules

- Zero hardcoded values. Every color, spacing, radius, shadow, and font
  value must resolve to a Tailwind class backed by `src/tokens/semantic.css`.
- Semantic tokens only — never reference a primitive token directly.
  `src/tokens/primitives.css` (raw `--primitives-*` scale values) and any
  `Primitives*`-prefixed export from `tokens.ts` are internal to the token
  pipeline, not a component-facing API; see `src/tokens/README.md`. A
  component always goes through the semantic alias, even when a primitive
  looks like it would "work" — semantic is the layer allowed to change
  independently of primitives (a rebrand, a new mode) without every
  component needing an update.
- If a value the design calls for doesn't exist as a token, stop and flag
  it rather than hardcoding it or approximating with a similar existing
  token — token gaps should surface, not get silently papered over.
- Never use Tailwind arbitrary values (`bg-[#123456]`, `p-[13px]`) — if you
  need a value only an arbitrary class could express, that's a sign a token
  is missing, not a reason to reach for the escape hatch.
- Narrow exception: a bracket value whose contents are entirely a `var(--...)`
  reference to a real **semantic** token (never `var(--primitives-...)`) —
  e.g. `border-[length:var(--spacing-small)]`,
  `grid-cols-[repeat(2,minmax(var(--spacing-giant),1fr))]` — is not a
  hardcoded value; nothing in it is a magic number, and it's traceable back
  to the token the same way a named utility (`p-small`) is. Reach for this
  only when Tailwind has no named utility that reads the right token for
  the CSS feature you need (e.g. `border-width` isn't spacing-scale-driven
  in Tailwind, and grid-template-columns has no scale at all) — never as a
  shortcut around an actual missing token, which still needs to be flagged.

## Icon usage rules

`lucide-react` is the icon source for the whole project — see
`AGENTS.md`'s "Icons" section for the full rule and reasoning. In
practice, for any component that needs an icon:

- `import { IconName } from "lucide-react"`, one named import per icon —
  never the default/namespace import.
- Size with a semantic Tailwind class on the icon (`size-relaxed`, etc.),
  same token rules as everything else in this doc — never Lucide's `size`
  prop, never an inline style.
- Let color inherit via `currentColor` (Lucide's default) from a `text-*`
  token class on the icon or its ancestor — don't pass a literal
  `color`/`stroke` value.
- `aria-hidden="true"` on a purely decorative icon (the common case:
  reinforcing a label that already says the same thing, like a trailing
  chevron); a standalone icon-only control needs `aria-label` instead —
  see "Accessibility baseline" below.
- Prefer the closest Lucide icon over hand-copying a Figma-exported SVG,
  even when Figma has its own custom glyph for it. Hand-inlined SVG is
  reserved for a genuine one-off brand asset (wordmark, brand mark), not
  a generic icon Lucide already has.

## Accessibility baseline

Every component must have, at minimum:

- Visible focus states on any focusable element (never `outline-none`
  without a replacement focus style).
- Correct semantic HTML element as the root where one exists (`<button>`
  for anything clickable and actionable, not a `<div onClick>`).
- Any component conveying state via color alone (e.g. an error state) also
  conveys it through text, icon, or ARIA attribute — not color only.
- For components built on Base UI primitives: don't override or strip any
  ARIA attributes the primitive sets — extend, don't replace.
- Run the Storybook a11y addon panel on every story before marking the
  component `in-review` complete; resolve any violations it flags before
  requesting human review.

## Storybook story conventions

- One `.stories.tsx` file per component, using Component Story Format 3
  (CSF3): a default export with `component`, `args`, and `argTypes`, and
  named exports per story.
- One named story per meaningfully distinct variant combination — not
  every mathematical combination of every prop, but enough that a human
  reviewer can see each variant, size, and state (including disabled,
  error, loading if applicable) without editing controls by hand.
- Wire every prop with a discrete set of values (variant, size) to
  Storybook `argTypes` controls so a reviewer can explore combinations
  live, not just view the fixed stories.
- Enable autodocs (`tags: ["autodocs"]`) on every component so Storybook
  generates a props table automatically — don't hand-write a separate props
  reference.

## Testing baseline

- One `.test.tsx` file per component, using Vitest + React Testing Library.
- At minimum, cover: the component renders without error for each variant;
  the correct classes/attributes are applied per variant and size prop;
  for interactive components, keyboard interaction (Tab reaches it, Enter/
  Space activates it, Escape closes it if applicable) and that `disabled`
  actually prevents interaction.
- Do not test Base UI's own internal behavior (focus trapping, portal
  rendering) — that's the primitive's responsibility, already tested
  upstream. Test that your component wires the primitive's props correctly
  and applies the right styling per state.

## Definition of done, before requesting human review

A component is ready for review in `docs/components.json` (status
`in-review`) only when all of the following are true:

- [ ] Matches the visual reference (Figma if it exists, else M3 Expressive
      reskinned with tokens) — no unexplained deviation.
- [ ] Zero hardcoded values; every value traces to a token.
- [ ] File structure matches the convention above exactly, including
      `README.md`.
- [ ] Full variant/size/state coverage exists as Storybook stories.
- [ ] Storybook a11y addon shows no violations.
- [ ] Test file exists and passes, covering the baseline above.
- [ ] `docs/components.json` entry added or updated, status set to
      `in-review` (never `stable` — only a human reviewer sets that, after
      checking the component in the Storybook playground).
- [ ] When a human marks the component `stable`: add its export line to
      `src/index.ts` in the same change. A `stable` component with no
      export line is not actually importable by `cabbin-app` — don't
      leave this as a follow-up step.
