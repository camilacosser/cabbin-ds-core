import js from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default tseslint.config(
  {
    ignores: ["node_modules/**", "dist/**", "storybook-static/**", "tokens/_build/**"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { react, "react-hooks": reactHooks },
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    settings: { react: { version: "detect" } },
    rules: {
      ...react.configs.recommended.rules,
      // React 18+ automatic JSX runtime — no need to import React just
      // for JSX, and this DS's components never do.
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off", // TypeScript covers this
      ...reactHooks.configs.recommended.rules,
    },
  },
  {
    // Vitest globals (describe/it/expect) — set here rather than
    // globally so a non-test file can't accidentally rely on them.
    files: ["**/*.test.{ts,tsx}"],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    // Plain Node/CommonJS build tooling (the token pipeline script,
    // Style Dictionary's own config format) — not app/component source,
    // so Node globals and require() are correct here, not a violation.
    files: ["scripts/**/*.js", "*.config.js"],
    languageOptions: { globals: { ...globals.node } },
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
);
