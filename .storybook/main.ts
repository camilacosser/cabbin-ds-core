import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

const config: StorybookConfig = {
  stories: ["../src/components/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-essentials", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {}
  },
  // Tailwind v4 is CSS-first and needs its Vite plugin to process the
  // `@import "tailwindcss"` in src/tokens/index.css (loaded via preview.ts).
  // Without this, component utility classes generate nothing and stories
  // render unstyled.
  async viteFinal(viteConfig) {
    return mergeConfig(viteConfig, {
      plugins: [tailwindcss()]
    });
  }
};

export default config;
