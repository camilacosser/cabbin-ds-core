# Chip

A small pill for a single short label — built for short
tag rows on cards and detail pages.

## Usage

One `<Chip>` per tag; the caller lays several out in a wrapping flex row
(see the `Row` story) — Chip itself has no opinion on layout between
multiple instances, same as every other component's `className`-only
layout contract.

## Not built as a toggle/filter control

Material 3's chip family includes interactive variants (filter chips,
input chips with a remove action). Nothing in product-spec.md calls for
that yet — this is a static label only. If a future screen needs a
selectable/removable chip, that's a real second variant to design then,
not something to speculatively build in now.

## Known deviations (pending review)

No Figma reference this sprint (session-wide OAuth gap) — built to
Material 3 Expressive's "Assist chip" as the structural baseline,
reskinned entirely with this DS's tokens (`surface-background-overlay`
background, `text-subdued` text, `radius-large`). Needs a Figma
reconciliation pass once access is restored.
