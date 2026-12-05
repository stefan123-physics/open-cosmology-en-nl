/**
 * npm run glossary:nl -- <file> [id …]
 * Lists what a Dutch glossary file (data/glossary-nl/<file>) must translate: for each word of the English file
 * data/glossary/<file>, its id, whether the Dutch word goes in this file, and each meaning's key with the English
 * texts. Words already translated are marked. Format: lib/glossary-nl.ts.
 */
import fs from "node:fs";
import path from "node:path";
import { termMeaningKey, loadGlossaryNl } from "../lib/glossary-nl";

const [name, ...only] = process.argv.slice(2);
if (!name) {
  console.error("usage: npm run glossary:nl -- <file, e.g. academic.json> [id …]");
  process.exit(1);
}
const file = name.endsWith(".json") ? name : `${name}.json`;
const english = JSON.parse(fs.readFileSync(path.join("data", "glossary", file), "utf8")) as {
  id: string; term?: string; forms?: string[]; say?: string; origin?: string; everyday?: string;
  meanings?: { short: string; long?: string; here?: string; example?: string; pages?: string[]; courses?: string[] }[];
}[];
const { terms } = loadGlossaryNl();
let todo = 0;
for (const e of english) {
  if (only.length && !only.includes(e.id)) continue;
  const d = terms.get(e.id);
  const head = e.term ? `${e.term}${e.forms?.length ? ` (forms: ${e.forms.join(", ")})` : ""}` : "(meanings only; the word is in another file)";
  console.log(`\n${e.id}: ${head}${e.term && d?.term ? `  → ${d.term}` : ""}`);
  for (const x of ["say", "origin", "everyday"] as const) if (e[x]) console.log(`  ${x}: ${e[x]}`);
  for (const m of e.meanings ?? []) {
    const k = termMeaningKey(m);
    const done = !!d?.meanings[k];
    if (!done) todo++;
    const scope = m.pages ? ` pages ${m.pages.join(",")}` : m.courses ? ` courses ${m.courses.join(",")}` : "";
    console.log(`  ${done ? "✓" : "·"} ${k}${scope}`);
    for (const x of ["short", "long", "here", "example"] as const) if (m[x]) console.log(`      ${x}: ${m[x]}`);
  }
}
console.log(`\n${todo} meaning(s) still to translate in ${file}`);
