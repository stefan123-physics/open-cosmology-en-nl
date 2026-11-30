import { searchDocs } from "@/lib/search-docs";

// Built once at build time and served as a static file.
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchDocs("en"));
}
