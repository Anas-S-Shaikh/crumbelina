import type { APIRoute } from 'astro';

// Pages search engines should list. Leave out pages marked `noindex`, such as /menu.
const pages = ['/'];

// Sitemaps need full addresses, so the list is empty until SITE_URL is set.
export const GET: APIRoute = ({ site }) => {
  const urls = site ? pages.map((page) => `  <url><loc>${new URL(page, site)}</loc></url>\n`) : [];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('')}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
