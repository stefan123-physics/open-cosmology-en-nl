import { searchDocs } from "@/lib/search-docs";

/** The title search on /nl pages (components/Search.tsx): Dutch addresses, Dutch titles where translated. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchDocs("nl"));
}
