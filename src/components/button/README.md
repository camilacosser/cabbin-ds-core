# Button

Triggers an action, or navigates when rendered as a link. Thin styled
wrapper around Base UI's [`Button`](https://base-ui.com/react/components/button) —
Base UI owns the focus/keyboard/disabled behavior, this component owns only
the Cabbin styling.

The props table, variant list, and defaults are in Storybook autodocs — this
file covers the judgement calls that aren't obvious from the types.

## Choosing a variant

- **`primary`** — the single most important action on a view (filled accent).
  Use one per view where possible.
- **`secondary`** — a competing action of lower importance shown alongside a
  primary (filled, lighter). Not used on the landing page; included so the
  set is complete.
- **`tertiary`** — a low-emphasis action with no visible container, just an
  underlined label. Reads as a link styled at button size. Use it for a
  **short, standalone** auxiliary action ("Use a different code", "Maybe
  later", "Skip"), not as a quieter primary.
  - A tertiary button is still a *button-sized* control. An auxiliary
    action phrased as running prose — "Have an invite code? **Sign up**",
    "Already a member? **Log in**" — is an inline text-plus-link, not a
    tertiary button; that pattern lives in the consuming app (see
    cabbin-app's `docs/ui-patterns.md`).
  - On a **success / confirmation screen** where the one way forward is
    itself the main action ("Back to home"), that's `primary`, not
    tertiary — there's no higher-emphasis action competing with it.

## Choosing a size

- **`md`** is the default. Use it everywhere unless space is genuinely
  constrained.
- **`sm`** is for dense contexts only — a page header, a compact toolbar. It
  is the same height as other `sm` controls, so don't mix `sm` and `md`
  buttons in the same row.

## Rendering as a link

For actions that navigate, pass `render` and set `nativeButton={false}` so
the real element is an `<a>` (or a framework `Link`) while Base UI keeps the
button interaction semantics:

```tsx
<Button render={<Link href="/signup" />} nativeButton={false}>
  Join with invite code
</Button>
```

Without `nativeButton={false}` Base UI will warn that a non-`<button>` was
rendered in native mode.

## Interaction states

- **Hover / press** use a Material 3 "state layer": an on-color scrim over
  the fill, rising from 0 to `opacity/state-hover` (8%) on hover and
  `opacity/state-pressed` (12%) while pressed. It's a `::before` element,
  so it works identically for every variant (including `tertiary`, whose
  only resting affordance is the label).
- **Focus** shows a 2px ring in `interactive/primary` offset from the
  control, on keyboard focus only (`focus-visible`). `ring-2` is the
  house pattern (Tailwind's `ring-*` has no token-name form; 2px equals
  `border-width/thick`).
- Colour transitions use `duration/fast` + `ease/standard`.

## Width

Every button has a built-in `max-w-colossal` (350px) cap — Figma bakes a
max-width directly into the button components, not just one page's
composition, so it's part of the component, not something each call site
needs to remember. A `className="w-full"` button (the common
full-bleed-on-mobile pattern) fills its container up to that cap, then
stops growing on a wide viewport.

The component doesn't set its own alignment once that cap binds — no
`self-center`/`self-start` baked in. Flex's own default (`stretch`, which
falls back to flex-start positioning once an item can't actually stretch
past its own max-width) leaves a capped `w-full` button flush with the
start edge of its container. If a specific usage wants it centered
instead, that's a layout call for the caller to make via `className`
(`self-center`), same as any other layout decision.

## Loading

`loading` is for when the button *itself* kicked off an async action —
a form submitting, a mutation in flight. It shows a leading spinner,
keeps the label visible and in the accessibility tree, sets `aria-busy`,
and blocks activation (it implies `disabled` for the duration, so the
button also dims). `trailingIcon` is hidden while loading. The spinner
respects `prefers-reduced-motion` (no spin).

Don't use `loading` for "this whole page is loading" — that's the page's
concern, not the button's. And keep the label meaningful ("Submitting…"),
not blank.

## Behavior notes

- `type="button"` is applied automatically in native mode — pass
  `type="submit"` explicitly for a form submit button.
- `disabled` blocks click and keyboard activation (Base UI), and dims the
  button. When rendered as a link, Base UI applies `aria-disabled` and
  `data-disabled` rather than the `disabled` attribute (which `<a>` ignores).
- `trailingIcon` is decorative (`aria-hidden`). The label must still fully
  describe the action — don't rely on the icon to convey meaning.
- `className` is appended to the root for **layout only** (margin, width,
  flex placement). Don't use it to restyle colors, padding, or radius — add
  a variant or size instead.

## Known deviations (pending review)

- **Loading spinner** uses Tailwind's built-in `animate-spin` (its own
  keyframes + a literal 1s loop). The DS's `duration/*` tokens are
  150–400ms — for micro-transitions, not a continuous spinner loop — so a
  spin-specific keyframe/duration would be a new addition if wanted.
- **Disabled / hover / press / transitions** now use tokens
  (`opacity/disabled`, `opacity/state-hover`, `opacity/state-pressed`,
  `duration/fast`, `ease/standard`) — the earlier deviations are closed.

See `docs/components.json` for the full list a reviewer should weigh in on.

## Fonts

The label uses `--font-content` (Inter). The DS ships no font files —
Storybook loads Inter + Host Grotesk from Google Fonts
(`.storybook/preview-head.html`); cabbin-app loads them via `next/font`.
The font tokens carry a `system-ui, sans-serif` fallback so text never
drops to a serif.
