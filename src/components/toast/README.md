# Toast

A queued, auto-dismissing confirmation message ("Profile updated.",
"Report submitted.") — first used for saving a profile photo and
submitting a report.

## Usage: a Provider + a hook, not a drop-in component

Unlike every other component in this DS, Toast isn't something you place
inline where a message should appear — a toast can be triggered from
anywhere (a form's submit handler, a background sync) and needs to
render in one consistent place (a fixed corner of the viewport), so it's
shaped like the rest of the ecosystem's toast systems:

1. Mount `<ToastProvider>` **once**, near the root of the app (cabbin-app
   wraps its root layout with it).
2. Anywhere under it, call `useToast().add({ title, description?, type? })`
   to queue one. `useToast` is Base UI's own `useToastManager` re-exported
   as-is — it already returns the right shape (`toasts`, `add`, `close`,
   `update`, `promise`); this DS doesn't wrap it in a second API.

## Types

`type: "error"` renders a negative-tone icon; anything else (including
omitted) renders the success icon. No `warning`/`info` variant yet — add
one when a real call site needs it, not speculatively.

## Toast stacking is Base UI's behavior, not ours

Multiple toasts collapse into a stack at rest, with only the front
toast's close control exposed to the accessibility tree — hovering (or
focusing) the viewport expands the stack and exposes each one's close
button. This is Base UI's own `Toast` primitive behavior; per this DS's
own Base-UI rule, that correctness isn't re-implemented or overridden
here, only styled.

## Known deviations (pending review)

No Figma reference this sprint (session-wide OAuth gap) — Material 3
Expressive's Snackbar is the structural/visual baseline, reskinned with
this DS's tokens. The enter/exit transition uses literal duration/easing
tokens (`duration-normal`/`ease-standard`) driven off Base UI's own
`data-[starting-style]`/`data-[ending-style]` attributes — no dedicated
"toast motion" token exists, same class of gap as Marquee's `@keyframes`.
