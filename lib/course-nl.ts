import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { z } from "zod";
import type { Course, Problem, Site, Year } from "./content";
import type { CourseMeta, YearMeta } from "./schema";
import { localHref, type Lang } from "./i18n/lang";
import type { Metadata } from "next";
import { rereadContent } from "./reload";

/**
 * Dutch course and year texts (docs/FINISH-PLAN.md Phase 1, docs/DUTCH-PLAN.md §3.3a). Next to each English
 * content/<year>/<course>/_course.json comes content-nl/<year>/<course>/_course.json, and next to each
 * content/<year>/_year.json comes content-nl/<year>/_year.json. A Dutch file holds only translated texts: ids, slugs,
 * lecture numbers, addresses, order, labels and theme lecture lists always come from English, so it cannot break the
 * structure. A text without a Dutch version falls back to English, and `textLang` says which texts are Dutch so the
 * page can mark the English ones lang="en".
 */

const CONTENT_NL = "content-nl";

const hex12 = z
  .string({ error: "a quoted string of 12 hex characters: run `npm run nl:hash -- --write-courses`" })
  .regex(/^[0-9a-f]{12}$/, "12 hex characters: run `npm run nl:hash -- --write-courses`");
const text = z.string().trim().min(1, "empty text: leave the key out instead");

/** content-nl/<year>/<course>/_course.json. `.strict()`: an English-only field (id, url, lecture lists) is an error. */
export const CourseOverlay = z
  .object({
    translatedFrom: hex12.optional(),
    title: text.optional(),
    description: text.optional(),
    cosmologyNeeds: text.optional(),
    notes: text.optional(),
    /** English lecture value as a string ("3", "2.2", "24.5") → Dutch title */
    syllabus: z.record(z.string(), text).optional(),
    /** English chapter `from` value as a string → Dutch chapter title */
    chapters: z.record(z.string(), text).optional(),
    /** Same length and order as the English themes */
    themes: z.array(z.object({ title: text.optional(), blurb: text.optional() }).strict()).optional(),
  })
  .strict();
export type CourseOverlay = z.infer<typeof CourseOverlay>;

/** content-nl/<year>/_year.json */
export const YearOverlay = z
  .object({
    translatedFrom: hex12.optional(),
    title: text.optional(),
    short: text.max(40, "at most 40 characters (one line in the phone menu)").optional(),
    description: text.optional(),
  })
  .strict();
export type YearOverlay = z.infer<typeof YearOverlay>;

/** Key order of the files (docs: the brief of Phase 1); `--write-courses` keeps it. */
export const COURSE_KEYS = ["translatedFrom", "title", "description", "cosmologyNeeds", "notes", "syllabus", "chapters", "themes"] as const;
export const YEAR_KEYS = ["translatedFrom", "title", "short", "description"] as const;

/** Where a course's or year's Dutch file is, relative to the repo root. */
export const courseOverlayFile = (c: { dir: string }) => `${c.dir.replace(/^content(?=\/)/, CONTENT_NL)}/_course.json`;
export const yearOverlayFile = (y: { dir: string }) => `${y.dir.replace(/^content(?=\/)/, CONTENT_NL)}/_year.json`;

type CourseTexts = Pick<CourseMeta, "title" | "description" | "cosmologyNeeds" | "notes" | "syllabus" | "chapters" | "themes">;
type YearTexts = Pick<YearMeta, "title" | "short" | "description">;

/** The English texts a course overlay translates, in a fixed order (the input of translatedFrom). */
export function englishCourseTexts(c: CourseTexts): string {
  return [
    c.title,
    c.description,
    c.cosmologyNeeds ?? "",
    c.notes ?? "",
    ...c.syllabus.map((s) => `${s.lecture}\t${s.title}`),
    ...c.chapters.map((ch) => `${ch.from}\t${ch.title}`),
    ...c.themes.map((t) => `${t.title}\t${t.blurb}`),
  ].join("\n");
}
export const englishYearTexts = (y: YearTexts): string => [y.title, y.short ?? "", y.description].join("\n");

