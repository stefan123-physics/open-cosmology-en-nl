/**
 * `npx tsx scripts/nl-parity-dir.mts <folder>`: the parity check (lib/nl-parity.ts) and the Dutch file checks of
 * lib/content-nl.ts on Dutch drafts kept outside content-nl/ (for example two drafts of one page in a model
 * comparison). The folder mirrors content-nl/ (year-4/8.286/<slug>.mdx). Fast: no full content:check.
 */
import path from "node:path";
import { loadSite } from "../lib/content.ts";
import { loadDutch } from "../lib/content-nl.ts";
import { checkParity } from "../lib/nl-parity.ts";

const dir = path.resolve(process.argv[2] ?? "content-nl");
const site = loadSite();
const dutch = loadDutch(site, dir);
let errors = 0;
// A draft folder is not content-nl/, so the "must be at content-nl/…" place check does not apply to it.
const outside = path.relative(process.cwd(), dir) !== "content-nl";
for (const p of dutch.problems.filter((q) => !(outside && q.message.startsWith("must be at ")))) {
  console.log(`${p.level === "error" ? "✖" : "⚠"} ${p.file}: ${p.message}`);
  if (p.level === "error") errors++;
}
for (const nl of dutch.bySlug.values()) {
  const problems = await checkParity(site.pageBySlug.get(nl.slug)!, nl);
  for (const m of problems) console.log(`✖ ${nl.slug}: ${m}`);
  errors += problems.length;
  if (!problems.length) console.log(`✓ ${nl.slug}`);
}
console.log(`${dutch.bySlug.size} Dutch page(s) in ${dir} · ${errors} error(s)`);
process.exit(errors ? 1 : 0);
