/**
 * The Dutch symbol meanings (server only: uses node:fs and node:crypto; docs/DUTCH-PLAN.md §3.7 point 4,
 * docs/FINISH-PLAN.md 2a). They live in data/symbols-nl/<course id>.json, one file per course plus general.json, so the
 * browser bundle (data/symbols-nl.json: names and spoken names only) stays small. Shape of a file:
 *
 *   { "<entry id>": { "<key>": { "text": "…", "spoken"?: "…", "name"?: "…", "unit"?: "…" } } }
 *
 * The key of a meaning is the first 8 hex characters of the SHA-1 of its English text, so a changed English meaning
 * shows up as stale instead of pointing at the wrong Dutch text. Which file a meaning goes in follows from its English
 * scope: `pages` → the course of its first page; `courses` → its first course; neither → general.json. `unit` is
 * only for an English unit with words in it ("m (here pc)"); a unit of symbols only ("m/s²") is the same in Dutch.
 * Translators never edit these files by hand: `npm run -s symbols:nl -- --write <course> <tsv>` (scripts/symbols-nl.mts).
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { rereadContent } from "./reload";

export type DutchMeaning = { text: string; spoken?: string; name?: string; unit?: string };
/** One file: entry id → meaning key → Dutch meaning */
export type MeaningFile = Record<string, Record<string, DutchMeaning>>;

export const SYMBOLS_NL_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "data", "symbols-nl");
export const GENERAL_FILE = "general";

/** The key of a meaning: first 8 hex of the SHA-1 of the English meaning text. */
export const meaningKey = (englishText: string) => crypto.createHash("sha1").update(englishText).digest("hex").slice(0, 8);

type Scoped = { pages?: string[]; courses?: string[] };
/** The file (without .json) a meaning belongs in; `courseOf` gives a page's course id, undefined for an unknown page. */
export function fileForMeaning(m: Scoped, courseOf: (slug: string) => string | undefined): string | undefined {
  if (m.pages?.length) return courseOf(m.pages[0]);
  if (m.courses?.length) return m.courses[0];
  return GENERAL_FILE;
}

/** Unit words that are the same in Dutch (symbols and unit names); any other word of three or more letters makes a
 *  unit "wordy" ("m (here pc)", "s (or days)"), and a wordy unit needs a Dutch `unit` too. */
const NEUTRAL_UNIT_WORDS = new Set(
  "rad Mpc kpc Gpc erg ergs GeV MeV keV TeV meV mol Gyr Myr kyr arcsec mas mag esu kWh notch notches gauss tesla dyne Ångström".split(" ")
);
export const unitNeedsDutch = (unit: string | undefined): boolean =>
  !!unit && (unit.match(/\p{L}{3,}/gu) ?? []).some((w) => !NEUTRAL_UNIT_WORDS.has(w));

/** A Dutch meaning is complete when it has a text and, where the English unit has words, a Dutch unit. */
export const meaningComplete = (d: DutchMeaning | undefined, englishUnit: string | undefined): boolean =>
  !!d?.text && (!unitNeedsDutch(englishUnit) || !!d.unit);

/** Every file in data/symbols-nl, by name without .json. Parse errors are returned, not thrown, for content:check. */
export function readMeaningFiles(dir = SYMBOLS_NL_DIR): { files: Map<string, MeaningFile>; errors: { file: string; message: string }[] } {
  const files = new Map<string, MeaningFile>();
  const errors: { file: string; message: string }[] = [];
  const names = fs.existsSync(/*turbopackIgnore: true*/ dir) ? fs.readdirSync(/*turbopackIgnore: true*/ dir).filter((f) => f.endsWith(".json")).sort() : [];
  for (const name of names) {
    const file = `data/symbols-nl/${name}`;
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(/*turbopackIgnore: true*/ dir, name), "utf8"));
      if (typeof raw !== "object" || raw === null || Array.isArray(raw)) throw new Error("must be an object of entry ids");
      files.set(name.slice(0, -".json".length), raw as MeaningFile);
    } catch (e) {
      errors.push({ file, message: `not a valid file: ${(e as Error).message}` });
    }
  }
  return { files, errors };
}

let merged: Map<string, Map<string, DutchMeaning>> | null = null;
/** All files merged: entry id → key → meaning. Read once; reread on every call under next dev so edits show at once (lib/reload.ts). */
function allMeanings(): Map<string, Map<string, DutchMeaning>> {
  if (merged && !rereadContent()) return merged;
  const out = new Map<string, Map<string, DutchMeaning>>();
  for (const f of readMeaningFiles().files.values())
    for (const [id, byKey] of Object.entries(f)) {
      if (typeof byKey !== "object" || byKey === null) continue;
      let m = out.get(id);
      if (!m) out.set(id, (m = new Map()));
      for (const [k, d] of Object.entries(byKey)) if (d && typeof d.text === "string") m.set(k, d);
    }
  merged = out;
  return out;
}

