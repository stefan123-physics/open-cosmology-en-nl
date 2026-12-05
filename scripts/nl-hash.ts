/**
 * `npm run nl:hash -- <slug> [<slug> …]`: the translatedFrom value for a Dutch file (docs/DUTCH-PLAN.md §3.3),
 * and where that Dutch file goes. A translator writes it into the Dutch file's frontmatter.
 *
 * Dutch course and year texts (lib/course-nl.ts, docs/FINISH-PLAN.md Phase 1):
 *   npm run -s nl:hash -- --course 8.286      the translatedFrom of a course's Dutch _course.json, and its place
 *   npm run -s nl:hash -- --year 4            the same for a year's Dutch _year.json
 *   npm run -s nl:hash -- --write-courses     fills or refreshes translatedFrom in every existing Dutch course and year file
 */
import { loadSite } from "../lib/content";
import { englishHash } from "../lib/content-nl";
import { courseHash, courseOverlayFile, writeOverlayHashes, yearHash, yearOverlayFile } from "../lib/course-nl";

const args = process.argv.slice(2);
if (!args.length) {
  console.error("usage: npm run nl:hash -- <slug> [<slug> …] | --course <id> | --year <n> | --write-courses");
  process.exit(1);
}
const site = loadSite();
let failed = false;

if (args[0] === "--write-courses") {
  const changed = writeOverlayHashes(site);
  for (const f of changed) console.log(`translatedFrom written: ${f}`);
  console.log(`${changed.length} file(s) changed`);
  process.exit(0);
}
if (args[0] === "--course" || args[0] === "--year") {
  if (args.length < 2) {
    console.error(`usage: npm run nl:hash -- ${args[0]} <${args[0] === "--course" ? "id" : "n"}> […]`);
    process.exit(1);
  }
  for (const v of args.slice(1)) {
    if (args[0] === "--course") {
      const c = site.courseById.get(v) ?? site.courseBySlug.get(v);
      if (!c) { console.error(`${v}: no such course`); failed = true; continue; }
      console.log(`${c.id}\ttranslatedFrom: "${courseHash(c)}"\t${courseOverlayFile(c)}`);
    } else {
      const y = site.years.find((x) => String(x.number) === v);
      if (!y) { console.error(`${v}: no such year`); failed = true; continue; }
      console.log(`year ${y.number}\ttranslatedFrom: "${yearHash(y)}"\t${yearOverlayFile(y)}`);
    }
  }
  process.exit(failed ? 1 : 0);
}
const slugs = args;
for (const slug of slugs) {
  const page = site.pageBySlug.get(slug);
  if (!page) {
    console.error(`${slug}: no such page`);
    failed = true;
    continue;
  }
  const target = page.file.split(/[\\/]/).join("/").replace(/^content\//, "content-nl/");
  // Quoted: an all-digit hash would otherwise be read by YAML as a number.
  console.log(`${slug}\ttranslatedFrom: "${englishHash(page.file)}"\t${target}`);
}
process.exit(failed ? 1 : 0);
