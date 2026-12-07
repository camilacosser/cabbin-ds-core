# Toggle

A labelled on/off switch for a setting that applies immediately (Account
settings' notification rows, Figma nodes 341:699/341:713). Built on Base
UI's `Switch` — role, Space-to-flip, form value, and label association come
from the primitive.

## Switch vs. checkbox

Use a Toggle when flipping it takes effect right away (a preference). Use
a checkbox when the value is only submitted later with a form.

## States (Material 3)

Off, on, hover (8% state layer), pressed (12%), focus-visible ring, locked
on, locked off. The state layer and focus ring reuse the same
`opacity-state-hover` / `opacity-state-pressed` tokens and ring as `Button`.

## Locked

`locked` means "this is fixed, and here's its value" — e.g. account-activity
emails you can't opt out of (locked on), or a channel that isn't available
yet (locked off). It maps to Base UI's `readOnly`, **not** `disabled`: a
locked toggle stays in the tab order and a screen reader announces its
state and that it's read-only, so the user learns the setting exists and
what it's set to. Don't use `locked` as a loading state — use controlled
`checked` and ignore changes in your handler instead.

## Label

`label` is required and visible, left of the switch; the whole row is one
`<label>`, so clicking the text flips the switch and it is the switch's
accessible name. There is no icon-only variant.

## Check icon

A Lucide `Check` sits in the thumb when on (Figma's own placeholder glyph
was a close "X"; a checkmark was requested instead).

## Known deviations

- Thumb is 28px in both states, per Figma — M3's own off-state handle is
  smaller and grows when on or pressed.
- The hover/pressed layer is a 40px circle in the track's dark colour, so it
  overflows the 32px track by 4px top and bottom, like M3's.
- Locked uses `opacity-disabled` over the normal colours rather than M3's
  dedicated disabled colour roles; no such tokens exist.
