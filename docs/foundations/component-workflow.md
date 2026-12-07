# The component workflow

`AGENTS.md` and `component-authoring.md` give the mechanical steps. This
doc is the connective reasoning — why the loop is shaped the way it is.

## The loop

```
check registry (components.json)
  │
  ├─ exists → reuse, or extend with a new prop/variant
  │
  └─ missing → resolve visual reference
                 │
                 ├─ Figma design exists → match it exactly
                 └─ no Figma design → Material 3 Expressive, reskinned
                                       entirely with this DS's tokens
              → build to component-authoring.md's spec
              → full Storybook variant/state coverage
              → Definition of Done checklist
              → status: in-review
              → HUMAN reviews in Storybook
              → status: stable
              → cabbin-app can now import it
```

## Why there's no hand-built "reference" component

The original plan was to hand-build one component carefully, then have an
agent copy its patterns for everything after. That was reconsidered
deliberately: hand-building one component *outside* the AI-driven workflow
means the DS's very first component doesn't actually test the workflow —
any gap in `component-authoring.md` wouldn't surface until the *second*
component. Every component, including the first, goes through the
identical loop. The doc is a working draft precisely because of this — it
hasn't been proven against a real build yet, and the first one through the
loop is expected to surface rough edges worth patching.

## Why Figma takes priority over Material 3

Material 3 Expressive is a fallback, not a default. If a Figma design
exists for a component, it's a real, intentional design decision someone
made — matching it exactly is not optional just because M3 would be
faster to reference. M3 only enters the picture when no such decision
exists yet, as a starting structural/behavioral baseline that then gets
completely reskinned with this DS's tokens — no M3 default color,
spacing, or type value should survive into the final component.

## Why the review gate can't be automated

An agent can verify mechanical things — does it match the reference, are
there zero hardcoded values, does Storybook's a11y panel show violations.
It can't verify judgment calls — does this actually feel right, is this
the correct interpretation of an ambiguous bit of the Figma file, would a
real user find this confusing. `stable` means "cabbin-app can import this
without re-checking it" — that promise needs a human behind it every
time, which is why only a human reviewing it in Storybook can set that
status, never the agent that built it.

## Where Base UI fits into this loop

For any component with real interaction behavior (focus trapping,
keyboard nav, dismissal, portal rendering), Material 3 informs *how it
should look and feel*, but Base UI supplies *whether the behavior is
actually correct* — the kind of thing that's easy to get subtly wrong by
hand and expensive to debug later. See
`implementation/material3-and-base-ui.md` for how this plays out
concretely in a build.
