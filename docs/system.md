# Cabbin Design System — overview

This document is the map. If you're new to this repo — human or agent —
start here, then follow the links below to the doc that actually answers
your question.

## What this DS is

A tool-agnostic token layer feeding a deliberately framework-specific
(React + Tailwind v4) component layer, built incrementally alongside the
Cabbin product rather than upfront. It starts incomplete on purpose — most
components don't exist yet — and grows through a fixed, repeatable
workflow every time the product needs something the DS doesn't have yet.

## Where to look

- **Why is it built this way?** → `foundations/principles.md`
- **How do tokens actually work — primitives, semantics, modes?** →
  `foundations/token-architecture.md`
- **What happens when a component is needed?** →
  `foundations/component-workflow.md`
- **The concrete React + Tailwind conventions** →
  `implementation/react-tailwind.md`
- **How Material 3 and Base UI fit into a component build** →
  `implementation/material3-and-base-ui.md`
- **The exact spec for building any component** → `component-authoring.md`
- **How a token goes from Figma to CSS** → `token-pipeline.md`
- **What exists right now** → `components.json`
- **Instructions an AI agent reads before doing anything** → `../AGENTS.md`
  (or `../CLAUDE.md`, which just imports it, if you're in Claude Code)

## The one-sentence version of the workflow

Check the registry → if it exists, reuse or extend it; if it doesn't,
resolve a visual reference (Figma design if one exists, else Material 3
Expressive), build to the spec in `component-authoring.md` using only
this DS's tokens and Base UI for interaction correctness → a human reviews
it in Storybook → only then is it `stable` and safe for `cabbin-app` to
import.
