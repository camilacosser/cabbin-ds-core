# Token pipeline

## Source of truth

Figma Variables (two collections: Primitives, Semantics — Semantics
aliased to Primitives) are the source of truth. They're exported as a
single file, `tokens/source/tokens.json`, in real W3C DTCG format
(`$value`/`$type`, with alias references like `{Primitives.color.blue.500}`
preserved, not flattened).

This is the only file in `tokens/source/` — Style Dictionary reads
everything from it directly rather than a category-per-file split. Do not
hand-edit this file; if a token value is wrong, fix it in Figma and
re-export (see below).

## How to export from Figma

1. In Figma, open the file and select both variable collections
   (Primitives and Semantics).
2. Use a plugin that exports real DTCG-format JSON with alias references
   preserved (not flattened) — e.g. Design Token Exporter, DTCG Design
   Token Manager, or tokenhaus. Avoid plugins whose output format list is
   CSS/SASS/Less/Stylus/Tailwind — those skip the JSON layer entirely and
   break the tool-agnostic requirement (see `CLAUDE.md`).
3. Export with a single active mode per collection — we deliberately don't
   use Figma modes yet (see the modes discussion in project history: the
   Primitive/Semantic split is what makes adding a mode later cheap, so we
   don't need to pre-build one now).
4. Replace `tokens/source/tokens.json` with the new export.
5. Spot-check: open the file and confirm a Semantic color token still
   shows a `{...}` reference, not a flattened hex value. If aliases got
   resolved during export, the plugin's "preserve references" setting
   wasn't on — re-export with that corrected before using the file.

## Build

```
npm run tokens:build
```

This runs two steps, chained:

1. **`node scripts/prepare-tokens.js`** — reads `tokens/source/tokens.json`
   and writes a derived, build-ready copy to `tokens/_build/tokens.json`.
   Two things happen here, and only here:
   - **Units**: Figma's DTCG export has no unit info (spacing/radius/
     font-size are bare numbers; line-height is a percentage-like number).
     This adds real CSS units — `px` for dimensions, a unitless ratio for
     line-height (125 → 1.25), quotes around font-family names.
   - **Namespace remapping**: Tailwind v4 only auto-generates utility
     classes when a variable name starts with one of its reserved prefixes
     (`--color-*`, `--spacing-*`, `--radius-*`, `--font-*`, `--text-*`,
     `--font-weight-*`, `--leading-*`). Figma's `Semantics.text.size.*`
     structure would otherwise produce `--semantics-text-size-*`, which
     Tailwind doesn't recognize. This step remaps each Semantic category
     onto Tailwind's real namespace (`Semantics.text.size.*` → `text.*`,
     `Semantics.text.line-height.*` → `leading.*`, etc. — see the comment
     block at the top of `scripts/prepare-tokens.js` for the full mapping).
   - `tokens/_build/` is generated output, gitignored — never edit it by
     hand, and never treat it as a source file. It's safe to delete at any
     time; re-running `npm run tokens:build` regenerates it fresh.
