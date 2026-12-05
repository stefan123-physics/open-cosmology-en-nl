/**
 * The Dutch symbol meanings, data/symbols-nl/<course>.json (lib/symbols-nl-meanings.ts; docs/FINISH-PLAN.md 2a–2c).
 *
 *   npm run -s symbols:nl -- <course id>            every English meaning of that file still to translate, one per line:
 *                                                   <entry id> TAB <key> TAB <English text> TAB <unit or -> TAB <name> TAB <spoken>
 *                                                   (name and spoken: the meaning's own, else the entry's), then a count.
 *                                                   "general" is the file of meanings without pages or courses.
 *   npm run -s symbols:nl -- --all                  per file: meanings translated, in all, still to translate.
 *   npm run -s symbols:nl -- --write <course> <tsv> merges translated lines into the course's file:
 *                                                   <entry id> TAB <key> TAB <Dutch text> [TAB <Dutch unit> [TAB <Dutch name> [TAB <Dutch spoken>]]]
 *                                                   ("-" or empty = none). Lines starting with # and empty lines are skipped.
 *                                                   A Dutch unit is needed where the English unit has words ("m (here pc)").
 *                                                   Nothing is written if any line is wrong. The file is written sorted by
 *                                                   entry id and key, one meaning per line, so translators never edit JSON.
 */
import fs from "node:fs";
import path from "node:path";
import { loadSite } from "../lib/content";
import {
  fileForMeaning,
  meaningComplete,
  meaningKey,
  readMeaningFiles,
  SYMBOLS_NL_DIR,
  unitNeedsDutch,
  type DutchMeaning,
  type MeaningFile,
} from "../lib/symbols-nl-meanings";
import rawSymbols from "../data/symbols.json";

type EnglishMeaning = { text: string; unit?: string; name?: string; spoken?: string; pages?: string[]; courses?: string[] };
type EnglishEntry = { id: string; name: string; spoken: string; meanings: EnglishMeaning[] };

const english = rawSymbols as EnglishEntry[];
const site = loadSite();
const courseOf = (slug: string) => site.pageBySlug.get(slug)?.course;
const { files, errors } = readMeaningFiles();
if (errors.length) for (const e of errors) console.error(`${e.file}: ${e.message}`);

/** Every English meaning, once per entry and key (two meanings with the same text share a key), with its file. */
type Item = { id: string; key: string; file: string; m: EnglishMeaning; e: EnglishEntry };
const items: Item[] = [];
for (const e of english) {
  const seen = new Set<string>();
  for (const m of e.meanings) {
    const key = meaningKey(m.text);
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({ id: e.id, key, file: fileForMeaning(m, courseOf) ?? "?", m, e });
  }
}
const done = (it: Item) => meaningComplete(files.get(it.file)?.[it.id]?.[it.key], it.m.unit);

const args = process.argv.slice(2);
const usage = () => {
  console.error("usage: npm run -s symbols:nl -- <course id | general> | --all | --write <course id | general> <tsv file>");
  process.exit(1);
};

