# Dialog

A generic modal — title, optional description, a close button, and a
`children` slot for whatever the caller composes inside. First built for a
report form (`Select` + `TextField multiline` + `Button`), but
deliberately generic — no flow-specific copy or logic lives here.

## Compound component, same shape as Menu/Toast

`Dialog.Root` (state), `Dialog.Trigger` (opens it), `Dialog.Popup` (title
+ description + your content), `Dialog.Close` (a styled close control you
can also place inside your own content, e.g. a "Cancel" button). The
caller owns open state (controlled via `Root`'s `open`/`onOpenChange`, or
leave it uncontrolled) and all form logic — this component owns styling
and Base UI's dialog behavior (focus trap, Escape-to-close, backdrop
click, ARIA role/labelling), not re-implemented here per this DS's own
Base UI rule.

## Testing note: the dialog is not opened in unit tests

Same conclusion already reached for `Select`'s and `NavHeader`'s own Base
UI popups — opening this dialog under jsdom + `user-event` was measured
(on `NavHeader`'s `Menu`, a comparable portal-based primitive) to hang the
test process for 10+ minutes. `Dialog.test.tsx` only covers the closed
state and the trigger; the real open → fill → submit → close round trip
is covered by cabbin-app's Playwright e2e in a real browser.

## Known deviations (pending review)

No Figma reference this sprint (session-wide OAuth gap) — Material 3
Expressive's dialog baseline, reskinned with this DS's tokens. Enter/exit
transition uses literal `duration-normal`/`ease-standard` off Base UI's
own `data-[starting-style]`/`data-[ending-style]` attributes — same
"no dedicated motion token" gap as `Toast`/`Marquee`. Needs a Figma
reconciliation pass once access is restored.

The close (X) control now composes `IconButton` (was a hand-styled icon
with no button-shaped container) — a real visual change, flagged for
review; see `IconButton`'s own README "Known deviations".