2. **`style-dictionary build`** — reads `tokens/_build/tokens.json` and
   produces:
   - `src/tokens/semantic.css` — a Tailwind v4 `@theme` block. Semantic
     tokens are real `var(--primitives-...)` references to Primitives
     (via Style Dictionary's `outputReferences: true`), not duplicated
     values — this is what makes a future Primitive change (a rebrand, a
     new mode) propagate without touching every Semantic token by hand.
   - `src/tokens/tokens.ts` — typed TS constants, for any non-Tailwind
     consumer.

## A build warning you'll see every time — this is expected

When `primitives.css` builds, Style Dictionary prints a warning like
*"filtered out token references were found; output may be unexpected."*
This is expected, not a bug: `semantic.css`'s tokens reference primitive
values living in a different output file (`var(--primitives-...)`), and
Style Dictionary flags that a reference points outside the file it's
currently building. That cross-file reference is the entire point of the
split — ignore this specific warning. If `semantic.css` itself fails to
build, or a variable name referenced from `semantic.css` doesn't actually
exist anywhere in `primitives.css`, that's a real problem worth
investigating; the `primitives.css` warning alone is not.

## Why this keeps the DS tool-agnostic

`tokens/source/tokens.json` has zero framework opinion — it's just DTCG
data, readable by any tool that understands the spec. Every
framework-specific decision (Tailwind's exact namespace names, CSS units)
is confined to the derived `tokens/_build/` and `src/tokens/` output,
generated fresh each build. A future non-Tailwind consumer, or a different
build tool entirely, could read the same `tokens/source/tokens.json`
without any of today's Tailwind-specific logic getting in the way.

## Token editing workflow (adding or changing a token later)

1. A component build hits a value with no matching Semantic token → the
   agent stops and flags it (per `CLAUDE.md`) rather than inventing or
   hardcoding a value.
2. The decision is made in Figma, not in code — almost always a new
   Semantic alias pointing at an existing Primitive. Only add a new
   Primitive if the design genuinely calls for a value outside the
   existing scale.
3. Re-export the full token set (step-by-step above) — not a partial
   export.
4. Overwrite `tokens/source/tokens.json`, run `npm run tokens:build`,
   spot-check `src/tokens/semantic.css` for the new variable.
5. Only then does the component-building task resume.

### Figma backfill owed (Sprint 2, 2026-09-07)

`tokens/source/tokens.json` was **hand-edited directly** during the
Sprint 2 form-field token pass, at the user's explicit direction, to move
faster than the round-trip through Figma. These entries exist in the JSON
but **not yet in Figma Variables** — a full re-export from Figma would
drop them until they're added there:

- **Primitives**: `radius/12` (renamed from `radius/10`, value 10→12),
  `duration/{150,250,400}`, `easing/{standard,emphasized}`,
  `opacity/{8,12,60}`, `border-width/{1,2}`, `color/purple/800` (`#522461`).
- **Semantics**: `color/field/{background,border,border-focus,
  border-error,text-error}`, `radius/regular`, `spacing/regular`
  (→ `spacing/12`, for the PromptBanner icon↔text gap),
  `duration/{fast,normal,slow}`, `ease/{standard,emphasized}`,
  `opacity/{state-hover,state-pressed,disabled}`,
  `border-width/{thin,thick}`.
- **Re-pointed**: `color/interactive/link` now aliases
  `Primitives.color.purple.800` (was `Semantics.color.interactive.primary`,
  = `purple/900` `#260a2f`, which was near-indistinguishable from body
  text). Links across cabbin-app now render `#522461`.
- **Removed**: `radius/small`, `radius/x-small`, `radius/4` (superseded).

Also note the units `prepare-tokens.js` now adds beyond px: `duration/*`
→ `ms`, `opacity/*` → the authored percentage number `/ 100` (same trick
as line-height), and `Semantics.duration.*` remaps to Tailwind's
`transition-duration` namespace.

### Figma backfill owed (2026-09-14 — `shadow/elevation` rebuilt from real tokens)

Hand-edited again, at the user's explicit direction, to fix
`shadow/elevation`'s values and give it real semantic tokens to compose
from instead of hardcoded pixel/rgba literals:

- **Primitives**: `spacing/2` (value 2).
- **Semantics**: `spacing/tiny` (→ `spacing/2`), `color/neutral/shadow`
  (→ `Primitives.color.neutral.300`, `#e2e2e1`).
- **`shadow/elevation` values changed** — old: `0px 4.489px 33.67px 0px
  rgba(0,0,0,0.15)`. New: `offsetX` 0, `offsetY` **`spacing/tiny`**
  (2px), `blur` **`spacing/small`** (8px), `spread` 0, `color`
  **`color/neutral/shadow`** (`#e2e2e1`, opaque — no longer a
  black-with-alpha shadow). A visibly tighter, flatter, lighter shadow
  than before.
- **Removed**: `Primitives.shadow.elevation` (the old
  `Semantics.shadow.elevation` value lived there as one hardcoded
  literal object; now that the semantic token composes directly from
  `Semantics.spacing.tiny`/`Semantics.spacing.small`/
  `Semantics.color.neutral.shadow`, the primitive had nothing left
  referencing it).
- **`scripts/prepare-tokens.js` gained real capability, not just a data
  edit**: it previously only remapped a reference when a token's ENTIRE
  `$value` was one (`"$value": "{Semantics.spacing.small}"`). A
  composite token's `$value` is an object, so a reference nested inside
  one of ITS fields (`shadow.elevation.offsetY`) was silently passed
  through with its OLD, un-remapped dotted path — which Style Dictionary
  then can't resolve against the renamespaced `_build` output. Added
  `remapReferencesDeep()`, which walks a composite value's fields
  recursively and remaps any reference found at any depth, the same way
  top-level references already were. Confirmed in the built output:
  `--shadow-elevation: 0px var(--spacing-tiny) var(--spacing-small) 0px
  var(--color-neutral-shadow);` — a real, live token composition (change
  `spacing/tiny` later and `shadow/elevation` moves with it), not four
  numbers baked in and hoping they stay in sync.

These 3 new/changed tokens exist in the JSON but not yet in Figma
Variables — a full re-export from Figma would drop them (and revert
`shadow/elevation` to its old hardcoded values) until they're added
there.

### Figma backfill owed (2026-09-14 — `color/neutral/outline`)

Hand-added, at the user's explicit direction: **Semantics**
`color/neutral/outline` (→ `Primitives.color.neutral.100`, `#f4f6f8`) —
a new sibling in the `color/neutral/*` group `color/neutral/shadow`
already lives in (see the entry directly above). No Primitive needed
this time — `neutral/100` already existed. Not wired into any component
yet; exists as a real, build-verified token
(`--color-neutral-outline: var(--primitives-color-neutral-100);` in
`src/tokens/semantic.css`, `text-neutral-outline`/`bg-neutral-outline`/
`border-neutral-outline` etc. all real Tailwind utilities now) ready for
whichever component needs an outline color next, rather than that
component inventing one inline. Not yet in Figma Variables — flag this
alongside the entry above whenever that backfill happens.

### Figma backfill owed (2026-09-19 — `spacing/gargantuan`, 690px)

Hand-added, at the user's explicit direction and not sourced from
Figma at all (unlike every other entry in this section) — a direct
product requirement: "the layout, including the profile card, should
expand to maximum 690 width on desktop." New Primitive
`Primitives.spacing.690` (690) → new Semantic
`Semantics.spacing.gargantuan` (`--spacing-gargantuan`, Tailwind
`max-w-gargantuan`/`w-gargantuan`/etc.), continuing the existing
size-escalation naming ladder (`humongous`(64) → `giant`(160) →
`colossal`(350) → `gargantuan`(690)) rather than a one-off arbitrary
value on the page. Used by the app's profile page for the
page content column's `max-w-*` (previously `max-w-colossal`, 350px —
far too narrow for the redesigned card). Not yet in Figma Variables —
flag this alongside the other backfills above whenever that happens.

### Figma backfill owed (2026-09-19 — `spacing/massive`, 256px)

Unlike `gargantuan` above, this one IS a direct Figma read — the "Edit
Photo" bottom sheet's photo-preview circle (node 316:10032) is 256px in
diameter, sitting between `giant` (160) and `colossal` (350) with no
existing token matching it. New Primitive `Primitives.spacing.256`
(256) → new Semantic `Semantics.spacing.massive` (`--spacing-massive`,
Tailwind `size-massive`/`w-massive`/etc.), inserted into the existing
size-escalation ladder between `giant` and `colossal` rather than an
arbitrary value on the page. Used by the product app for a circular photo-preview mask inside
`BottomSheet`. Not yet in Figma Variables — flag this alongside the
other backfills above whenever that happens.

### Figma backfill owed (2026-09-19 — `spacing/vast`, 200px)

Like `gargantuan`, NOT a Figma read — a direct product requirement
("use a max width for both buttons: 200"), for `ButtonGroup`'s own
per-button max-width cap. New Primitive `Primitives.spacing.200` (200)
→ new Semantic `Semantics.spacing.vast` (`--spacing-vast`), inserted
into the size-escalation ladder between `giant` (160) and `massive`
(256). Used by `ButtonGroup.tsx` via an inline `style` (not a
`max-w-vast` className — see that component's own README for why a
class can't be trusted to win here). Not yet in Figma Variables — flag
this alongside the other backfills above whenever that happens.

### Figma backfill owed (2026-09-19 — `spacing/grand`, 312px)

Like `gargantuan`/`vast`, NOT a Figma read — a direct product
requirement ("make it 312 width") for `NavHeader`'s hamburger-menu
popup, fixing its width instead of Base UI's default "as wide as the
longest item" sizing. New Primitive `Primitives.spacing.312` (312) →
new Semantic `Semantics.spacing.grand` (`--spacing-grand`, Tailwind
`w-grand`), inserted into the size-escalation ladder between `massive`
(256) and `colossal` (350). Used by `NavHeader.tsx`'s `Menu.Popup`. Not
yet in Figma Variables — flag this alongside the other backfills above
whenever that happens.

## A real gotcha: `gap-x-small` silently resolves to the WRONG value in a flex row

Found and fixed 2026-09-18, in `RequestCard`, `PersonSummary`, and
`PhotoCarousel`. This spacing scale has a token literally named
`x-small` (`spacing/x-small`, 4px — see the scale in `semantic.css`).
That name collides with Tailwind v4's own `gap-x-*`/`gap-y-*` utility
convention, which auto-generates axis-specific gap utilities by treating
any leading `x-`/`y-` in the remainder as an axis selector rather than
part of the token name. The result: Tailwind emits **two** CSS rules for
the identical class name `gap-x-small`:

```css
.gap-x-small { gap: var(--spacing-x-small); }          /* the intended one — 4px, both axes */
.gap-x-small { column-gap: var(--spacing-small); }      /* axis "x" + token "small" — 8px */
```

Both rules target the exact same selector, so ordinary CSS cascade
(later rule wins for the property it sets) decides the outcome: in a
flex **row** context (no `flex-col`), the second rule's `column-gap:
8px` overrides the first rule's `gap` shorthand for that one property,
so the element renders **8px**, not the intended **4px** —
`row-gap` stays correct (4px, from the first rule, untouched by the
second) but is irrelevant in a single-line flex row. This is why the
bug is invisible in every `flex-col` usage of `gap-x-small` elsewhere in
this DS (`Dialog`, `HotCard`, `NavHeader`, `SafetyPoint`,
`SectionHeader`, `Toast`, `RequestCard`'s own eyebrow-to-title gap) —
there, `row-gap` is what's visually operative, and it's never touched by
the second rule.

**Correction, 2026-09-19 — this ALSO affects `x-large`.** The original
version of this entry claimed `x-small` was the only collision; that was
wrong — `spacing/x-large` (32px) is EQUALLY a real, independently-valid
token name, so `gap-x-large` has the identical ambiguity (`gap:
var(--spacing-x-large)` = 32px vs. `column-gap: var(--spacing-large)` =
28px). Found while building `Stat` (a new component, same day) — its own
Storybook story would have used `gap-x-large` in a flex row and hit this
exact bug had it not been caught first. Audited both repos for every
existing `gap-x-large` usage: all 6 (cabbin-app's landing page ×4,
`SiteFooter`, `TerminalScreen`) are `flex-col`, genuinely unaffected —
no real bug found there, unlike `x-small`'s three real hits. **The full
current list of spacing-scale names that begin with `x-` or `y-` and are
therefore at risk in a flex ROW/no-wrap context**: `x-small` (4px) and
`x-large` (32px) — no other token name in the scale starts with `x-`/
`y-` today. Same fix either way: the `gap-[length:var(--spacing-...)]`
bracket form, never the plain `gap-x-<size>` class, whenever the
INTENDED reading is "the token named x-small/x-large as a whole," not
"axis x, size small/large" — check which one a new `gap-x-*` use
actually means before shipping it.

**The fix, applied at each of the three affected call sites**: replace
`gap-x-small` with `gap-[length:var(--spacing-x-small)]` — the
`component-authoring.md` "narrow exception" bracket form (a bracket
value whose contents are entirely a real semantic-token `var()`), which
generates a single, unambiguous class name Tailwind can't also generate
a colliding axis-specific version of. Confirmed live before/after: the
affected elements' computed `columnGap` measured 8px before the fix,
4px after.

**Not fixed**: the correctly-working `flex-col` usages listed above —
changing those isn't fixing a bug (they already render 4px correctly
via `row-gap`), so touching them would be unrequested scope, not a
correctness fix. If a genuinely clean, systemic resolution is wanted
later (e.g. renaming the token, or auditing every `gap-x-small`/
`gap-y-*` use up front rather than only the ones that happen to render
wrong), that's a deliberate follow-up decision, not implied by this
entry.
