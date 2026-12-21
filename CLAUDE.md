# Crumbelina — static website

## What we are building

A static website for Crumbelina, a local bakery, built from a Figma design. It is a simple online presence: no ordering, no login, no backend, no database.

- Figma file: https://www.figma.com/design/D0nKa9MnyPCxhLVMBCjs5k/crumbelina?node-id=0-1
- The design has a **mobile** view and a **desktop** view.

**The Figma design is the only source of truth.** Everything about the page — its sections, layout, content, text, images, colours, fonts, spacing, links, buttons and any interactive elements — comes from the design. Do not assume or invent anything that is not in it. If something is unclear or missing, ask the human instead of guessing, or add a clearly marked `TODO:` and list it in your phase summary.

## Tech stack (decided — do not change without asking)

| Area | Choice |
| --- | --- |
| Framework | Astro (latest stable), minimal template, fully static output |
| Styling | Tailwind CSS, added with `npx astro add tailwind` |
| Images | Astro's built-in image handling (`astro:assets`), source files in `src/assets/` |
| Hosting | Cloudflare **Workers** (static assets), deployed with Cloudflare's `cf` CLI |
| Repo | GitHub, with Cloudflare Workers Builds deploying on every push to `main` |
| Analytics | Google Analytics 4 + Microsoft Clarity (IDs provided later) |
| Package manager | npm |

Requirements:

- Node.js **22.23.4 or higher** (even-numbered major versions only; v23 is not supported by Astro). Check with `node -v` before starting.
- No client-side JavaScript framework (no React/Vue islands). Plain Astro components; small amounts of vanilla JS only if the design needs interactivity.
- No `@astrojs/cloudflare` adapter. The site is fully static; the adapter is only for on-demand rendering.
- If the design needs something this stack does not cover (for example a form that sends data), stop and ask before adding any library or service.

## Project structure

```
src/
  pages/        # page(s), as the design requires
  layouts/      # base layout: <html>, <head>, metadata, analytics
  components/   # one component per section of the design
  assets/       # images exported from Figma (optimised by Astro)
  styles/       # global CSS: Tailwind import + design tokens
public/         # files served as-is (favicon, robots.txt, etc.)
```

## How to implement the design

1. **Read the design through the Figma MCP server**, for both the mobile and desktop views. Take colours, fonts, sizes, spacing, radii, breakpoint widths and content from it.
2. **Design tokens first.** Put the design's colours, fonts and key spacing into Tailwind's theme before building sections, named to match the design. Use those tokens instead of raw values.
3. **Mobile first.** Build the mobile view as the default, then the desktop view with breakpoints chosen to match the frame widths in Figma. Nothing should scroll sideways on small phones.
4. **Images:** export from Figma at 2x into `src/assets/` and render them through `astro:assets` so they are resized, converted to modern formats and lazy-loaded (except images visible on first load). Give meaningful `alt` text; decorative images get `alt=""`.
5. **Accessibility:** semantic HTML, one `h1`, visible focus styles, sufficient colour contrast, comfortable tap targets on mobile.
6. **External links** (if the design has any): open in a new tab with `rel="noopener noreferrer"`. Any link targets, phone numbers or addresses not given in the design are `TODO:`.

## Metadata and analytics (in the base layout)

- `<title>`, meta description, `lang`, viewport, canonical URL, Open Graph tags and favicon. Use wording and images from the design where available; otherwise `TODO:`.
- `robots.txt`, and a sitemap once the domain is known.
- Analytics IDs come from environment variables `PUBLIC_GA_ID` and `PUBLIC_CLARITY_ID`. Only render each script when its ID is set. Load them without blocking rendering.
- Never commit secrets: `.env` in `.gitignore`, plus a `.env.example`.

## Deployment (Cloudflare Workers)

Cloudflare recommends Workers (not Pages) for new projects. The `cf` CLI is recent, so **check the current Astro guide at https://docs.astro.build/en/guides/deploy/cloudflare/ and Cloudflare's docs first**, and follow them if anything below differs.

1. `npm install cf@latest --save-dev`
2. Create `cloudflare.config.ts` with a worker name (`crumbelina`) and a `compatibilityDate`.
3. Preview locally with `npx cf dev`; deploy manually with `npx cf deploy` (prints a preview URL).
4. Automatic deploys (done by the human in the Cloudflare dashboard): Compute > Workers & Pages > Create application > import the GitHub repo, build command `npx cf build`, deploy command `npx cf deploy --prebuilt`.

## Working style

- Run `npm run build` at the end and fix all errors and warnings.
- Commit the work to git with clear messages.

### Order of work
1. **Setup:** check the Node version; scaffold Astro **in the current folder** (`npm create astro@latest .`, minimal template, TypeScript strict, install dependencies, initialise git); `npx astro add tailwind`; create the folder structure.
2. **Read the design:** both views via the Figma MCP server.
3. **Tokens and assets:** design tokens and fonts in the Tailwind theme; images exported into `src/assets/`, favicon/logo files as needed into `public/`.
4. **Build:** each section as a component, mobile first, then desktop. Compare against the Figma frames at their widths and fix differences.
5. **Polish:** metadata, analytics, accessibility. Check the built site with Lighthouse (`npm run build && npm run preview`); aim for 90+ in all categories on mobile.
6. **Deployment prep:** install the `cf` CLI and create `cloudflare.config.ts`, and check the site runs with `npx cf dev`. **Don't deploy**: the human will sign in to Cloudflare and deploy.
7. **README.md:** how to run, build, deploy and update content.

### When finished, report
- What was built, section by section.
- Anything in the design that was unclear and how you handled it.
- Every remaining `TODO:` with the file it's in.
- The exact steps the human needs to take to deploy.