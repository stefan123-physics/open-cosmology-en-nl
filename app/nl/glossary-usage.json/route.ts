import { glossaryUsageData } from "@/lib/glossary-usage";

/** /nl/glossary-usage.json: the glossary data for the browser with Dutch lesson titles, /nl addresses and the Dutch words where translated (app/glossary-usage.json/route.ts). */
export const dynamic = "force-static";

export function GET() {
  return Response.json(glossaryUsageData("nl"));
}
