import { defineConfig } from 'cf/config';

// Static assets only: no entrypoint. The assets come from the Astro build.
export default defineConfig({
  worker: {
    name: 'crumbelina',
    compatibilityDate: '2026-12-22',
  },
});
