# SettingRow

One row of a settings screen (Account settings, Figma node 325:10317). It
covers the three shapes that page repeats:

- **Field row** — `title` + `value` (+ `actionLabel`): a small subdued label
  over the current value, with an "Edit" action bottom-aligned to the value.
- **Title row** — `title` (+ `description`, `strong`, `actionLabel`):
  e.g. Password with an "Update" action.
- **Chevron row** — `chevron`: the whole row is the button/link, trailing
  chevron, for rows that lead somewhere (Cookie preferences, Delete my
  account).

For an on/off setting use `Toggle`, not a row with an action.

## Values arrive formatted and masked

The row shows exactly the string it's given. Masking an email, hiding a
staff number, or turning a code into a label is the caller's job — keep
private data out of the DOM unless the screen means to show it.

## Actions

`actionLabel` and `chevron` are mutually exclusive (a chevron row is
already one big tap target). Use `render={<Link href="…" />}` for
navigation, `onAction` for an in-place action. The action button's
accessible name is "Edit airline" (visible word first), because a page with
five "Edit" links would otherwise be five identical, unusable names.

## `disabled` = pending, not loading

`disabled` dims the action and removes it from interaction and the tab
order. It exists for actions Figma shows that the product hasn't built yet,
so the row can ship honestly instead of with a link that goes nowhere. Don't
reuse it as a busy state.

## Known deviations

- Chevron rows use `ChevronRight`, not Figma's placeholder "X" glyph (on
  request).
- Figma's own row-to-row gap is 20px, which has no token; the surrounding
  `SettingsSection` snaps it to `relaxed` (24px).
