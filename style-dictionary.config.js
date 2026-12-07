// Style Dictionary config.
// Source: tokens/_build/tokens.json -- a generated, unit-corrected and
// namespace-remapped copy of tokens/source/tokens.json, produced by
// scripts/prepare-tokens.js (run automatically by `npm run tokens:build`).
//
// Output lands in src/tokens/ (not dist/) so it's colocated with
// components for everyday browsing -- src/tokens/*.css is generated,
// never hand-edited (see src/tokens/README.md). The pipeline tooling
// itself (this file, tokens/source/, scripts/) stays at the repo root
// since it's build config, not shipped code.
//
// Split into two files for readability: primitives.css (raw scale
// values, internal use only) and semantic.css (the tokens components
// actually reference, real var() references to primitives).

module.exports = {
  source: ["tokens/_build/**/*.json"],
  usesDtcg: true,
  platforms: {
    primitives: {
      transformGroup: "css",
      buildPath: "src/tokens/",
      files: [
        {
          destination: "primitives.css",
          format: "css/variables",
          filter: (token) => token.path[0] === "primitives",
          options: { selector: ":root" }
        }
      ]
    },
    semantic: {
      transformGroup: "css",
      buildPath: "src/tokens/",
      files: [
        {
          destination: "semantic.css",
          format: "css/variables",
          filter: (token) => token.path[0] !== "primitives",
          options: {
            selector: "@theme",
            outputReferences: true
          }
        }
      ]
    },
    ts: {
      transformGroup: "js",
      buildPath: "src/tokens/",
      files: [
        {
          destination: "tokens.ts",
          format: "javascript/es6"
        }
      ]
    }
  }
};
