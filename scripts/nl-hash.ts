/**
 * `npm run nl:hash -- <slug> [<slug> …]`: the translatedFrom value for a Dutch file (docs/DUTCH-PLAN.md §3.3),
 * and where that Dutch file goes. A translator writes it into the Dutch file's frontmatter.
 */
import { loadSite } from "../lib/content";
import { englishHash } from "../lib/content-nl";

const slugs = process.argv.slice(2);
if (!slugs.length) {
  console.error("usage: npm run nl:hash -- <slug> [<slug> …]");
  process.exit(1);
}
const site = loadSite();
let failed = false;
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
