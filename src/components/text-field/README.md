# TextField

A labelled single-line text input. Thin styled wrapper around Base UI's
[`Field`](https://base-ui.com/react/components/field) + `Input` — Base UI
owns the label association, `aria-describedby` wiring, and validity state;
this component owns the Cabbin styling and a small, opinionated prop
surface.

The props table is in Storybook autodocs — this file covers the
judgement calls.

## It does not validate

`TextField` is display-only for errors. Pass a message to `error` and it
renders in the invalid state; clear it and the field goes back to normal.
The *form* decides what's valid — in the app that's its zod schemas,
whose messages get passed down here. This keeps
validation rules in one place and out of the design system.

Native attributes still pass through (`required`, `type="email"`,
`pattern`, `maxLength`, …), so the browser's built-in validation works as
a backstop, but it's not what the UI relies on.

## Label, not placeholder

`label` is required and always visible. `placeholder` is for an example
of the expected format ("As on your ID"), never a substitute for
the label — placeholder text vanishes on focus and isn't reliably read by
assistive tech.

## Required by default, "(Optional)" is the marker

Cabbin forms are required-by-default. A **required** field shows **no
marker** — no asterisk. A field **without `required`** gets an
"(Optional)" suffix appended to its label (subdued). So the marked case
is the *optional* one, and you must pass `required` on every field the
user has to fill or the whole form reads as optional. `required` still
sets the native attribute for the browser and assistive tech.

(This replaces the earlier red-asterisk marker — flagged for review in
`docs/components.json`.)

## Password fields get a reveal toggle

Pass `type="password"` and the field renders a trailing show/hide button
(Material 3 pattern — an `Eye` / `EyeOff` icon that swaps the input
between masked and plain text). NIST SP 800-63B recommends letting people
see what they typed to cut entry errors.

- The button's accessible name flips between **"Show password"** and
  **"Hide password"** (no `aria-pressed` — the changing name is how
  password managers and screen readers expect this control to behave).
- It's `type="button"`, so it never submits the form, and it's disabled
  together with the field.
- While the field is focused and **Caps Lock** is on, a "Caps Lock is on"
  hint shows under the field (`role="status"`, so screen readers announce
  it). Detected from key events; cleared on blur.
- Still pass the right `autoComplete`: `current-password` on a sign-in
  form, `new-password` on set/reset. For a set/reset form, also render a
  hidden `<input autocomplete="username">` next to it (in the consuming
  app) so the password manager can associate the saved password with an
  account.
- **Consuming-app note:** the toggle's "Show password" name means
  `getByLabel(/password/i)` now matches two elements. Query the input as
  `getByLabel("Password", { exact: true })` or by `name`.

## Multiline

Pass `multiline` for a `<textarea>` instead of a single-line input (e.g.
the report dialog's notes field, Sprint 5) — still through Base UI's
`Field.Control` (via its own `render` prop), so label/description/error/
required wiring all keep working exactly as they do for the single-line
case. Fixed at 4 rows, no auto-grow. `ref` forwarding still assumes an
`<input>` element — no caller has needed a ref into the multiline case
yet; if one does, this needs revisiting. `Field.Control`'s exported type
isn't generic over the rendered element, so this path carries a narrow,
explicit `as any` at the one call site — a real Base UI type-surface
limitation (the primitive works fine with any Base UI-compatible input
component at runtime), not a shortcut around Cabbin's own rules.

## Error replaces description

When `error` is set, the `description` is hidden — one line of helper text
under the field at a time, and the error is the more urgent one. Don't
rely on the description staying visible during an error.

## Tokens

No Figma design exists for form fields, so Material 3 Expressive is the
visual baseline, reskinned with Cabbin tokens. The token gaps flagged at
first review were closed (Sprint 2 token pass):

- `field/background`, `field/border`, `field/border-focus`,
  `field/border-error`, `field/text-error` — dedicated `field/*` aliases.
- `radius/regular` (12px, primitive `radius/10` renamed to `radius/12`) — field corner radius.
- `opacity/disabled` (.6) — the disabled dim.
- `border-width/thin` (1px) — `border-thin`.
- `duration/fast` + `ease/standard` — the colour transition.

Two things stay as house patterns, not tokens: the field **height** is
`spacing/xxx-large` (48px), a deliberate reuse so fields and Button `md`
line up in a form; the **focus ring** is `ring-2` (Tailwind's `ring-*`
has no token-name form — 2px equals `border-width/thick`).
