import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { z } from "zod";
import {
  SHORT_MAX_WORDS,
  buildMatcher,
  glossaryHref,
  introductionOf,
  letterOf,
  loadGlossary,
  proseOf,
  termMeaningFor,
  type Matcher,
  type MoreData,
  type PageTerm,
  type TermEntry,
  type TermMeaning,
} from "./glossary";
import { pageHref, type Page, type Site } from "./content";
import { getDutch } from "./content-nl";
import { LETTERS } from "./glossary-site";

/**
 * The Dutch glossary (docs/DUTCH-PLAN.md §3.8): data/glossary-nl/*.json. Server only.
 *
 * Format. One JSON array per file, one record per line, like data/glossary/. A Dutch file has the **same name** as the
 * English file it translates and holds a record for every word of that file, so the English split by file is also the
 * split of the translation work (two accounts never edit one file). A record:
 *
 *   { "id": "isotropic", "term": "isotroop", "forms": ["isotropie"], "say": "ie-zo-TROOP",
 *     "meanings": { "3f1a9c2e": { "short": "…", "long": "…" } } }
 *
 * - `id` is the English id, unchanged: saved words (`term:<id>` cards) and links keep working in both languages.
 * - `term`, `forms`, `say`, `origin`, `everyday` are given only in the file that holds the English header (the record
 *   with "term"); a file that only adds meanings to a word has { "id", "meanings" } and nothing else, as in English.
 * - `meanings` is keyed by the first 8 hex of the SHA-1 of the English meaning's texts (`termMeaningKey`), so a changed
 *   English meaning shows up as stale (a warning) instead of pointing at the wrong Dutch text. Scope (pages, courses,
 *   introducedIn) is not repeated: it comes from the English meaning. `npm run glossary:nl -- <file>` prints the keys.
 * - `"mark": false` (with "term"): the word is in the Dutch glossary but is not marked in lesson text, for a Dutch
 *   equivalent that is everyday language ("dus", "duidelijk"), where marking every use would be noise.
 * - Kind, case sensitivity, related words, symbols and skipped pages come from English. `lang` too (a Latin phrase
 *   stays Latin).
 * - Text rules as in English: plain text with Unicode symbols, no TeX, no em dash, short meaning at most 25 words.
 *   Terms from docs/nl/TERMEN.md; style from docs/nl/STIJL.md.
 *
 * A word without a Dutch record, or a meaning without a Dutch text, is simply not used on Dutch pages (it is not
 * marked and not listed); nothing falls back to English inside a Dutch sentence.
 */

export const GLOSSARY_NL_DIR = path.join(process.cwd(), "data", "glossary-nl");

/**
 * The key of a meaning: first 8 hex of the SHA-1 of its English texts (short, long, here and example, joined by
 * newlines). Two meanings of one word can share a short text in different scopes, so the short text alone is not enough.
 */
export const termMeaningKey = (m: Pick<TermMeaning, "short" | "long" | "here" | "example">) =>
  crypto.createHash("sha1").update([m.short, m.long ?? "", m.here ?? "", m.example ?? ""].join("\n")).digest("hex").slice(0, 8);

const wordCount = (s: string) => s.trim().split(/\s+/).length;
const plain = z
  .string()
  .min(1)
  .refine((s) => !/[\\$]/.test(s), "no TeX in glossary text (use Unicode)")
  .refine((s) => !s.includes("—"), "no em dashes");
const FORM = z.string().min(1).refine((f) => !/[\\$<>*_]/.test(f), "a form is plain text");

const DutchMeaning = z
  .object({
    short: plain.refine((s) => wordCount(s) <= SHORT_MAX_WORDS, `short meaning longer than ${SHORT_MAX_WORDS} words`),
    long: plain.optional(),
    here: plain.optional(),
    example: plain.optional(),
  })
  .strict();

const DutchRecord = z
  .object({
    id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
    term: plain.optional(),
    forms: z.array(FORM).default([]),
    say: plain.optional(),
    spoken: plain.optional(),
    origin: plain.optional(),
    everyday: plain.optional(),
    /** false: listed in the glossary but never marked in lesson text (a Dutch word that is everyday language, such as "dus") */
    mark: z.literal(false).optional(),
    meanings: z.record(z.string().regex(/^[0-9a-f]{8}$/, "a meaning key is 8 hex characters (termMeaningKey)"), DutchMeaning).default({}),
  })
  .strict();

