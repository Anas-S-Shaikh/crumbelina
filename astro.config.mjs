// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

// TODO: set the SITE_URL environment variable (e.g. https://your-domain.com) once
// the domain is known. It enables the canonical URL and Open Graph image tags.
// Read from the environment (Cloudflare build variables) or from a local .env file.
const env = loadEnv('production', process.cwd(), '');
const site = process.env.SITE_URL || env.SITE_URL || undefined;

// https://astro.build/config
export default defineConfig({
  // Stated explicitly: Cloudflare's `cf` CLI only treats the project as a plain
  // static site (no adapter) when this line is present.
  output: 'static',
  site,
  // Self-hosted at build time by Astro's Fonts API.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Nunito',
      cssVariable: '--font-nunito',
      weights: [400, 500, 600, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Pacifico',
      cssVariable: '--font-pacifico',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['cursive'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