if (args[0] === "--all") {
  const byFile = new Map<string, { done: number; total: number }>();
  for (const it of items) {
    const c = byFile.get(it.file) ?? { done: 0, total: 0 };
    c.total++;
    if (done(it)) c.done++;
    byFile.set(it.file, c);
  }
  // High School first, then the courses, general.json last.
  const order = (f: string) => `${f.startsWith("hs-") ? 0 : f === "general" ? 2 : 1}${f}`;
  let left = 0;
  console.log("file\ttranslated\tall\tto translate");
  for (const [f, c] of [...byFile].sort((a, b) => (order(a[0]) < order(b[0]) ? -1 : 1))) {
    console.log(`${f}\t${c.done}\t${c.total}\t${c.total - c.done}`);
    left += c.total - c.done;
  }
  console.log(`\n${left} meaning(s) still to translate in ${byFile.size} file(s)`);
} else if (args[0] === "--write") {
  const [, course, tsv] = args;
  if (!course || !tsv) usage();
  const mine = new Map(items.filter((it) => it.file === course).map((it) => [`${it.id}\t${it.key}`, it]));
  if (!mine.size) {
    console.error(`No English meaning belongs in data/symbols-nl/${course}.json: is "${course}" a course id (or "general")?`);
    process.exit(1);
  }
  const content: MeaningFile = structuredClone(files.get(course) ?? {});
  const bad: string[] = [];
  let merged = 0;
  const opt = (s: string | undefined) => (s === undefined || s.trim() === "" || s.trim() === "-" ? undefined : s.trim());
  fs.readFileSync(tsv, "utf8")
    .split(/\r?\n/)
    .forEach((line, i) => {
      if (!line.trim() || line.startsWith("#")) return;
      const [id, key, text, unit, name, spoken] = line.split("\t");
      const at = `${tsv}:${i + 1}`;
      const it = mine.get(`${id}\t${key}`);
      if (!it) {
        const other = items.find((x) => x.id === id && x.key === key);
        bad.push(`${at}: ${other ? `${id} ${key} belongs in ${other.file}.json, not ${course}.json` : `${id} ${key} is no English meaning (stale key or wrong id?)`}`);
        return;
      }
      const d: DutchMeaning = { text: (text ?? "").trim() };
      if (opt(unit)) d.unit = opt(unit);
      if (opt(name)) d.name = opt(name);
      if (opt(spoken)) d.spoken = opt(spoken);
      for (const [f, v] of Object.entries(d))
        if (!v || /[$\\—]|[_^]\{/.test(v)) bad.push(`${at}: ${f} must be plain text (no TeX, $, backslash or em dash): "${v}"`);
      if (d.unit && !it.m.unit) bad.push(`${at}: a Dutch unit, but the English meaning has none`);
      if (!d.unit && unitNeedsDutch(it.m.unit)) bad.push(`${at}: the English unit "${it.m.unit}" has words: add the Dutch unit as the 4th column`);
      (content[id] ??= {})[key] = d;
      merged++;
    });
  if (bad.length) {
    console.error(bad.join("\n"));
    console.error(`\nNothing written: ${bad.length} problem(s).`);
    process.exit(1);
  }
  fs.mkdirSync(SYMBOLS_NL_DIR, { recursive: true });
  const file = path.join(SYMBOLS_NL_DIR, `${course}.json`);
  fs.writeFileSync(file, formatMeaningFile(content));
  console.log(`${merged} meaning(s) merged into data/symbols-nl/${course}.json`);
} else if (args[0] && !args[0].startsWith("-")) {
  const course = args[0];
  const mine = items.filter((it) => it.file === course);
  if (!mine.length) {
    console.error(`No English meaning belongs in data/symbols-nl/${course}.json: is "${course}" a course id (or "general")?`);
    process.exit(1);
  }
  let left = 0;
  for (const it of mine) {
    if (done(it)) continue;
    left++;
    console.log([it.id, it.key, it.m.text, it.m.unit ?? "-", it.m.name ?? it.e.name, it.m.spoken ?? it.e.spoken].join("\t"));
  }
  console.log(`\n${left} meaning(s) still to translate in data/symbols-nl/${course}.json (${mine.length} in all)`);
} else usage();

/** Stable formatting: entries and keys sorted, one meaning per line, fields in a fixed order. */
function formatMeaningFile(content: MeaningFile): string {
  const ids = Object.keys(content)
    .filter((id) => Object.keys(content[id]).length)
    .sort();
  const field = (d: DutchMeaning) =>
    (["text", "unit", "name", "spoken"] as const)
      .filter((f) => d[f] !== undefined)
      .map((f) => `${JSON.stringify(f)}: ${JSON.stringify(d[f])}`)
      .join(", ");
  const blocks = ids.map((id) => {
    const keys = Object.keys(content[id]).sort();
    return `  ${JSON.stringify(id)}: {\n${keys.map((k) => `    ${JSON.stringify(k)}: { ${field(content[id][k])} }`).join(",\n")}\n  }`;
  });
  return ids.length ? `{\n${blocks.join(",\n")}\n}\n` : "{}\n";
}
