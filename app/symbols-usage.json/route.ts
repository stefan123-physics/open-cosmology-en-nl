import { symbolsUsageData } from "@/lib/symbols-usage";

/**
 * Which lessons use each glossary symbol, built once at build time as a static file. The /symbols pages load it
 * only when a reader opens a "Used in N lessons" list (components/symbols/UsedIn.tsx): written into every page,
 * these lists made the glossary too large to deploy. Saved for offline use with the other site files.
 * The Dutch twin, with Dutch titles and /nl addresses, is /nl/symbols-usage.json (lib/symbols-usage.ts).
 *
 * Shape: { lessons: [href, title, course, year][], usedIn: { [symbolId]: lessonIndex[] } }
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json(symbolsUsageData("en"));
}
