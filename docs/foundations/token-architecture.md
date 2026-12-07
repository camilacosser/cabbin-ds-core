# Token architecture

See `principles.md` for *why* the Primitive/Semantic split exists. This
doc is about the concrete shape of it.

## Two collections, two jobs

- **Primitives** — the raw, fixed scale. `color.blue.500`, `spacing.16`,
  `radius.24`. Internal use only; nothing outside `src/tokens/primitives.css`
  should ever reference these directly.
- **Semantics** — role-based names aliased to Primitives.
  `color.interactive.primary`, `spacing.medium`, `radius.large`. This is
  the only layer components, and Tailwind classes, are allowed to touch.

Both collections currently have a single mode (no dark mode yet — see
`principles.md` on why that's deliberate).

## Naming conventions already established

- **Spacing**: primitives are a sparse numeric scale (0, 4, 8, 12, 16, 20,
  24, 32, 40, 48, 64px — note the gaps after 24, not evenly incremented,
  which forces deliberate choices over "just nudge it 2px" drift).
  Semantics use Figma's own scale names (`x-small` through `humongous`) —
  see the actual token file for the current full list.
- **Typography size**: Material 3's Large/Medium/Small convention (e.g.
  `display-large`, `display-small`), not context-based names like
  `display-desktop` — a token should describe *what it is*, never *where
  it's used*. Which size applies at which breakpoint is a component-level
  decision (Tailwind responsive prefixes: `text-display-sm md:text-display-lg`),
  not a token-level one.
- **Color**: role-based (`interactive.primary`, `surface.background`,
  `text.subdued`), not literal (`blue`, `dark-blue`) — the whole point is
  that the role can repoint to a different primitive later without the
  name changing.

## Tailwind v4 namespace mapping

Tailwind v4 only auto-generates utility classes (`bg-*`, `text-*`,
`rounded-*`, `leading-*`, etc.) for CSS variables whose name starts with
one of its reserved prefixes: `--color-*`, `--spacing-*`, `--radius-*`,
`--font-*` (family), `--text-*` (size), `--font-weight-*`, `--leading-*`
(line-height). Figma's own nesting (`Semantics.text.line-height.*`)
doesn't match these, so `scripts/prepare-tokens.js` remaps each Semantic
category onto Tailwind's real namespace during the build — see the
comment block at the top of that script for the exact mapping, and
`token-pipeline.md` for the full build mechanics. Primitives are
deliberately *not* remapped this way; they live under `:root`, not
`@theme`, specifically so they never accidentally generate a utility
class.

## What "tool-agnostic" actually means here, concretely

`tokens/source/tokens.json` is real W3C DTCG-format data with alias
references intact (`{Primitives.color.blue.500}`, not a flattened hex).
Nothing in that file has a Tailwind opinion. Every Tailwind-specific
decision — namespace names, CSS units, `@theme` vs `:root` — is confined
to the generated output in `src/tokens/`, produced fresh on every build.
A different consumer, or a future non-Tailwind styling approach, could
read the same source file without any of today's Tailwind logic getting
in the way.
