import { notFound } from "next/navigation";
import { getSite, type Page } from "@/lib/content";
import { getDutch } from "@/lib/content-nl";
import { localYear } from "@/lib/course-nl";
import { dutchYearProgress, glossary, symbolYearPath } from "@/lib/symbols";
import { dutchSymbol } from "@/lib/symbols-nl";
import { localYearName } from "@/lib/i18n/dict";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { yearName } from "@/lib/roman";
import { LinkBar } from "@/components/LinkBar";
import { KIND_LABEL, KIND_LABEL_NL, KIND_ORDER, SymbolCard } from "@/components/symbols/SymbolCard";

/** The years that have a symbol page, with the site and glossary (app/symbols/[year], app/nl/symbols/[year]). */
export function yearsWithSymbols() {
  const site = getSite();
  const entries = glossary(site);
  const usedIn = (e: (typeof entries)[number], y: number) => e.pages.some((p) => p.yearNumber === y);
  return { site, entries, usedIn, years: site.years.filter((y) => entries.some((e) => usedIn(e, y.number))) };
}

export const symbolYearParam = (param: string) => Number(/^year-(\d+)$/.exec(param)?.[1] ?? NaN);

/**
 * The symbols glossary for one year of the programme (docs/SYMBOLS_PLAN.md), in English or Dutch: every symbol used in
 * that year's lessons, with the meanings that apply there. Splitting by year, with each page holding only its own
 * year's meanings, keeps every page well below Vercel's 20 MB limit for prerendered pages as lessons are added.
 * Dutch: meanings, names and lesson titles in Dutch where translated, else in English marked lang="en".
 */
export function SymbolsYearView({ year: n, lang = "en" }: { year: number; lang?: Lang }) {
  const { site, entries, usedIn, years } = yearsWithSymbols();
  const year = years.find((y) => y.number === n);
  if (!year) notFound();
  const nl = lang === "nl";
  const inYear = entries.filter((e) => usedIn(e, n));
  const i = years.indexOf(year);
  const prev = years[i - 1];
  const next = years[i + 1];
  const name = (y: number) => (nl ? localYearName(y, lang) : yearName(y));
  const ly = localYear(year, lang);
  const titleLang = ly.textLang.title === lang ? undefined : "en";
  // Lesson titles in Dutch where the lesson is translated.
  const dutch = nl ? getDutch(site).bySlug : undefined;
  const titleOf = (p: Page): { title: string; lang?: "en" } => {
    const t = dutch?.get(p.slug)?.fm.title;
    return t ? { title: t } : { title: p.title, ...(nl ? { lang: "en" as const } : {}) };
  };
  const progress = nl ? dutchYearProgress(site, n) : undefined;
  const fmt = (x: number) => x.toLocaleString("nl-NL");
  const labels = nl ? KIND_LABEL_NL : KIND_LABEL;

  return (
    <div className="page-narrow prose symbols-page" data-read-root>
      <p className="muted" data-noread>
        <a href={localHref("/symbols", lang)}>{nl ? "Symbolen en notatie" : "Symbols and notation"}</a> · {name(n)}
      </p>
      <h1>{nl ? `Symbolen in ${name(n)}` : `Symbols in ${name(n)}`}</h1>
      {nl ? (
        <p>
          De {inYear.length} symbolen die in {name(n)} voorkomen, <span lang={titleLang}>{ly.title}</span>. Elke kaart geeft de
          betekenissen die het symbool in de lessen van dit jaar heeft, hoe je het uitspreekt en in welke lessen het staat. Veel
          letters komen ook in andere jaren voor, vaak met een andere betekenis; elke kaart linkt daarnaar.
        </p>
      ) : (
        <p>
          The {inYear.length} symbols used in {name(n)}, {year.title}. Each card gives the meanings the symbol has in this
          year&apos;s lessons, how to say it, and which lessons use it. Many letters also appear in other years, often with other
          meanings; each card links to them.
        </p>
      )}
      {progress && !progress.complete && (
        <p className="muted">
          De vertaling is bezig: {fmt(progress.done)} van de {fmt(progress.total)} betekenissen op deze pagina zijn al in het
          Nederlands. De andere staan voorlopig in het Engels.
        </p>
      )}

      <nav aria-label={nl ? `Ga naar een symbool uit ${name(n)}` : `Jump to a symbol used in ${name(n)}`} className="sym-index" data-noread>
        {inYear
          .filter((e) => e.glyphs.length)
          .map((e) => (
            <a key={e.id} href={`#sym-${e.id}`} aria-label={(nl && dutchSymbol(e.id)?.name) || e.name}>
              {e.glyphs[0]}
            </a>
          ))}
      </nav>

      {KIND_ORDER.filter((k) => inYear.some((e) => e.kind === k)).map((k) => (
        <section key={k} aria-labelledby={`kind-${k}`}>
          <h2 id={`kind-${k}`} className="sym-kind">
            {labels[k]}
          </h2>
          {inYear
            .filter((e) => e.kind === k)
            .map((e) => (
              <SymbolCard key={e.id} s={e} year={n} pageBySlug={site.pageBySlug} lang={lang} titleOf={titleOf} />
            ))}
        </section>
      ))}

      <nav aria-label={nl ? "Andere jaren" : "Other years"} className="sym-year-nav">
        {prev && (
          <LinkBar
            back
            href={localHref(symbolYearPath(prev.number), lang)}
            kicker={nl ? "Vorig jaar" : "Previous year"}
            title={name(prev.number)}
            sub={<span lang={localYear(prev, lang).textLang.title === lang ? undefined : "en"}>{localYear(prev, lang).title}</span>}
          />
        )}
        {next && (
          <LinkBar
            href={localHref(symbolYearPath(next.number), lang)}
            kicker={nl ? "Volgend jaar" : "Next year"}
            title={name(next.number)}
            sub={<span lang={localYear(next, lang).textLang.title === lang ? undefined : "en"}>{localYear(next, lang).title}</span>}
          />
        )}
        <LinkBar
          href={localHref("/symbols", lang)}
          title={nl ? "Alle symbolen" : "All symbols"}
          sub={nl ? "De index, het Griekse alfabet en symbolen die op elkaar lijken" : "The index, the Greek alphabet and look-alike symbols"}
        />
      </nav>
    </div>
  );
}
