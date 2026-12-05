import { getSite, pageHref } from "./content";
import { glossaryHref, loadGlossary } from "./glossary";
import { glossaryUsage } from "./glossary-site";
import type { GlossaryData } from "./glossary-client";
import { getDutch } from "./content-nl";
import { dutchEntries } from "./glossary-nl";

/** The data of /glossary-usage.json; with "nl" (/nl/glossary-usage.json) the lessons have their Dutch titles and /nl
 *  addresses, and a word with a Dutch version its Dutch word, short meaning and address. */
export function glossaryUsageData(lang: "en" | "nl"): GlossaryData {
  const site = getSite();
  const usage = glossaryUsage(site);
  const lessonIndex = new Map(site.pages.map((p, i) => [p.slug, i]));
  // getDutch once (in development it rereads every Dutch file on each call, which localPage would do per page).
  const nlPages = lang === "nl" ? getDutch(site).bySlug : undefined;
  const lessons: GlossaryData["lessons"] = site.pages.map((p) =>
    nlPages
      ? [pageHref(p.courseSlug, p.slug, p.yearNumber, "nl"), nlPages.get(p.slug)?.fm.title ?? p.title, p.course, p.yearNumber]
      : [p.href, p.title, p.course, p.yearNumber]
  );
  const dutch = lang === "nl" ? new Map(dutchEntries().map((e) => [e.id, e])) : undefined;
  const words: GlossaryData["words"] = {};
  const senses: GlossaryData["senses"] = {};
  for (const e of loadGlossary().entries) {
    const m = e.meanings.find((x) => !x.pages && !x.courses) ?? e.meanings[0];
    const u = usage.get(e.id);
    const courses = [...new Set((u?.pages ?? []).map((s) => site.pageBySlug.get(s)!.course))];
    const d = dutch?.get(e.id);
    const dm = d && (d.meanings.find((x) => !x.pages && !x.courses) ?? d.meanings[0]);
    words[e.id] = d
      ? [d.term, dm?.short ?? "", glossaryHref(d, "nl"), e.kind, d.allForms.filter((f) => f !== d.term), courses]
      : lang === "nl"
        ? [e.term, m?.short ?? "", "/nl" + glossaryHref(e), e.kind, e.allForms.filter((f) => f !== e.term), courses, 1]
        : [e.term, m?.short ?? "", glossaryHref(e), e.kind, e.allForms.filter((f) => f !== e.term), courses];
    senses[e.id] = e.meanings.map((_, i) => (u?.senses.get(i) ?? []).map((s) => lessonIndex.get(s)!));
  }
  return { lessons, words, senses };
}
