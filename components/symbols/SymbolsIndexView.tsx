import { getSite } from "@/lib/content";
import { localYear } from "@/lib/course-nl";
import { glossary, meaningFor, symbolHrefs, symbolYearPath } from "@/lib/symbols";
import { dutchMeaning, meaningComplete } from "@/lib/symbols-nl-meanings";
import { dutchSymbol } from "@/lib/symbols-nl";
import { localYearName } from "@/lib/i18n/dict";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { yearName } from "@/lib/roman";
import { GreekPrimer } from "@/components/GreekPrimer";
import { LinkBar } from "@/components/LinkBar";

/**
 * The index of the symbols glossary (docs/SYMBOLS_PLAN.md) in English (app/symbols/page.tsx) or Dutch
 * (app/nl/symbols/page.tsx). The cards themselves are on one page per year (SymbolsYearView): on a single page they
 * grew past Vercel's 20 MB limit for prerendered pages.
 */
export function SymbolsIndexView({ lang = "en" }: { lang?: Lang }) {
  const site = getSite();
  const entries = glossary(site);
  const english = symbolHrefs(site);
  const hrefOf = (id: string) => localHref(english(id), lang);
  const usedInYear = (y: number) => entries.filter((e) => e.pages.some((p) => p.yearNumber === y)).length;
  const years = site.years.filter((y) => usedInYear(y.number) > 0);
  // Older links point to /symbols#sym-<id>; send them on to the card's year page.
  const yearOf = Object.fromEntries(entries.map((e) => [e.id, e.firstYear]));
  const base = localHref("/symbols/year-", lang);
  const redirect = `(function(){var m=${JSON.stringify(yearOf)};var h=location.hash;if(h.indexOf("#sym-")===0){var y=m[decodeURIComponent(h.slice(5))];if(y)location.replace(${JSON.stringify(base)}+y+h);}})();`;
  const nl = lang === "nl";
  // Dutch: how far the meanings of all years are translated (docs/FINISH-PLAN.md 2c).
  // Each meaning counted once, also when it is shown in several years.
  let done = 0;
  let total = 0;
  if (nl)
    for (const e of entries) {
      const used = new Set(e.pages.map((p) => meaningFor(e, p)));
      for (const m of e.meanings.filter((x) => used.has(x))) {
        total++;
        if (meaningComplete(dutchMeaning(e.id, m.text), m.unit)) done++;
      }
    }
  const n = (x: number) => x.toLocaleString("nl-NL");

  return (
    <div className="page-narrow prose symbols-page" data-read-root>
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      {nl ? (
        <>
          <h1>Symbolen en notatie</h1>
          <p>
            Elk symbool in deze lijst komt ergens in de lessen voor. Bij elk staat wat het betekent, hoe je het uitspreekt en in
            welke lessen het staat. Er is één pagina per jaar van het programma, met de symbolen van dat jaar en de betekenissen
            die ze daar hebben; de index hieronder linkt elk symbool naar het jaar waarin het voor het eerst voorkomt. De lijst
            wordt uit de lessen zelf opgebouwd, dus hij groeit mee met de site.
          </p>
          <p>
            Dezelfde letter betekent in verschillende vakken vaak iets anders: σ is in de ene les een snelheidsspreiding en in de
            andere een werkzame doorsnede. Waar dat zo is, staat bij elke betekenis waar die geldt. Tik of klik in een les op een
            symbool in een formule om de betekenis daar te zien; elke les geeft aan het eind ook haar symbolen, onder “Symbolen op
            deze pagina”. Onder elke formule spelt “In woorden” de hele formule uit.
          </p>
          {done < total && (
            <p className="muted">
              De vertaling is bezig: {n(done)} van de {n(total)} betekenissen zijn al in het Nederlands. De andere staan voorlopig
              in het Engels.
            </p>
          )}
        </>
      ) : (
        <>
          <h1>Symbols and notation</h1>
          <p>
            Every symbol in this glossary is used somewhere in the lessons. Each one has its meaning, how to say it, and links to
            the lessons that use it. There is one page per year of the programme, with the symbols used in that year and the
            meanings they have there; the index below links each symbol to the year it first appears. The list is built from the
            lessons themselves, so it grows as the site grows.
          </p>
          <p>
            The same letter often means different things in different courses: σ is a velocity spread in one lesson and a cross
            section in another. Where that happens, each meaning says where it applies. In a lesson, tap or click a symbol in a
            formula to see its meaning there; every lesson also lists its symbols near the end, under “Symbols on this page”.
            Under every formula, “In words” spells the whole formula out.
          </p>
        </>
      )}

      <h2>{nl ? "Per jaar" : "By year"}</h2>
      <nav aria-label={nl ? "Symbolen per jaar" : "Symbols by year"} className="sym-years">
        {years.map((y) => {
          const ly = localYear(y, lang);
          return (
            <LinkBar
              key={y.number}
              href={localHref(symbolYearPath(y.number), lang)}
              kicker={nl ? localYearName(y.number, lang) : yearName(y.number)}
              title={<span lang={ly.textLang.title === lang ? undefined : "en"}>{ly.title}</span>}
              sub={
                nl
                  ? `${usedInYear(y.number)} symbolen, met de betekenissen die ze in de lessen van dit jaar hebben`
                  : `${usedInYear(y.number)} symbols, with the meanings they have in this year's lessons`
              }
            />
          );
        })}
      </nav>

      <h2>{nl ? "Een symbool zoeken" : "Find a symbol"}</h2>
      <nav aria-label={nl ? "Ga naar een symbool" : "Jump to a symbol"} className="sym-index" data-noread>
        {entries
          .filter((e) => e.glyphs.length)
          .map((e) => (
            <a key={e.id} href={hrefOf(e.id)} aria-label={(nl && dutchSymbol(e.id)?.name) || e.name}>
              {e.glyphs[0]}
            </a>
          ))}
      </nav>

      <GreekPrimer entries={entries} hrefOf={hrefOf} lang={lang} />
    </div>
  );
}