export type DutchTermMeaning = z.infer<typeof DutchMeaning>;
export type DutchTerm = {
  id: string;
  /** File that holds the Dutch header (term) */
  file?: string;
  term?: string;
  forms: string[];
  say?: string;
  spoken?: string;
  origin?: string;
  everyday?: string;
  /** false: not marked in lesson text */
  mark?: false;
  /** English meaning key → Dutch meaning, from every file */
  meanings: Record<string, DutchTermMeaning & { file: string }>;
};

export type GlossaryNlLoad = { terms: Map<string, DutchTerm>; errors: { file: string; message: string }[] };

let cache: GlossaryNlLoad | null = null;
/** Load every file in data/glossary-nl. Errors are returned, not thrown, so content:check can list them all. */
export function loadGlossaryNl(dir = GLOSSARY_NL_DIR): GlossaryNlLoad {
  if (cache && dir === GLOSSARY_NL_DIR) return cache;
  const errors: GlossaryNlLoad["errors"] = [];
  const terms = new Map<string, DutchTerm>();
  const files = fs.existsSync(/*turbopackIgnore: true*/ dir) ? fs.readdirSync(/*turbopackIgnore: true*/ dir).filter((f) => f.endsWith(".json")).sort() : [];
  for (const name of files) {
    const file = `data/glossary-nl/${name}`;
    let raw: unknown;
    try {
      raw = JSON.parse(fs.readFileSync(path.join(/*turbopackIgnore: true*/ dir, name), "utf8"));
    } catch (e) {
      errors.push({ file, message: `not valid JSON: ${(e as Error).message}` });
      continue;
    }
    if (!Array.isArray(raw)) {
      errors.push({ file, message: "must be a JSON array" });
      continue;
    }
    for (const item of raw) {
      const r = DutchRecord.safeParse(item);
      if (!r.success) {
        errors.push({ file, message: `${(item as { id?: string })?.id ?? "?"}: ${r.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}` });
        continue;
      }
      const d = r.data;
      const t = terms.get(d.id) ?? { id: d.id, forms: [], meanings: {} };
      if (d.term !== undefined) {
        if (t.term !== undefined) errors.push({ file, message: `${d.id}: Dutch word already given in ${t.file}` });
        else Object.assign(t, { file, term: d.term, forms: d.forms, say: d.say, spoken: d.spoken, origin: d.origin, everyday: d.everyday, mark: d.mark });
      } else if (d.forms.length || d.say || d.spoken || d.origin || d.everyday || d.mark !== undefined)
        errors.push({ file, message: `${d.id}: forms, say, spoken, origin, everyday and mark belong with "term", in the file of the English header` });
      for (const [k, m] of Object.entries(d.meanings)) {
        if (t.meanings[k]) errors.push({ file, message: `${d.id}: meaning ${k} already translated in ${t.meanings[k].file}` });
        else t.meanings[k] = { ...m, file };
      }
      terms.set(d.id, t);
    }
  }
  const result = { terms, errors };
  if (dir === GLOSSARY_NL_DIR) cache = result;
  return result;
}

/**
 * An English entry in Dutch: Dutch word, forms and texts, English id, kind, scopes and links. Only the meanings that
 * have a Dutch text are kept; undefined when the word has no Dutch header or no translated meaning.
 */
export function dutchTermEntry(entry: TermEntry, terms = loadGlossaryNl().terms): TermEntry | undefined {
  const d = terms.get(entry.id);
  if (!d?.term) return undefined;
  const meanings: TermMeaning[] = [];
  for (const m of entry.meanings) {
    const nl = d.meanings[termMeaningKey(m)];
    if (nl) meanings.push({ ...m, short: nl.short, long: nl.long, here: nl.here, example: nl.example });
  }
  if (!meanings.length) return undefined;
  return {
    ...entry,
    term: d.term,
    forms: d.forms,
    allForms: [...new Set([d.term, ...d.forms])],
    say: d.say,
    spoken: d.spoken,
    origin: d.origin,
    everyday: d.everyday,
    meanings,
  };
}

