import type { MetadataRoute } from "next";
import { getSite } from "@/lib/content";
import { SITE_URL as BASE } from "@/lib/site-url";
import { dutchSymbolPages, symbolYearPath } from "@/lib/symbols";
import { getDutch } from "@/lib/content-nl";
import { localHref } from "@/lib/i18n/lang";
import { LETTERS } from "@/lib/glossary-site";
import { dutchLetterLists } from "@/lib/glossary-nl";
import { localCourse, overviewPages } from "@/lib/course-nl";

/** Small pages with a Dutch text of their own under /nl (the others there are English copies, noindex). */
export const TRANSLATED_PAGES = ["/about", "/accessibility", "/privacy", "/review", "/glossary", "/people"];


/** An address in both languages, each naming the other (hreflang). */
const pair = (h: string): MetadataRoute.Sitemap => {
  const languages = { en: BASE + (h === "/" ? "" : h), nl: BASE + localHref(h, "nl") };
  return [
    { url: languages.en, alternates: { languages } },
    { url: languages.nl, alternates: { languages } },
  ];
};

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSite();
  const dutch = getDutch(site);
  const symbolPages = dutchSymbolPages(site);
  return [
    // The homepage, programme and High School: in Dutch too once every course and year text they show is Dutch
    // (lib/course-nl.ts, docs/FINISH-PLAN.md 1c).
    ...overviewPages(site).flatMap((o) => (o.dutch ? pair(o.href) : [{ url: BASE + (o.href === "/" ? "" : o.href) }])),
    // The symbol pages: in Dutch too once their meanings are (lib/symbols.ts dutchSymbolPages, docs/FINISH-PLAN.md 2e).
    ...(symbolPages.complete ? pair("/symbols") : [{ url: `${BASE}/symbols` }]),
    ...symbolPages.years.flatMap(({ year, complete }) => (complete ? pair(symbolYearPath(year)) : [{ url: BASE + symbolYearPath(year) }])),
    { url: `${BASE}/wonder` },
    // Small pages that are translated: both languages, each naming the other.
    ...TRANSLATED_PAGES.flatMap(pair),
    // Glossary letters: a Dutch letter page lists the words by their Dutch spelling, so it is no translation of the
    // English page with the same letter (no alternates). Dutch letters with no word are left out.
    ...LETTERS.map((l) => ({ url: `${BASE}/glossary/${l}` })),
    ...[...dutchLetterLists().counts].filter(([, n]) => n > 0).map(([l]) => ({ url: `${BASE}/nl/glossary/${l}` })),
    // A course page: in Dutch too once all its texts are Dutch.
    ...site.courses.flatMap((c) => (localCourse(c, "nl").complete ? pair(c.href) : [{ url: BASE + c.href }])),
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
