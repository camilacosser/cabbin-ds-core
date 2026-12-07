# SectionHeader

An eyebrow + title pair, used at the top of a landing-page section
("WHAT PEOPLE ARE BRINGING" / "INSIDER FINDS"). Built after noticing the
same eyebrow/title pattern repeated across three sections in Figma (Insider
Finds, How It Works, Safety) with only the text color differing — one
component with a `tone` prop, not three near-duplicates.

## Choosing a tone

`onLight` (default) for the light sections; `onDark` for a section on a
dark background (the "You're safe in the cabbin" section). Figma
recolors only the wrapping frame, never the eyebrow/title text nodes
themselves — this component works the same way: `tone` sets a color on the
root, both lines inherit it via `currentColor`.

## Title as a node, not just a string

`title` accepts anything renderable, not only a string — the "cabbin"
usage colors one word differently
(`title={<>You're safe in the <span className="text-brand-two">cabbin</span></>}`).
For a plain single-color title, just pass a string.

## Behavior notes

- Pass `eyebrow` in normal casing ("What people are bringing") — the
  component applies `uppercase` itself. Figma's own text nodes aren't
  literally all-caps either (the visual caps come from the design, not the
  source string), so hardcoding caps into the string would double up if a
  future style changed the transform.
- The gap between eyebrow and title is `gap-x-small` (4px, per Figma); the
  title's own line-height is `leading-none` (100%) — both per a Figma
  update partway through this DS's build (the title used to be
  `leading-tight`/80%, the gap `gap-small`/8px).

## The `leading-none` token

Figma's title line-height (100%, ratio 1.0) didn't match any of the DS's
three line-height tokens (`tight` 0.8, `normal` 1.25, `relaxed` 1.6 at the
time). Rather than add a fourth primitive, the existing three-rung ladder
was shifted down to make room: primitive `125`→`100` (now 1.0),
`160`→`125` (now 1.25) — same primitive count as before, just re-centered.
`Semantics.text.line-height.relaxed` referenced primitive `160` by name,
which no longer exists post-shift; per explicit direction, it was
repointed to `125` instead of kept distinct — `relaxed` and `normal` are
now numerically identical (both 1.25), on purpose, rather than adding a
value back in just to keep them apart. Nothing in the DS currently uses
`leading-relaxed`, so this had no visible effect on any existing
component.
