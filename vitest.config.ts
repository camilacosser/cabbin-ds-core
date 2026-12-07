import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Vitest config for component tests (Vitest + React Testing Library, per
// docs/component-authoring.md). jsdom supplies the DOM; Tailwind is not run
// here, so tests assert applied classes/attributes and behavior, not
// computed styles.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
