import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSite } from "@/lib/content";
import { glossaryHref, letterOf, loadGlossary } from "@/lib/glossary";
import { LETTERS } from "@/lib/glossary-site";
import { dutchEntries } from "@/lib/glossary-nl";
import { shareMetadata } from "@/lib/share";
import { LetterBar } from "@/components/glossary/LetterBar";
import { dutchItem, englishItem, LetterEntries } from "@/components/glossary/LetterEntries";
import { TermPanel } from "@/components/terms/TermPanel";
import { LinkBar } from "@/components/LinkBar";

/**
 * A glossary letter at /nl/glossary/[letter] (docs/DUTCH-PLAN.md §3.8): first the words that have a Dutch version
 * (data/glossary-nl/), listed by their Dutch word, then the words of that letter that are not translated yet, in
 * English (lang="en"). Not indexed until most words are translated.
 */
// Built on first visit, not ahead (docs/DUTCH-PLAN.md §3.10): prerendered, the English copies added 141 MB to every
// deployment. An unknown letter gives a 404.
export const dynamicParams = true;

type Params = { letter: string };

export function generateStaticParams(): Params[] {
  return [];
}

const show = (l: string) => (l === "0-9" ? "0–9" : l.toUpperCase());

/** The words of each letter on the Dutch pages: Dutch words by their Dutch letter, untranslated words by the English one. */
function dutchLetters() {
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

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const l = (await params).letter;
  if (!LETTERS.includes(l)) return {};
  const title = `Woordenlijst: ${show(l)}`;
  const description = `Moeilijke woorden met de letter ${show(l)} op Open Cosmology, in gewone taal uitgelegd, met de lessen waarin elke betekenis voorkomt.`;
  return { title, description, ...shareMetadata(title, description, "website"), robots: { index: false } };
}

export default async function DutchGlossaryLetterPage({ params }: { params: Promise<Params> }) {
  const letter = (await params).letter;
  if (!LETTERS.includes(letter)) notFound();
  const site = getSite();
  const { nl, en, counts, english, dutch } = dutchLetters();
  const englishById = new Map(english.map((e) => [e.id, e]));
  const dutchById = new Map(dutch.map((e) => [e.id, e]));
  const nlItems = (nl.get(letter) ?? []).map((d) => dutchItem(site, englishById.get(d.id)!, d, dutchById, englishById));
  const enItems = (en.get(letter) ?? []).map((e) => {
    const item = englishItem(site, e, englishById, letter, "/nl/glossary");
    // Related words: the Dutch entry where there is one, else the English entry on the Dutch pages.
    item.related = e.related.flatMap((r) => {
      const d = dutchById.get(r);
      if (d) return [{ id: d.id, term: d.term, href: glossaryHref(d, "nl") }];
      const x = englishById.get(r);
      return x ? [{ id: x.id, term: x.term, href: `/nl${glossaryHref(x)}` }] : [];
    });
    return item;
  });
  const i = LETTERS.indexOf(letter);
  const prev = LETTERS.slice(0, i).reverse().find((l) => counts.get(l));
  const next = LETTERS.slice(i + 1).find((l) => counts.get(l));
  const words = (l: string) => `${counts.get(l)} ${counts.get(l) === 1 ? "woord" : "woorden"}`;
  const total = nlItems.length + enItems.length;

  return (
    <div className="page-narrow prose glossary-page" data-read-root>
      <p className="muted" data-noread>
        <a href="/nl/glossary">Woordenlijst</a> · {show(letter)}
      </p>
      <h1>Woordenlijst: {show(letter)}</h1>
      <LetterBar counts={counts} current={letter} base="/nl/glossary" lang="nl" />
      {total === 0 ? (
        <p>Er beginnen nog geen woorden met {show(letter)}.</p>
      ) : (
        <>
          <p className="muted">
            {total} {total === 1 ? "woord" : "woorden"}. Bij elk woord staat eerst de gewone betekenis op deze site; een woord met
            meer betekenissen geeft ze allemaal, met de vakken waarin elke betekenis geldt.
          </p>
          {nlItems.length > 0 && <LetterEntries items={nlItems} lang="nl" />}
          {enItems.length > 0 && (
            <>
              <h2>Nog niet vertaald</h2>
              <p className="muted">
                Deze {enItems.length === 1 ? "woord is" : `${enItems.length} woorden zijn`} nog niet in het Nederlands vertaald en
                {enItems.length === 1 ? " staat" : " staan"} hieronder in het Engels.
              </p>
              <div lang="en">
                <LetterEntries items={enItems} lang="en" />
              </div>
            </>
          )}
        </>
      )}
      <nav aria-label="Andere letters" className="sym-year-nav">
        {prev && <LinkBar back href={`/nl/glossary/${prev}`} kicker="Vorige letter" title={show(prev)} sub={words(prev)} />}
        {next && <LinkBar href={`/nl/glossary/${next}`} kicker="Volgende letter" title={show(next)} sub={words(next)} />}
        <LinkBar href="/nl/glossary" title="De hele woordenlijst" sub="Zoek elk woord, filter op vak, en je bewaarde woorden" />
      </nav>
      <TermPanel terms={[]} lookup />
    </div>
  );
}
