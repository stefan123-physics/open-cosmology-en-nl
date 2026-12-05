import { symbolsUsageData } from "@/lib/symbols-usage";

/** /nl/symbols-usage.json: the lessons of each symbol with Dutch titles and /nl addresses (app/symbols-usage.json/route.ts). */
export const dynamic = "force-static";

export function GET() {
  return Response.json(symbolsUsageData("nl"));
}