/** Every English entry that has a Dutch version, sorted by the Dutch word (for /nl/glossary). */
export function dutchGlossary(entries: TermEntry[], terms = loadGlossaryNl().terms): TermEntry[] {
  return entries
    .map((e) => dutchTermEntry(e, terms))
    .filter((e): e is TermEntry => !!e)
    .sort((a, b) => a.term.localeCompare(b.term, "nl", { sensitivity: "base" }));
}

/**
 * content:check. Errors: a Dutch record for a word that has no English entry, or a Dutch header in another file than
 * the English one. Warnings: a Dutch meaning whose English text changed (stale), and a Dutch word with no Dutch
 * meaning.
 */
export function checkGlossaryNl(entries: TermEntry[], load = loadGlossaryNl()): { level: "error" | "warning"; file: string; message: string }[] {
  const out: { level: "error" | "warning"; file: string; message: string }[] = load.errors.map((e) => ({ level: "error" as const, ...e }));
  const byId = new Map(entries.map((e) => [e.id, e]));
  // Two Dutch words may not share a form: the text could not tell which word is meant.
  const formOwner = new Map<string, string>();
  for (const t of load.terms.values())
    for (const f of t.term ? [t.term, ...t.forms] : []) {
      const key = byId.get(t.id)?.caseSensitive ? `=${f}` : f.toLowerCase();
      const other = formOwner.get(key);
      if (other && other !== t.id) out.push({ level: "error", file: t.file!, message: `${t.id}: Dutch form "${f}" is also a form of ${other}` });
      else formOwner.set(key, t.id);
    }
  for (const t of load.terms.values()) {
    const e = byId.get(t.id);
    const file = t.file ?? Object.values(t.meanings)[0]?.file ?? "data/glossary-nl";
    if (!e) {
      out.push({ level: "error", file, message: `${t.id}: not a word of data/glossary` });
      continue;
    }
    const englishName = e.file.replace("data/glossary/", "");
    if (t.file && t.file.replace("data/glossary-nl/", "") !== englishName)
      out.push({ level: "error", file: t.file, message: `${t.id}: the Dutch word belongs in data/glossary-nl/${englishName}, the file of the English header` });
    const keys = new Set(e.meanings.map((m) => termMeaningKey(m)));
    for (const [k, m] of Object.entries(t.meanings))
      if (!keys.has(k))
        out.push({ level: "warning", file: m.file, message: `${t.id}: the Dutch meaning ${k} ("${m.short.slice(0, 50)}…") has no English meaning any more: the English text changed, translate it again` });
    if (t.term && !e.meanings.some((m) => t.meanings[termMeaningKey(m)]))
      out.push({ level: "warning", file: t.file!, message: `${t.id}: Dutch word without any translated meaning` });
  }
  return out;
}

/* ------------------------------------------------------------------ Dutch lessons */

let entriesCache: TermEntry[] | null = null;
let matcherCache: Matcher | null = null;
/** Every word with a Dutch version (Dutch term, forms and translated meanings), sorted by the Dutch word. */
export function dutchEntries(): TermEntry[] {
  if (!entriesCache) entriesCache = dutchGlossary(loadGlossary().entries);
  return entriesCache;
}
function dutchMatcher(): Matcher {
  // Words with "mark": false stay in the glossary pages but are never marked in a lesson.
  if (!matcherCache) {
    const { terms } = loadGlossaryNl();
    matcherCache = buildMatcher(dutchEntries().filter((e) => terms.get(e.id)?.mark !== false));
  }
  return matcherCache;
}

/**
 * The words of a Dutch lesson (its Dutch text): what pageTerms in lib/glossary.ts gives for English. The meaning is
 * chosen on the **English** entry (so a page- or course-scoped meaning is never replaced by the general one), and the
 * word is left out when that meaning has no Dutch text yet. `sense` is the index in the English entry, as in English.
 */