const sha12 = (s: string) => crypto.createHash("sha1").update(s, "utf8").digest("hex").slice(0, 12);
/** translatedFrom of a course overlay: first 12 hex of the SHA-1 of englishCourseTexts(). */
export const courseHash = (c: CourseTexts) => sha12(englishCourseTexts(c));
export const yearHash = (y: YearTexts) => sha12(englishYearTexts(y));

const abs = (file: string) => path.join(/*turbopackIgnore: true*/ process.cwd(), file);

function readOverlay<T>(file: string, schema: z.ZodType<T>): { data?: T; error?: string } {
  if (!fs.existsSync(abs(file))) return {};
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(abs(file), "utf8"));
  } catch (e) {
    return { error: `not valid JSON: ${(e as Error).message}` };
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues.map((i) => `${i.path.map(String).join(".") || "(root)"}: ${i.message}`).join("; ") };
  return { data: parsed.data };
}

// ---------- Laying the Dutch texts over the English ----------

export type CourseTextLangs = {
  title: Lang;
  description: Lang;
  cosmologyNeeds: Lang;
  notes: Lang;
  /** by lecture number */
  syllabus: Map<number, Lang>;
  /** by chapter `from` */
  chapters: Map<number, Lang>;
  themes: { title: Lang; blurb: Lang }[];
};
/** A course in one language. `complete`: every text that English has is in that language (an English course always). */
export type LocalCourse = Course & { textLang: CourseTextLangs; translated: boolean; complete: boolean };

export type YearTextLangs = { title: Lang; short: Lang; description: Lang };
export type LocalYear = Year & { textLang: YearTextLangs; translated: boolean; complete: boolean };

const courseCache = new Map<string, CourseOverlay | null>();
const yearCache = new Map<string, YearOverlay | null>();
const useCache = () => !rereadContent();

function overlay<T>(cache: Map<string, T | null>, file: string, schema: z.ZodType<T>): T | null {
  if (useCache() && cache.has(file)) return cache.get(file)!;
  const { data, error } = readOverlay(file, schema);
  // A broken Dutch file never ships silently (as getDutch() for lessons).
  if (error) throw new Error(`Dutch course text error in ${file}: ${error}\nRun \`npm run content:check\`.`);
  cache.set(file, data ?? null);
  return data ?? null;
}

/** The Dutch overlay of a course, or null. */
export const courseOverlay = (c: Course) => overlay(courseCache, courseOverlayFile(c), CourseOverlay);
export const yearOverlay = (y: Year) => overlay(yearCache, yearOverlayFile(y), YearOverlay);

