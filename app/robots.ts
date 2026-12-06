import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";
import { getSite } from "@/lib/content";
import { dutchSymbolPages, symbolYearPath } from "@/lib/symbols";

/**
 * /robots.txt (docs/VERCEL-USAGE.md). Every lesson stays open to every crawler. Kept out are only addresses that no
 * search result needs and that cost the most to serve on each deployment: the data files the pages load on demand
 * (the flashcards file alone is 16 MB), the search index parts, the PhET simulations (130 MB), and the English copies
 * of the symbol pages under /nl while a year's meanings are not all Dutch, which are marked noindex already (the largest is 12.6 MB) and are built
 * on their first visit after every deployment. The Dutch glossary letters are Dutch pages in the sitemap (2026-12-06), so
 * they are open to crawlers. Whether to turn AI crawlers away is the owner's decision (see the report).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/flashcards.json",
          "/search-index.json",
          "/nl/search-index.json",
          "/glossary-usage.json",
          "/symbols-usage.json",
          "/nl/symbols-usage.json",
          "/set-units.json",
          "/offline-manifest.json",
          "/version.json",
          "/glossary-more/",
          "/pagefind/",
          "/pagefind-nl/",
          "/phet/",
          // Dutch symbol pages whose meanings are not all Dutch yet (lib/symbols.ts dutchSymbolPages): open by
          // themselves once they are (docs/FINISH-PLAN.md 2e).
          ...dutchSymbolPages(getSite())
            .years.filter((y) => !y.complete)
            .map((y) => `/nl${symbolYearPath(y.year)}`),
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