/** The Dutch version of one English meaning of a symbol, if there is one. */
export const dutchMeaning = (id: string, englishText: string): DutchMeaning | undefined => allMeanings().get(id)?.get(meaningKey(englishText));

type EnglishEntry = { id: string; meanings: ({ text: string; unit?: string } & Scoped)[] };
type Problem = { level: "error" | "warning"; file: string; message: string };

/** Dutch text that is not plain text: TeX, a dollar sign, a backslash or an em dash. */
const NOT_PLAIN = /[$\\—]|[_^]\{/;

/**
 * content:check (docs/FINISH-PLAN.md 2b): data/symbols-nl.json holds only known ids with `name`/`spoken`; every
 * meaning file holds known ids and plain Dutch text, each meaning in the file its English scope gives (error), and
 * no meaning whose English text has changed (warning: translate it again).
 */
export function checkSymbolsNl(english: EnglishEntry[], courseOf: (slug: string) => string | undefined, browser: Record<string, unknown>): Problem[] {
  const byId = new Map(english.map((e) => [e.id, e]));
  const out: Problem[] = [];
  const plain = (file: string, where: string, s: unknown) => {
    if (typeof s !== "string" || !s.trim()) out.push({ level: "error", file, message: `${where}: must be a non-empty string` });
    else if (NOT_PLAIN.test(s)) out.push({ level: "error", file, message: `${where}: plain text only (Unicode symbols), no TeX, $, backslash or em dash: "${s.slice(0, 60)}"` });
  };

  const browserFile = "data/symbols-nl.json";
  for (const [id, d] of Object.entries(browser)) {
    if (!byId.has(id)) out.push({ level: "error", file: browserFile, message: `"${id}" is not an entry of data/symbols.json` });
    if (typeof d !== "object" || d === null) {
      out.push({ level: "error", file: browserFile, message: `"${id}" must be an object with "name" and/or "spoken"` });
      continue;
    }
    for (const [k, v] of Object.entries(d)) {
      if (k === "name" || k === "spoken") plain(browserFile, `"${id}".${k}`, v);
      else out.push({ level: "error", file: browserFile, message: `"${id}".${k}: only "name" and "spoken" belong here; meanings go in data/symbols-nl/<course>.json` });
    }
  }

  const { files, errors } = readMeaningFiles();
  out.push(...errors.map((e) => ({ level: "error" as const, ...e })));
  for (const [name, content] of files) {
    const file = `data/symbols-nl/${name}.json`;
    for (const [id, byKey] of Object.entries(content)) {
      const e = byId.get(id);
      if (!e) {
        out.push({ level: "error", file, message: `"${id}" is not an entry of data/symbols.json` });
        continue;
      }
      if (typeof byKey !== "object" || byKey === null) {
        out.push({ level: "error", file, message: `"${id}" must be an object of meaning keys` });
        continue;
      }
      for (const [k, d] of Object.entries(byKey)) {
        const where = `"${id}" ${k}`;
        if (typeof d !== "object" || d === null) {
          out.push({ level: "error", file, message: `${where}: must be an object with "text"` });
          continue;
        }
        for (const [f, v] of Object.entries(d)) {
          if (["text", "spoken", "name", "unit"].includes(f)) plain(file, `${where}.${f}`, v);
          else out.push({ level: "error", file, message: `${where}.${f}: unknown field (text, spoken, name, unit)` });
        }
        // The first English meaning with this text decides the file (two meanings with the same text share one key).
        const m = e.meanings.find((x) => meaningKey(x.text) === k);
        if (!m) {
          out.push({ level: "warning", file, message: `${where} ("${String(d.text).slice(0, 50)}…") has no English meaning any more: the English text changed, translate it again` });
          continue;
        }
        const want = fileForMeaning(m, courseOf);
        if (want !== name)
          out.push({ level: "error", file, message: `${where} belongs in data/symbols-nl/${want ?? "?"}.json (the English meaning's ${m.pages?.length ? `first page, ${m.pages[0]}` : m.courses?.length ? "first course" : "scope: none"})` });
        if (d.unit !== undefined && !m.unit) out.push({ level: "error", file, message: `${where}: has a Dutch unit, but the English meaning has none` });
      }
    }
  }
  return out;
}