/** The course with its Dutch texts laid over it on a Dutch page; English where a Dutch text is missing. */
export function localCourse(course: Course, lang: Lang): LocalCourse {
  const o = lang === "nl" ? courseOverlay(course) : null;
  const pick = (nl: string | undefined, en: string | undefined): [string | undefined, Lang] =>
    nl !== undefined && en !== undefined ? [nl, "nl"] : [en, "en"];
  if (!o) {
    const all = "en" as Lang;
    return {
      ...course,
      textLang: {
        title: all,
        description: all,
        cosmologyNeeds: all,
        notes: all,
        syllabus: new Map(course.syllabus.map((s) => [s.lecture, all])),
        chapters: new Map(course.chapters.map((c) => [c.from, all])),
        themes: course.themes.map(() => ({ title: all, blurb: all })),
      },
      translated: lang === "en",
      complete: lang === "en",
    };
  }
  const [title, titleLang] = pick(o.title, course.title);
  const [description, descriptionLang] = pick(o.description, course.description);
  const [cosmologyNeeds, needsLang] = pick(o.cosmologyNeeds, course.cosmologyNeeds);
  const [notes, notesLang] = pick(o.notes, course.notes);
  const syllabusLang = new Map<number, Lang>();
  const syllabus = course.syllabus.map((s) => {
    const nl = o.syllabus?.[String(s.lecture)];
    syllabusLang.set(s.lecture, nl ? "nl" : "en");
    return nl ? { ...s, title: nl } : s;
  });
  const chaptersLang = new Map<number, Lang>();
  const chapters = course.chapters.map((c) => {
    const nl = o.chapters?.[String(c.from)];
    chaptersLang.set(c.from, nl ? "nl" : "en");
    return nl ? { ...c, title: nl } : c;
  });
  const themesLang: { title: Lang; blurb: Lang }[] = [];
  const themes = course.themes.map((t, i) => {
    const nl = o.themes?.[i];
    themesLang.push({ title: nl?.title ? "nl" : "en", blurb: nl?.blurb ? "nl" : "en" });
    return { ...t, title: nl?.title ?? t.title, blurb: nl?.blurb ?? t.blurb };
  });
  const textLang: CourseTextLangs = {
    title: titleLang,
    description: descriptionLang,
    cosmologyNeeds: needsLang,
    notes: notesLang,
    syllabus: syllabusLang,
    chapters: chaptersLang,
    themes: themesLang,
  };
  const complete =
    [titleLang, descriptionLang, needsLang, notesLang].every((l, i) => l === "nl" || [course.title, course.description, course.cosmologyNeeds, course.notes][i] === undefined) &&
    [...syllabusLang.values(), ...chaptersLang.values(), ...themesLang.flatMap((t) => [t.title, t.blurb])].every((l) => l === "nl");
  return { ...course, title: title!, description: description!, cosmologyNeeds, notes, syllabus, chapters, themes, textLang, translated: true, complete };
}

/** The year with its Dutch texts laid over it on a Dutch page (its `courses` stay English: use localCourse). */
export function localYear(year: Year, lang: Lang): LocalYear {
  const o = lang === "nl" ? yearOverlay(year) : null;
  if (!o) return { ...year, textLang: { title: "en", short: "en", description: "en" }, translated: lang === "en", complete: lang === "en" };
  const textLang: YearTextLangs = {
    title: o.title ? "nl" : "en",
    short: o.short && year.short !== undefined ? "nl" : "en",
    description: o.description ? "nl" : "en",
  };
  const complete = textLang.title === "nl" && textLang.description === "nl" && (textLang.short === "nl" || year.short === undefined);
  return {
    ...year,
    title: o.title ?? year.title,
    short: year.short !== undefined ? (o.short ?? year.short) : undefined,
    description: o.description ?? year.description,
    textLang,
    translated: true,
    complete,
  };
}

/** The lang attribute for a text in `textLang` on a page in `pageLang`: set only where the two differ. */
export const langMark = (pageLang: Lang, textLang: Lang): Lang | undefined => (textLang === pageLang ? undefined : textLang);

/** Every course and year of a page is fully Dutch: the page may be indexed (docs/FINISH-PLAN.md 1c). */
export const allDutch = (courses: Course[], years: Year[] = []) =>
  courses.every((c) => localCourse(c, "nl").complete) && years.every((y) => localYear(y, "nl").complete);

/** The overview pages and the courses and years each shows: Dutch only when all of them are (docs/FINISH-PLAN.md 1c). */
export function overviewPages(site: Site): { href: string; dutch: boolean }[] {
  const hs = site.years.filter((y) => y.number === 0);
  return [
    { href: "/", dutch: allDutch(site.courses, site.years) },
    { href: "/courses", dutch: allDutch(site.courses, site.years) },
    { href: "/highschool", dutch: allDutch(hs.flatMap((y) => y.courses), hs) },
  ];
}

