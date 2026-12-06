/**
 * The site's own domain (owner, 2026-12-06): www.opencosmology.eu (no hyphen), connected to the Vercel project
 * open-cosmology-en-nl. The bare opencosmology.eu redirects there (308), so links use the www address.
 */
export const SITE_DOMAIN = "https://www.opencosmology.eu";

/**
 * Absolute site URL, used for share images, the sitemap and "Report a mistake" links.
 * NEXT_PUBLIC_SITE_URL overrides it (no slash at the end); otherwise every production build
 * (Vercel or a local `npm run build`) uses SITE_DOMAIN, and `npm run dev` uses localhost.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? SITE_DOMAIN : "http://localhost:3000");
