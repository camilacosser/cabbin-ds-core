# Material 3, Base UI, and tokens — how they combine

Three different inputs, three different jobs, in every component build.
None of them substitute for each other.

| Layer | Answers | Never answers |
|---|---|---|
| Figma design, or Material 3 Expressive as fallback | What should this look like? What states/variants exist? What's the interaction *feel* (motion, layout)? | Whether the keyboard/focus/ARIA behavior is actually correct |
| Base UI | Is the interaction behavior actually correct — focus trapping, keyboard nav, dismissal, portal rendering, ARIA wiring? | What anything looks like |
| This DS's tokens + Tailwind | What are the actual color/spacing/radius/type values? | Structure, behavior, or interaction logic |

## A worked example: building a confirmation modal with no Figma design

1. **Visual reference resolution** (per `component-authoring.md`): no
   Figma design exists for this specific modal → fall back to Material 3
   Expressive's dialog pattern as the structural/behavioral baseline.
2. **Behavioral correctness**: build on Base UI's Dialog primitive rather
   than hand-rolling focus trapping and Escape-to-close. Getting this
   right by hand is exactly the kind of thing that looks fine in a quick
   test and breaks for a keyboard-only or screen-reader user later.
3. **Visual styling**: every color, spacing, radius, and type value on top
   of Base UI's unstyled Dialog comes from `src/tokens/semantic.css` — the
   modal should look like Cabbin, not like unstyled Base UI or a literal
   M3 mockup.
4. **What ships**: a component whose *feel* is M3-informed, whose
   *correctness* is Base UI-backed, and whose *appearance* is 100%
   Cabbin's own tokens — with none of the three layers' defaults leaking
   through unstyled or unmodified.

## Why this division matters more than it might seem

Skipping any one layer produces a specific, predictable failure:

- Skip the Figma/M3 reference → the component might work, but won't match
  the rest of the product's design language.
- Skip Base UI, hand-roll the behavior → it'll likely work in the obvious
  case and fail in a way that's expensive to debug later (a screen reader
  user can't dismiss it, focus escapes the modal, etc.).
- Skip tokens, hardcode values → the component silently drifts from the
  DS the moment a Primitive or Semantic value changes elsewhere.

Each layer is handling the part it's actually good at. None of them are
optional shortcuts for each other.
