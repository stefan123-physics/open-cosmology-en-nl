import { getSite, pageHref } from "./content";
import { getDutch } from "./content-nl";
import { glossary } from "./symbols";

/** lessons: [href, title, course, year]; usedIn: symbol id → lesson indexes */
export type SymbolsUsage = { lessons: [string, string, string, number][]; usedIn: Record<string, number[]> };

/**
 * The data of /symbols-usage.json; with "nl" (/nl/symbols-usage.json) the lessons have their /nl addresses and their
 * Dutch titles where translated, as /nl/glossary-usage.json does (lib/glossary-usage.ts).
 */
export function symbolsUsageData(lang: "en" | "nl"): SymbolsUsage {
  const site = getSite();
  const index = new Map(site.pages.map((p, i) => [p.slug, i]));
  const nlPages = lang === "nl" ? getDutch(site).bySlug : undefined;
  const lessons: SymbolsUsage["lessons"] = site.pages.map((p) =>
    nlPages
      ? [pageHref(p.courseSlug, p.slug, p.yearNumber, "nl"), nlPages.get(p.slug)?.fm.title ?? p.title, p.course, p.yearNumber]
      : [p.href, p.title, p.course, p.yearNumber]
  );
  const usedIn = Object.fromEntries(glossary(site).map((e) => [e.id, e.pages.map((p) => index.get(p.slug)!)]));
  return { lessons, usedIn };
}
