/**
 * The deployed version only (about 40 bytes), for the "new version available" check that every open tab makes
 * (components/offline/UpdateNotice.tsx). It used to fetch the whole /offline-manifest.json (80 kB) with a new query
 * string each time, which the CDN could never answer from its cache (docs/VERCEL-USAGE.md). Static, so the CDN keeps
 * one copy per deployment.
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json({ version: process.env.NEXT_PUBLIC_BUILD_VERSION ?? "unknown" }); // as /offline-manifest.json
}