/** hreflang pair of an overview page once its Dutch version is complete, and noindex on /nl until then. */
export function overviewMetadata(site: Site, href: string, lang: Lang): Metadata {
  const dutch = overviewPages(site).find((o) => o.href === href)?.dutch ?? false;
  return {
    ...(dutch ? { alternates: { languages: { en: href, nl: localHref(href, "nl") } } } : {}),
    ...(lang === "en" || dutch ? {} : { robots: { index: false } }),
  };
}

// ---------- Checks (content:check) ----------

const maths = (s: string) => [...s.matchAll(/\$[^$]+\$/g)].map((m) => m[0]).sort();
const sameMaths = (a: string, b: string) => JSON.stringify(maths(a)) === JSON.stringify(maths(b));

/** content-nl/**\/_course.json and _year.json against the English site. */
export function checkCourseOverlays(site: Site): Problem[] {
  const problems: Problem[] = [];
  const err = (file: string, message: string) => problems.push({ level: "error", file, message });
  const warn = (file: string, message: string) => problems.push({ level: "warning", file, message });
  const expected = new Set<string>();

  const textChecks = (file: string, texts: [string, string, string | undefined][]) => {
    for (const [where, nl, en] of texts) {
      if (/—/.test(nl)) err(file, `${where}: em dash (—): use a comma, colon, brackets or a new sentence instead`);
      if (en !== undefined && /title/i.test(where) && !sameMaths(nl, en))
        err(file, `${where}: maths differs from the English ($…$ must be the same): "${maths(en).join(" ")}" / "${maths(nl).join(" ")}"`);
    }
  };
  const missingList = (missing: string[]) => (missing.length > 12 ? `${missing.slice(0, 12).join(", ")} and ${missing.length - 12} more` : missing.join(", "));

  for (const y of site.years) {
    const file = yearOverlayFile(y);
    expected.add(file);
    const { data: o, error } = readOverlay(file, YearOverlay);
    if (error) { err(file, error); continue; }
    if (!o) { warn(y.dir + "/_year.json", `no Dutch texts yet (${file})`); continue; }
    if (o.short !== undefined && y.short === undefined) err(file, "short: the English year has none");
    textChecks(file, [
      ["title", o.title ?? "", y.title],
      ["short", o.short ?? "", y.short],
      ["description", o.description ?? "", y.description],
    ]);
    const missing = [!o.title && "title", !o.description && "description", y.short !== undefined && !o.short && "short"].filter((x): x is string => !!x);
    if (missing.length) warn(file, `missing Dutch texts: ${missing.join(", ")}`);
    if (!o.translatedFrom) warn(file, "no translatedFrom: run `npm run nl:hash -- --write-courses`");
    else if (o.translatedFrom !== yearHash(y)) warn(file, `the English texts changed since this translation (${y.dir}/_year.json); update them and run \`npm run nl:hash -- --write-courses\``);
  }

  for (const c of site.courses) {
    const file = courseOverlayFile(c);
    expected.add(file);
    const { data: o, error } = readOverlay(file, CourseOverlay);
    if (error) { err(file, error); continue; }
    if (!o) { warn(c.dir + "/_course.json", `no Dutch texts yet (${file})`); continue; }
    for (const k of ["cosmologyNeeds", "notes"] as const) if (o[k] !== undefined && c[k] === undefined) err(file, `${k}: the English course has none`);
    const lectures = new Map(c.syllabus.map((s) => [String(s.lecture), s]));
    const chapters = new Map(c.chapters.map((ch) => [String(ch.from), ch]));
    for (const k of Object.keys(o.syllabus ?? {})) if (!lectures.has(k)) err(file, `syllabus "${k}": the English course has no such ${c.unit.toLowerCase()} (keys are the English lecture values, e.g. "3" or "2.2")`);
    for (const k of Object.keys(o.chapters ?? {})) if (!chapters.has(k)) err(file, `chapters "${k}": the English course has no chapter starting at ${k} (keys are the English \`from\` values)`);
    if (o.themes && o.themes.length !== c.themes.length) err(file, `themes has ${o.themes.length} entries, the English course ${c.themes.length} (same order)`);
    textChecks(file, [
      ["title", o.title ?? "", c.title],
      ["description", o.description ?? "", c.description],
      ["cosmologyNeeds", o.cosmologyNeeds ?? "", c.cosmologyNeeds],
      ["notes", o.notes ?? "", c.notes],
      ...Object.entries(o.syllabus ?? {}).map(([k, v]) => [`syllabus "${k}" title`, v, lectures.get(k)?.title] as [string, string, string | undefined]),
      ...Object.entries(o.chapters ?? {}).map(([k, v]) => [`chapters "${k}" title`, v, chapters.get(k)?.title] as [string, string, string | undefined]),
      ...(o.themes ?? []).flatMap((t, i) => [
        [`themes[${i}].title`, t.title ?? "", c.themes[i]?.title],
        [`themes[${i}].blurb`, t.blurb ?? "", c.themes[i]?.blurb],
      ] as [string, string, string | undefined][]),
    ]);
    const missing = [
      ...(["title", "description", "cosmologyNeeds", "notes"] as const).filter((k) => c[k] !== undefined && !o[k]),
      ...c.syllabus.filter((s) => !o.syllabus?.[String(s.lecture)]).map((s) => `syllabus ${s.lecture}`),
      ...c.chapters.filter((ch) => !o.chapters?.[String(ch.from)]).map((ch) => `chapter ${ch.from}`),
      ...c.themes.flatMap((t, i) => [!o.themes?.[i]?.title && `themes[${i}].title`, !o.themes?.[i]?.blurb && `themes[${i}].blurb`]).filter((x): x is string => !!x),
    ];
    if (missing.length) warn(file, `missing Dutch texts: ${missingList(missing)}`);
    if (!o.translatedFrom) warn(file, "no translatedFrom: run `npm run nl:hash -- --write-courses`");
    else if (o.translatedFrom !== courseHash(c)) warn(file, `the English texts changed since this translation (${c.dir}/_course.json); update them and run \`npm run nl:hash -- --write-courses\``);
  }

  // A Dutch course or year file with no English one next to it.
  const root = abs(CONTENT_NL);
  if (fs.existsSync(root)) {
    const walk = (d: string): string[] =>
      fs.readdirSync(/*turbopackIgnore: true*/ d, { withFileTypes: true }).flatMap((e) => {
        const full = path.join(/*turbopackIgnore: true*/ d, e.name);
        return e.isDirectory() ? walk(full) : e.name.startsWith("_") && e.name.endsWith(".json") ? [full] : [];
      });
    for (const full of walk(root)) {
      const file = path.relative(process.cwd(), full).split(path.sep).join("/");
      if (!expected.has(file)) err(file, `no English ${path.basename(file)} at ${file.replace(/^content-nl\//, "content/")} (or the file name is wrong: _course.json, _year.json)`);
    }
  }
  return problems;
}

/** Writes or refreshes translatedFrom in every existing Dutch course and year file, keeping the key order. */
export function writeOverlayHashes(site: Site): string[] {
  const changed: string[] = [];
  const write = (file: string, keys: readonly string[], hash: string) => {
    if (!fs.existsSync(abs(file))) return;
    const raw = fs.readFileSync(abs(file), "utf8");
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (data.translatedFrom === hash) return;
    data.translatedFrom = hash;
    const ordered: Record<string, unknown> = {};
    for (const k of keys) if (k in data) ordered[k] = data[k];
    for (const k of Object.keys(data)) if (!(k in ordered)) ordered[k] = data[k]; // unknown keys: kept, content:check names them
    fs.writeFileSync(abs(file), JSON.stringify(ordered, null, 2) + "\n");
    changed.push(file);
  };
  for (const y of site.years) write(yearOverlayFile(y), YEAR_KEYS, yearHash(y));
  for (const c of site.courses) write(courseOverlayFile(c), COURSE_KEYS, courseHash(c));
  return changed;
}
