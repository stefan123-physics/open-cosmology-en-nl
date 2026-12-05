import type { Metadata } from "next";
import { localCourse, localYear } from "@/lib/course-nl";
import Link from "@/components/ui/Link";
import { getSite } from "@/lib/content";
import { glossaryHref, loadGlossary } from "@/lib/glossary";
import { mostUsed } from "@/lib/glossary-site";
import { dutchEntries, dutchLetterLists } from "@/lib/glossary-nl";
import { localYearName } from "@/lib/i18n/dict";
import { shareMetadata } from "@/lib/share";
import { LetterBar } from "@/components/glossary/LetterBar";
import { GlossaryIndex } from "@/components/glossary/GlossaryIndex";
import { TermPanel } from "@/components/terms/TermPanel";
import { MyWords } from "@/components/glossary/MyWords";

const DESCRIPTION =
  "Moeilijke woorden op Open Cosmology in gewone taal uitgelegd: termen uit de natuurkunde en wiskunde, academisch Engels en afkortingen, met de betekenis die elk woord in elk vak heeft.";

/** Indexed since every word has a Dutch version (2026-12-05, Account B; docs/DUTCH-PLAN.md §3.3). */
export const metadata: Metadata = {
  title: "Woordenlijst",
  description: DESCRIPTION,
  ...shareMetadata("Woordenlijst", DESCRIPTION, "website"),
  alternates: { languages: { en: "/glossary", nl: "/nl/glossary" } },
};

/**
 * The Dutch glossary at /nl/glossary (docs/DUTCH-PLAN.md §3.8): the page of app/glossary/page.tsx in Dutch. Search,
 * "Start here" and My words show a word in Dutch where it has a Dutch version (data/glossary-nl/), else in English;
 * the letters are those of the Dutch words (app/nl/glossary/[letter]/page.tsx).
 */
export default function DutchGlossaryPage() {
  const site = getSite();
  const total = loadGlossary().entries.length;
  const translated = dutchEntries().length;
  const { counts } = dutchLetterLists();
  const dutch = new Map(dutchEntries().map((e) => [e.id, e]));
  const start = mostUsed(site, 20).map((e) => {
    const d = dutch.get(e.id);
    return d ? { id: e.id, term: d.term, href: glossaryHref(d, "nl"), lang: d.lang } : { id: e.id, term: e.term, href: `/nl${glossaryHref(e)}`, lang: "en" };
  });
  // Year and course names in Dutch where translated (lib/course-nl.ts).
  const years = site.years.map((y) => ({ number: y.number, label: `${localYearName(y.number, "nl")}: ${localYear(y, "nl").title}` }));
  const courses = site.courses.map((c) => ({ id: c.id, label: `${c.ocwNumber} ${localCourse(c, "nl").title}`, year: c.year }));
  const n = (x: number) => x.toLocaleString("nl-NL");

  return (
    <div className="page-narrow prose glossary-page" data-read-root>
      <h1>Woordenlijst</h1>
      <p className="lead">Moeilijke woorden op Open Cosmology, in gewone taal uitgelegd.</p>
      <p>
        De woordenlijst heeft {n(total)} woorden: termen uit de natuurkunde en sterrenkunde, de taal van de wiskunde, de academische
        woorden die wetenschappelijke teksten als bekend aannemen (<em>isotroop</em>, <em>a priori</em>) en afkortingen. Veel woorden
        betekenen in verschillende vakken iets anders, dus bij elke betekenis staat waar die geldt. In een les heeft een woord met
        een gestippelde onderstreping een uitleg: tik of klik erop, of druk op <kbd>w</kbd> om naar het volgende te gaan. Elke les
        geeft aan het eind ook haar woorden, onder “Woorden op deze pagina”. Voor symbolen in formules, zie{" "}
        <Link href="/nl/symbols">Symbolen en notatie</Link>.
      </p>
      {translated < total && (
        <p className="muted">
          De vertaling is bezig: {n(translated)} van de {n(total)} woorden zijn al in het Nederlands. De andere staan voorlopig in
          het Engels.
        </p>
      )}

      <GlossaryIndex total={total} years={years} courses={courses} />

      <h2>Per letter</h2>
      <LetterBar counts={counts} base="/nl/glossary" lang="nl" />

      {start.length > 0 && (
        <>
          <h2>Begin hier</h2>
          <p>De woorden die de lessen het vaakst gebruiken, een goed begin.</p>
          <ul className="gl-start">
            {start.map((e) => (
              <li key={e.id}>
                <a href={e.href} data-open-term={e.id} lang={e.lang}>
                  {e.term}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}

      <MyWords />

      <TermPanel terms={[]} lookup />
    </div>
  );
}
