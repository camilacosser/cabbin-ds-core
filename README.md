# Cabbin Design System: Core

> **About this repo:** the full Cabbin Design System lives in a private repository, because Cabbin is a product in development. I've created this core repo for public view, so people can see how the system is built: its tokens, its token pipeline, the agent instructions that drive it, its documentation and its general-purpose components. Product-specific components are not included.
>
> — Camila Cossermelli · [cosser.me](https://cosser.me) · [LinkedIn](https://www.linkedin.com/in/camila-cossermelli/)

A tool-agnostic, **AI-native** design system: tokens, components and a Storybook playground, built so that AI coding agents (Claude Code, Cursor, Codex and others) can read the system and build with it correctly, in the same development loop as the product.

## What makes it AI-native

- **`AGENTS.md` is the operating manual.** Any agent-compatible tool reads it natively. It sets the rules an agent must follow: check the component registry before building, never hardcode a colour, spacing, radius or type value, consume only semantic tokens (never primitives), and stop and flag a missing token instead of inventing one.
- **A single source of truth for tokens.** Design tokens are exported from Figma Variables as DTCG JSON (`tokens/source/tokens.json`). A small pipeline (`scripts/prepare-tokens.js` + Style Dictionary) turns them into Tailwind v4 theme variables and typed TypeScript exports. A token changed in Figma flows into code with one command.
- **Human review stays in the loop.** Agents build components to the spec in `docs/component-authoring.md` and mark them `in-review` in `docs/components.json`. Only a human, reviewing in Storybook, promotes a component to `stable`.
- **One consistent stack.** Base UI supplies accessible interaction behaviour (focus, keyboard, ARIA), the system's tokens supply 100% of the visual styling, Material 3 Expressive is the reference for interaction feel, and Lucide is the only icon source.

## Setup

```bash
npm install
npm run tokens:build   # tokens/source/tokens.json -> src/tokens/*
npm run storybook      # playground at localhost:6006
npm test               # Vitest + Testing Library
```

## Structure

```
AGENTS.md                   Tool-agnostic agent instructions (the real substance)
CLAUDE.md                   Thin pointer to AGENTS.md plus Claude-specific notes

docs/
  system.md                 Overview tying the system together
  foundations/              Principles and token architecture
  implementation/           React + Tailwind rules, Base UI + tokens
  component-authoring.md    Structural spec every component follows
  token-pipeline.md         How tokens flow from Figma to code
  components.json           Registry of the components in this repo

tokens/source/tokens.json   DTCG export from Figma Variables (single source of truth)
scripts/prepare-tokens.js   Adds units, maps tokens onto Tailwind v4 namespaces
style-dictionary.config.js  Builds src/tokens/*.css + tokens.ts

src/
  tokens/                   Generated primitives.css, semantic.css, tokens.ts
  components/               Each component: Component.tsx, .stories.tsx,
                            .test.tsx and a README with usage rules
```

## Components in this repo

Avatar · BottomSheet · Button · ButtonGroup · Chip · CloseButton · Dialog · IconButton · IconNavButton · MenuItem · PageHeader · SectionHeader · Select · SettingRow · SettingsSection · TextField · Toast · Toggle · UserAvatar

## Stack

React · TypeScript · Tailwind CSS v4 (CSS-first, no `tailwind.config.js`) · Base UI · Lucide · Style Dictionary · Storybook · Vitest

---

© Camila Cossermelli. Shared for portfolio viewing.
