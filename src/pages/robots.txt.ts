import type { APIRoute } from 'astro';

// The Sitemap line needs a full address, so it is added only when SITE_URL is set.
export const GET: APIRoute = ({ site }) => {
  const sitemap = site ? `\nSitemap: ${new URL('sitemap.xml', site)}\n` : '';

  return new Response(`User-agent: *\nAllow: /\n${sitemap}`, {
    headers: { 'Content-Type': 'text/plain' },
  });
};
