# ButtonGroup

A primary + tertiary action pair, laid out in a row — built 2026-09-19
for the "Edit photo" bottom sheet's footer (Figma node 316:10032:
tertiary "Cancel" + primary "Use this photo"). This DS's *original*
first-planned component (see `docs/components.json`'s history — the
registry's very first entry started life named `ButtonGroup` before
being genericized to a placeholder while nothing real existed yet).

## Usage

```tsx
<ButtonGroup
  tertiary={<Button variant="tertiary" onClick={onCancel}>Cancel</Button>}
  primary={<Button variant="primary" loading={busy} onClick={onSave}>Use this photo</Button>}
/>
```

Pass two already-configured `<Button>` elements — `ButtonGroup` doesn't
re-expose `onClick`/`loading`/`disabled`/`render`/etc. as its own props;
it owns exactly one thing: **where each button sits, and how wide it's
allowed to get.**

## The layout: anchored to opposite margins, each capped at `spacing/vast` (200px)

Root is `justify-between`, `w-full` — `tertiary` renders flush against
the row's left margin, `primary` flush against the right margin,
whatever space is left between them stays empty. Both are capped at a
max-width of `spacing/vast` (200px, a token added for this — not a
Figma read, a direct product requirement) rather than either one
growing to fill the remaining space. On request, replacing an earlier
version where `primary` used `flex-1` to absorb all leftover width.

**The cap is applied via an inline `style` (`maxWidth: var(--spacing-vast)`),
not a `max-w-vast` className.** `Button`'s own base classes already
carry `max-w-colossal` (350px) unconditionally — a className added here
can't reliably beat an existing same-specificity utility already on the
element (the exact class of bug this DS keeps re-finding: `TextField`'s
height, `HotCard`'s width, `BottomSheet`'s close button before this
round). An inline style always wins over any class, guaranteed, so this
is the one place in this DS that reaches for `style` over `className`
on purpose — see `ButtonGroup.tsx`'s own comment.

## The split — why asymmetric anchoring, not a 50/50 fill

Figma's reference frame shows the two buttons summing to an exact
50/50 split, but only the primary button is explicitly set to fill
remaining space (`flex-[1_0_0]`) in the underlying layout data — the
tertiary's matching width reads as a coincidence of that one frame
width, not a deliberate rule (its own component definition's padding
values don't reconcile with a fixed 167px either). Confirmed with the
user: instead of a 50/50 fill (or the earlier flex-1-on-primary
approach), each button anchors to its own margin at a shared, capped
max-width — keeps both actions visually restrained regardless of how
wide the sheet gets, rather than letting the primary balloon to fill
whatever's left.

## A real overflow bug, fixed at the source (Button's own padding)

Worth knowing even though it's no longer this component's concern:
`Button`'s `md` size used to have `px-humongous` (64px/side) padding —
calibrated for a standalone full-width CTA. In an earlier version of
this row (before the anchored/capped layout above), that caused a real,
live overflow at a 375px viewport. Fixed at the source, in `Button.tsx`
itself (`px-humongous` → `px-medium`) — see that component's own
comment for the full story and the (checked, effectively none)
consequences for every other `md` button in the product. `ButtonGroup`
does not touch `size` at all.

## Not built as a general N-button layout

Exactly two slots, one primary and one tertiary — matching the one real
usage so far. If a future screen needs three actions, or two of the
same variant, that's a different component to design then, not
something to generalize this one into speculatively.
