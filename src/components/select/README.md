# Select

A labelled dropdown for choosing one option from a short list. Thin
styled wrapper around Base UI's
[`Select`](https://base-ui.com/react/components/select), composed with
`Field` for the label / description / error, matching `TextField`.

The props table is in Storybook autodocs — this file covers the
judgement calls.

## When to use it

For a **short, known** set of choices (2–8) where the user picks exactly
one — airline, "how did you hear about us?". For a free-form value use
`TextField`; for a long searchable list you'd want a combobox (not built
yet — flag it).

The trigger deliberately looks like a `TextField` input so a form reads
as one consistent set of controls.

## It does not validate

Like `TextField`: pass a message to `error` to show the invalid state,
clear it to go back. The form owns validation (e.g. zod schemas in the app).

## `items` and values

`items` is `{ label, value }[]`. `value` is what the form submits and
what `onValueChange` reports; `label` is what the user sees, in the
trigger and the list. Keep `value` stable (it's the stored token —
e.g. `"word_of_mouth"`) and put display text in `label`.

`onValueChange` is normalised to `(value: string) => void` — Base UI's
own callback also passes an event-details object, which this wrapper
drops.

## Required by default, "(Optional)" is the marker

Same convention as `TextField`: a **required** field shows no marker; a
field **without `required`** gets a subdued "(Optional)" label suffix.
Pass `required` on every field the user must answer. (Replaces the earlier
asterisk — flagged for review in `docs/components.json`.)

## Defaulting a value

Pass `defaultValue` (uncontrolled) — e.g. to start a field on the
most common answer. Use `value` +
`onValueChange` only if the form needs to control it.

## Behavior notes

- The popup **locks page scroll while open** (Base UI's default modal
  behaviour). Fine for a form; keep in mind if a Select ever sits in a
  scrollable panel.
- **Nesting inside another popup that has its own z-index (e.g. `Dialog`,
  `z-50`): already handled, no caller action needed.** A report
  form composes this `Select` inside a `Dialog` — the
  popup's `Positioner` has an explicit `z-[60]` for exactly this reason.
  First diagnosis of this bug (Base UI focus-trap conflict, "fix" with
  `modal={false}` on both components) was **wrong** — a real-browser
  Playwright trace showed the click landing on the `Dialog`'s own content
  underneath ("element intercepts pointer events"), not a hang in Base
  UI's interaction logic at all. Root cause: the Positioner is
  `position: fixed` with no z-index of its own, so nested inside any
  ancestor that has an explicit z-index higher than "auto" (0), it
  painted BEHIND that ancestor. `z-[60]` beats `Dialog`'s `z-50`; bump it
  further if a future popup ever needs to sit above `Select` too. No
  `modal` prop exists on this component — Base UI's own default
  (`true`) is correct in every composition once the stacking is right.
- Opening, keyboard navigation (type-ahead, arrows, Home/End), and
  selection are Base UI's — they aren't re-tested here (jsdom can't run
  them reliably); cabbin-app's Playwright e2e covers them in a real
  browser.
- `className` is layout-only, on the field wrapper.

## Tokens

Same `field/*` tokens as `TextField` (see its README) — the trigger and
popup use `field/background`, `field/border`, `field/border-focus`,
`field/border-error`, `radius/regular`, `opacity/disabled`,
`border-width/thin`, and `duration/fast` + `ease/standard`.

What stays a house pattern rather than a token:

- **Highlighted option** background is `surface/background-overlay` — a
  real semantic token, reused; the DS has no purpose-built
  interaction-state colour.
- **Chevron rotation** is `transition-transform` / `rotate-180` —
  transform utilities, not design values (same as Marquee's translate).
  Its *timing* does use `duration/fast` + `ease/standard`.
- Popup min-width tracks the trigger via Base UI's `--anchor-width`
  positioning var (runtime-computed, not a token — same category as
  `min-h-dvh`).
- Trigger **height** `spacing/xxx-large` (48px) and the **focus ring**
  `ring-2` — same reasoning as TextField.
