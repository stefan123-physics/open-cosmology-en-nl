import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import matter from "gray-matter";
import { z } from "zod";
import { pageHref, type Page, type Problem, type Site } from "./content";
import type { Lang } from "./i18n/lang";
import { rereadContent } from "./reload";

/**
 * Dutch lesson files (docs/DUTCH-PLAN.md §3.3): content-nl/<year>/<course>/<slug>.mdx, one per English page, holding
 * only what is translated. Everything else (slug, lecture, order, prerequisites, sources, licence, quiz answers) comes
 * from the English page, so it cannot drift. A page without a Dutch file falls back to English at its /nl address.
 */

export const CONTENT_NL_DIR = path.join(process.cwd(), "content-nl");

/** What a Dutch file may hold. `.strict()`: an English-only field (slug, prerequisites, answer, …) is an error. */
export const DutchFrontmatter = z
  .object({
    /** englishHash() of the English file this translation was made from */
    translatedFrom: z.string({ error: "a quoted string of 12 hex characters: run `npm run nl:hash -- <slug>`" }).regex(/^[0-9a-f]{12}$/, "12 hex characters: run `npm run nl:hash -- <slug>`"),
    status: z.enum(["draft", "reviewed"]).default("draft"),
    title: z.string(),
    summary: z.string().optional(),
    /** Same number and order as the English quiz; the answer index comes from English */
    quiz: z.array(z.object({ question: z.string(), choices: z.array(z.string()).min(2), explanation: z.string().optional() }).strict()).default([]),
    /** Only when the English page has its own flashcards: same number and order */
    flashcards: z.array(z.object({ front: z.string(), back: z.string() }).strict()).optional(),
    /** The `why` of each English leadsTo entry, same order; an entry without `why` in English gets null here */
    leadsTo: z.array(z.string().nullable()).default([]),
  })
  .strict();
export type DutchFrontmatter = z.infer<typeof DutchFrontmatter>;

export type DutchPage = {
  slug: string;
  /** Path relative to the repo root */
  file: string;
  fm: DutchFrontmatter;
  body: string;
  /** The English file changed since this translation (translatedFrom differs) */
  stale: boolean;
};

export type DutchSite = { bySlug: Map<string, DutchPage>; problems: Problem[] };

/** First 12 hex characters of the SHA-1 of the English file's bytes, with line endings made LF (Windows checkouts). */
export function englishHash(englishFile: string): string {
  const raw = fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), englishFile), "utf8").replace(/\r\n/g, "\n");
  return crypto.createHash("sha1").update(raw).digest("hex").slice(0, 12);
}

const rel = (file: string) => path.relative(process.cwd(), file).split(path.sep).join("/");
const englishRel = (p: Page) => p.file.split(path.sep).join("/");

/** Reads content-nl/ against the English site. Structure (formulas, components, numbers) is the parity check's job. */
export function loadDutch(site: Site, dir = CONTENT_NL_DIR): DutchSite {
  const bySlug = new Map<string, DutchPage>();
  const problems: Problem[] = [];
  if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) return { bySlug, problems };

  const walk = (d: string): string[] =>
    fs.readdirSync(/*turbopackIgnore: true*/ d, { withFileTypes: true }).flatMap((e) => {
      const full = path.join(/*turbopackIgnore: true*/ d, e.name);
      return e.isDirectory() ? walk(full) : e.name.endsWith(".mdx") && !e.name.startsWith("_") ? [full] : [];
    });

  for (const full of walk(dir)) {
    const file = rel(full);
    const slug = path.basename(full, ".mdx");
    const en = site.pageBySlug.get(slug);
    if (!en) {
      problems.push({ level: "error", file, message: `no English page with slug "${slug}"` });
      continue;
    }
    // Same place as the English file: content-nl/<year>/<course>/ mirrors content/<year>/<course>/.
    const expected = englishRel(en).replace(/^content\//, "content-nl/");
    if (file !== expected) problems.push({ level: "error", file, message: `must be at ${expected}, next to its English page's place` });

    const { data, content } = matter(fs.readFileSync(/*turbopackIgnore: true*/ full, "utf8"));
    const fm = DutchFrontmatter.safeParse(data);
    if (!fm.success) {
      problems.push({ level: "error", file, message: fm.error.issues.map((i) => `${i.path.join(".") || "(root)"}: ${i.message}`).join("; ") });
      continue;
    }
    const nl = fm.data;
    if (nl.quiz.length !== en.quiz.length) problems.push({ level: "error", file, message: `quiz has ${nl.quiz.length} questions, the English page ${en.quiz.length}` });
    nl.quiz.forEach((q, i) => {
      const n = en.quiz[i]?.choices.length;
      if (n !== undefined && q.choices.length !== n) problems.push({ level: "error", file, message: `quiz question ${i + 1} has ${q.choices.length} choices, the English one ${n}` });
    });
    if ((nl.flashcards === undefined) !== (en.flashcards === undefined) || (nl.flashcards && nl.flashcards.length !== en.flashcards!.length))
      problems.push({ level: "error", file, message: `flashcards must match the English page (${en.flashcards ? en.flashcards.length + " cards" : "none: they come from the quiz"})` });
    if (nl.leadsTo.length !== en.leadsTo.length)
      problems.push({ level: "error", file, message: `leadsTo has ${nl.leadsTo.length} entries, the English page ${en.leadsTo.length} (null for an entry without "why")` });

    const stale = nl.translatedFrom !== englishHash(en.file);
    if (stale) problems.push({ level: "warning", file, message: `the English page changed since this translation (${englishRel(en)}); update it and its translatedFrom` });
    bySlug.set(slug, { slug, file, fm: nl, body: content, stale });
  }
  return { bySlug, problems };
}

let cached: DutchSite | null = null;

export function getDutch(site: Site): DutchSite {
  if (cached && !rereadContent()) return cached;
  const dutch = loadDutch(site);
  const errors = dutch.problems.filter((p) => p.level === "error");
  if (errors.length)
    throw new Error("Dutch content errors:\n" + errors.map((e) => `  ${e.file}: ${e.message}`).join("\n") + "\nRun `npm run content:check`.");
  cached = dutch;
  return dutch;
}

/** A page as shown in one language. `lang` is the language of the text: "en" for a page shown at /nl untranslated. */
export type LocalPage = { page: Page; lang: Lang; translated: boolean; stale: boolean; status: "draft" | "reviewed" };

/** The English page, with its Dutch text laid over it when one exists (docs/DUTCH-PLAN.md §3.3). */
export function localPage(site: Site, page: Page, lang: Lang): LocalPage {
  const href = pageHref(page.courseSlug, page.slug, page.yearNumber, lang);
  const nl = lang === "nl" ? getDutch(site).bySlug.get(page.slug) : undefined;
  if (!nl) return { page: { ...page, href }, lang: "en", translated: lang === "en", stale: false, status: page.status };
  const fm = nl.fm;
  return {
    page: {
      ...page,
      href,
      body: nl.body,
      title: fm.title,
      summary: fm.summary ?? page.summary,
      quiz: page.quiz.map((q, i) => ({ ...q, ...fm.quiz[i] })),
      flashcards: page.flashcards && fm.flashcards ? fm.flashcards : page.flashcards,
      leadsTo: page.leadsTo.map((l, i) => ({ ...l, why: fm.leadsTo[i] ?? l.why })),
    },
    lang: "nl",
    translated: true,
    stale: nl.stale,
    status: fm.status,
  };
}
