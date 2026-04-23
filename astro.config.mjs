import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // ── GitHub Pages deployment ───────────────────────────────────
  // Replace with your actual Pages URL:
  //   Option A — github.io subdomain: `https://yourusername.github.io`
  //   Option B — custom domain:       `https://morain.netlify.app`
  site: 'https://yourusername.github.io',

  // If deploying to a project repo (not a user/org repo), set the base:
  // base: '/your-repo-name',

  // ── Integrations ─────────────────────────────────────────────
  integrations: [
    tailwind({
      // applyBaseStyles: false lets global.css stay in full control
      applyBaseStyles: false,
      configFile: './tailwind.config.mjs',
    }),
    mdx(),   // Enables .mdx blog posts with components inside Markdown
  ],

  // ── Markdown / Content ────────────────────────────────────────
  markdown: {
    shikiConfig: {
      // Code block theme — dark with cyan highlights matches brand
      theme: 'one-dark-pro',
      wrap:  true,
    },
  },

  // ── Build ─────────────────────────────────────────────────────
  build: {
    // Inline small assets for fewer requests
    inlineStylesheets: 'auto',
  },

  // ── Dev server ────────────────────────────────────────────────
  server: {
    port: 4321,
    host: true,
  },
});
