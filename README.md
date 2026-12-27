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
| `PUBLIC_WEB3FORMS_KEY` | Web3Forms access key. The contact form shows an error on sending when empty. |
| `SITE_URL` | Full site address. `https://crumbelina.in` in production. Enables the canonical URL, Open Graph image and sitemap. |

## Contact form

Enquiries are sent by [Web3Forms](https://web3forms.com) to the email address the access key was
created with. The key is visible in the page by design; it is not a password.

1. Enter the bakery's email address at https://web3forms.com and copy the key from the email it sends.
2. Set `PUBLIC_WEB3FORMS_KEY` in `.env` and as a build variable in Cloudflare, then rebuild.
3. Send a test message from the site and check the inbox and the spam folder.

To change the receiving address, create a new key with that address and replace the old one.

## Update content

| What | Where |
| --- | --- |
| Products, pack prices, "coming soon" items, contact details, nav, highlight band | `src/data/site.ts` |
| Social, full-menu and video links | `links` in `src/data/site.ts` |
| Headings and paragraphs | the matching file in `src/components/` |
| Page title and description | `src/pages/index.astro` |
| Images | replace files in `src/assets/images/` |
| Pages listed for search engines | `src/pages/sitemap.xml.ts` |
| Colours and fonts | `src/styles/global.css`, `astro.config.mjs` |

## Not finished yet

- The contact form needs `PUBLIC_WEB3FORMS_KEY`, and its sending, success and error wording needs approval (it is not in the design).
- The product photos were captured from the Figma canvas. Replace them with the original files.
- Three brownies in the desktop product list are left out until their photos are ready (see the note in `src/data/site.ts`).
- The story video link is empty (`src/data/site.ts`). The story section uses the hero cupcake photo as a placeholder until the designer sends the video and its cover image.
- The address looks like a placeholder and should be confirmed.
