/** The site's own domain: the live site for now (owner, 2026-12-03); it moves to open-cosmology.eu when the site is finished. */
export const SITE_DOMAIN = "https://open-cosmology-en-nl.vercel.app";

/**
 * Absolute site URL, used for share images, the sitemap and "Report a mistake" links.
 * NEXT_PUBLIC_SITE_URL overrides it (no slash at the end); otherwise every production build
 * (Vercel or a local `npm run build`) uses SITE_DOMAIN, and `npm run dev` uses localhost.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? SITE_DOMAIN : "http://localhost:3000");