export function dutchPageTerms(site: Site, page: Page): PageTerm[] {
  const english = new Map(loadGlossary().entries.map((e) => [e.id, e]));
  const dutch = new Map(dutchEntries().map((e) => [e.id, e]));
  const { terms } = loadGlossaryNl();
  const seen = new Set<string>();
  const out: PageTerm[] = [];
  for (const { entry: nl } of dutchMatcher().find(proseOf(page))) {
    if (seen.has(nl.id)) continue;
    seen.add(nl.id);
    const en = english.get(nl.id)!;
    const m = termMeaningFor(en, page);
    const t = m && terms.get(nl.id)?.meanings[termMeaningKey(m)];
    if (!m || !t) continue;
    const intro = introductionOf(site, en, m);
    const introNl =
      intro && intro.slug !== page.slug
        ? { title: getDutch(site).bySlug.get(intro.slug)?.fm.title ?? intro.title, href: pageHref(intro.courseSlug, intro.slug, intro.yearNumber, "nl") }
        : undefined;
    out.push({
      id: nl.id,
      term: nl.term,
      kind: nl.kind,
      say: nl.say,
      spoken: nl.spoken,
      origin: nl.origin,
      lang: nl.lang,
      everyday: nl.everyday,
      short: t.short,
      long: t.long,
      here: t.here,
      example: t.example,
      href: glossaryHref(nl, "nl"),
      introduced: introNl ? { title: introNl.title, href: introNl.href } : undefined,
      newHere: intro?.slug === page.slug,
      related: en.related.flatMap((r) => {
        const x = dutch.get(r);
        return x ? [{ id: x.id, term: x.term, href: glossaryHref(x, "nl") }] : [];
      }),
      sense: en.meanings.indexOf(m),
    });
  }
  return out;
}

/** The Dutch entries a Dutch lesson's marks are made from (those dutchPageTerms lists). */
export function dutchPageEntries(ids: string[]): TermEntry[] {
  const set = new Set(ids);
  return dutchEntries().filter((e) => set.has(e.id));
}

/**
 * /nl/glossary-more/<letter>: the "More" text of the Dutch words listed under that letter (by the Dutch word), in the
 * shape of moreData in lib/glossary.ts. `m` follows the **English** meanings, so the panel's `sense` index fits;
 * a meaning without Dutch text is empty.
 */
export function dutchMoreData(letter: string): MoreData {
  const english = new Map(loadGlossary().entries.map((e) => [e.id, e]));
  const dutch = new Map(dutchEntries().map((e) => [e.id, e]));
  const { terms } = loadGlossaryNl();
  const out: MoreData = {};
  for (const nl of dutch.values()) {
    if (letterOf(nl) !== letter) continue;
    const en = english.get(nl.id)!;
    const t = terms.get(nl.id)!;
    const r = en.related.flatMap((id): [string, string, string][] => {
      const x = dutch.get(id);
      return x ? [[x.id, x.term, glossaryHref(x, "nl")]] : [];
    });
    out[nl.id] = {
      o: nl.origin,
      r: r.length ? r : undefined,
      m: en.meanings.map((m): [string?, string?] => {
        const d = t.meanings[termMeaningKey(m)];
        return d?.example ? [d.long, d.example] : d?.long ? [d.long] : [];
      }),
    };
  }
  return out;
}

/** The letters that have Dutch words, for /nl/glossary-more/<letter>. */
export const dutchLetters = () => [...new Set(dutchEntries().map((e) => letterOf(e)))].sort();

/** The words of each letter on the Dutch pages: Dutch words by their Dutch letter, untranslated words by the English one. */
export function dutchLetterLists() {
  const english = loadGlossary().entries;
  const dutch = dutchEntries();
  const translated = new Set(dutch.map((e) => e.id));
  const nl = new Map<string, typeof dutch>();
  for (const e of dutch) nl.set(letterOf(e), [...(nl.get(letterOf(e)) ?? []), e]);
  const en = new Map<string, typeof english>();
  for (const e of english) if (!translated.has(e.id)) en.set(letterOf(e), [...(en.get(letterOf(e)) ?? []), e]);
  const counts = new Map(LETTERS.map((l) => [l, (nl.get(l)?.length ?? 0) + (en.get(l)?.length ?? 0)]));
  return { nl, en, counts, english, dutch };
}
