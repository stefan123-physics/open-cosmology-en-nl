/**
 * Whether the content loaders read their files again on every call instead of keeping them in memory.
 *
 * Only under `next dev` (NODE_ENV "development"), so an edited lesson, course file or Dutch symbol meaning shows at
 * once. Everywhere else they read once: `next build` (NODE_ENV "production") and the tsx scripts, which run with no
 * NODE_ENV at all. Testing for "production" instead made every script reread everything on every call: the search
 * index (scripts/build-search.mts) took about 3.5 s per Dutch page, some 50 minutes for a local `npm run build`.
 */
export const rereadContent = (): boolean => process.env.NODE_ENV === "development";
