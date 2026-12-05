import { glossaryUsageData } from "@/lib/glossary-usage";

/**
 * The glossary of difficult words as data for the browser, built once at build time as a static file (like
 * /symbols-usage.json). Loaded only when needed: the search and filters on /glossary, "All meanings and where they
 * are used" on the letter pages, related words in the word panel, My words and the saved words' cards on /review.
 * Keeping it out of the pages keeps every glossary page small. Saved for offline use with the other site files.
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json(glossaryUsageData("en"));
}
