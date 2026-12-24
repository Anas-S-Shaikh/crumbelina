# Crumbelina

Static one-page website for Crumbelina Artisan Bakery, built with Astro and Tailwind CSS from the
[Figma design](https://www.figma.com/design/D0nKa9MnyPCxhLVMBCjs5k/crumbelina?node-id=0-1).

Needs Node.js 22.23.4 or higher (even-numbered major versions only).

## Run

```sh
npm install
npm run dev        # http://localhost:4321
```

## Build and preview

```sh
npm run build      # static site in dist/
npm run preview
npx cf dev         # the same, through Cloudflare's CLI
```

The build downloads the fonts (Nunito and Pacifico) from Google Fonts and self-hosts them, so it
needs an internet connection.

## Deploy (Cloudflare Workers)

First time, from your own machine:

```sh
npx cf auth login
npx cf deploy      # builds, deploys and prints the URL
```

Automatic deploys on every push to `main`:

1. Create a GitHub repository and push this project to it as `main`:
   ```sh
   git remote add origin <your-repository-url>
   git push -u origin main
   ```
2. In the Cloudflare dashboard: **Compute > Workers & Pages > Create application**, import the repository.
3. Build command `npx cf build`, deploy command `npx cf deploy --prebuilt`.
4. Add the build variables below, then **Save and Deploy**.

Keep `output: 'static'` in `astro.config.mjs`. Without it, `cf` tries to add the
`@astrojs/cloudflare` adapter, which this site does not use.

## Settings

Copy `.env.example` to `.env` for local builds. In Cloudflare, add the same names as **build**
variables (they are read when the site is built).

| Variable | Purpose |
| --- | --- |
| `PUBLIC_GA_ID` | Google Analytics 4 measurement ID. No script is added when empty. |
| `PUBLIC_CLARITY_ID` | Microsoft Clarity project ID. No script is added when empty. |
| `SITE_URL` | Full site address. Enables the canonical URL and Open Graph image. |

## Update content

| What | Where |
| --- | --- |
| Products, prices, contact details, nav, highlight band | `src/data/site.ts` |
| Social, full-menu and video links | `links` in `src/data/site.ts` |
| Headings and paragraphs | the matching file in `src/components/` |
| Page title and description | `src/pages/index.astro` |
| Images | replace files in `src/assets/images/` |
| Colours and fonts | `src/styles/global.css`, `astro.config.mjs` |

## Not finished yet

- The contact form does not send anything. It needs a form service or backend to be chosen.
- Social, "View full menu" and story video links are empty (`src/data/site.ts`). The story section uses the hero cupcake photo as a placeholder until the designer sends the video and its cover image.
- The contact details look like placeholders and should be confirmed.
- Once the domain is known: set `SITE_URL`, add a sitemap and list it in `public/robots.txt`.
