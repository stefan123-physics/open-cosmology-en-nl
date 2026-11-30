import type { MetadataRoute } from "next";
import { getSite } from "@/lib/content";
import { SITE_URL as BASE } from "@/lib/site-url";
import { glossary, symbolYearPath } from "@/lib/symbols";
import { getDutch } from "@/lib/content-nl";
import { localHref } from "@/lib/i18n/lang";

/** Small pages with a Dutch text of their own under /nl (the others there are English copies, noindex). */
export const TRANSLATED_PAGES = ["/about", "/accessibility", "/privacy"];


export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSite();
  const dutch = getDutch(site);
  return [
    { url: BASE },
    { url: `${BASE}/courses` },
    { url: `${BASE}/highschool` },
    { url: `${BASE}/symbols` },
    ...[...new Set(glossary(site).flatMap((e) => e.pages.map((p) => p.yearNumber)))].sort((a, b) => a - b).map((y) => ({ url: BASE + symbolYearPath(y) })),
    { url: `${BASE}/review` },
    { url: `${BASE}/wonder` },
    // Small pages that are translated: both languages, each naming the other.
    ...TRANSLATED_PAGES.flatMap((h) => {
      const languages = { en: BASE + h, nl: BASE + localHref(h, "nl") };
      return [
        { url: languages.en, alternates: { languages } },
        { url: languages.nl, alternates: { languages } },
      ];
    }),
    ...site.courses.map((c) => ({ url: BASE + c.href })),
    // A lesson with a Dutch translation is listed in both languages, each naming the other (docs/DUTCH-PLAN.md §3.3).
    // Dutch addresses without a translation are noindex and left out.
    ...site.pages.flatMap((p) => {
      if (!dutch.bySlug.has(p.slug)) return [{ url: BASE + p.href }];
      const languages = { en: BASE + p.href, nl: BASE + localHref(p.href, "nl") };
      return [
        { url: languages.en, alternates: { languages } },
        { url: languages.nl, alternates: { languages } },
      ];
    }),
  ];
}
