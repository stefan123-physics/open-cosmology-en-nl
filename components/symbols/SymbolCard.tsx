import katex from "katex";
import { noTranslate } from "@/lib/katex-html";
import type { Page } from "@/lib/content";
import { localSymbolText, meaningsInYear, neutralName, symbolHref, type GlossaryEntry, type SymbolEntry, type SymbolMeaning } from "@/lib/symbols";
import { dutchSymbol } from "@/lib/symbols-nl";
import { dutchName } from "@/lib/speech-nl";
import { localYearName } from "@/lib/i18n/dict";
import { yearName } from "@/lib/roman";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { UsedIn } from "./UsedIn";

export const KIND_ORDER: SymbolEntry["kind"][] = ["latin", "greek", "compound", "constant", "other", "relation", "operator", "calculus", "accent"];
export const KIND_LABEL_NL: Record<SymbolEntry["kind"], string> = {
  latin: "Letters",
  greek: "Griekse letters",
  compound: "Benoemde grootheden (een letter met een index)",
  constant: "Constanten",
  other: "Andere symbolen",
  relation: "Relaties",
  operator: "Operatoren en functies",
  calculus: "Analyse",
  accent: "Accenten (tekens op een letter)",
};
export const KIND_LABEL: Record<SymbolEntry["kind"], string> = {
  latin: "Letters",
  greek: "Greek letters",
  compound: "Named quantities (a letter with a subscript)",
  constant: "Constants",
  other: "Other symbols",
  relation: "Relations",
  operator: "Operators and functions",
  calculus: "Calculus",
  accent: "Accents (marks on a letter)",
};

// The glyph is decorative (aria-hidden; the card's heading names the symbol), so it is rendered without MathML.
const glyph = (s: string) => noTranslate(katex.renderToString(s, { throwOnError: false, output: "html" }));

/** Card texts per language. */
const TEXT = {
  en: { on: "On", and: " and ", in: "In", sayIt: "Say it:", soundsLike: "sounds like", unit: "Unit:", also: "Also used in" },
  nl: { on: "Op", and: " en ", in: "In", sayIt: "Uitspraak:", soundsLike: "klinkt als", unit: "Eenheid:", also: "Ook gebruikt in" },
};

/** A lesson's title in the card's language: its Dutch title where it has one (app/nl/symbols/[year]/page.tsx). */
type TitleOf = (p: Page) => { title: string; lang?: "en" };

function Scope({ meaning, pages, pageBySlug, lang, titleOf }: { meaning: SymbolMeaning; pages: Page[]; pageBySlug: Map<string, Page>; lang: Lang; titleOf: TitleOf }) {
  const t = TEXT[lang];
  if (meaning.pages?.length) {
    const linked = meaning.pages.map((s) => pageBySlug.get(s)).filter((p): p is Page => !!p && pages.includes(p));
    return (
      <span className="sym-scope">
        {t.on}{" "}
        {linked.map((p, i) => {
          const { title, lang: titleLang } = titleOf(p);
          return (
            <span key={p.slug}>
              {i > 0 && (i === linked.length - 1 ? t.and : ", ")}
              <a href={localHref(p.href, lang)} lang={titleLang}>
                {title}
              </a>
            </span>
          );
        })}
        :
      </span>
    );
  }
  if (meaning.courses?.length) return <span className="sym-scope">{t.in} {meaning.courses.join(", ")}:</span>;
  return null;
}

const listYears = (id: string, ys: number[], lang: Lang) =>
  ys.map((y, i) => (
    <span key={y}>
      {i > 0 && (i === ys.length - 1 ? TEXT[lang].and : ", ")}
      <a href={localHref(symbolHref(id, y), lang)}>{lang === "en" ? yearName(y) : localYearName(y, lang)}</a>
    </span>
  ));

/**
 * One symbol on the /symbols page of a year: glyph, name, how to say it, the meanings it has in that year's lessons
 * and where each applies, the other years that use it, and (loaded on demand) the lessons.
 */
export function SymbolCard({
  s,
  year,
  pageBySlug,
  lang = "en",
  titleOf = (p) => ({ title: p.title }),
}: {
  s: GlossaryEntry;
  year: number;
  pageBySlug: Map<string, Page>;
  lang?: Lang;
  titleOf?: TitleOf;
}) {
  const t = TEXT[lang];
  const { meanings, pages } = meaningsInYear(s, year);
  // Dutch: the entry's Dutch name and spoken name (data/symbols-nl.json); a name not yet translated stays English,
  // marked so; the spoken name is put into Dutch as read-aloud does (lib/speech-nl.ts dutchName).
  const ds = lang === "nl" ? dutchSymbol(s.id) : undefined;
  const name = lang === "en" ? s.name : (ds?.name ?? s.name);
  const nameLang = lang !== "en" && !ds?.name && !neutralName(s.name) ? "en" : undefined;
  const spoken = lang === "en" ? s.spoken : (ds?.spoken ?? dutchName(s.spoken));
  const scoped = meanings.length > 1;
  const otherYears = [...new Set(s.pages.map((p) => p.yearNumber))].filter((y) => y !== year).sort((a, b) => a - b);
  return (
    <section className="sym-card" id={`sym-${s.id}`} aria-labelledby={`sym-${s.id}-name`}>
      <div className="sym-glyph" aria-hidden="true" dangerouslySetInnerHTML={{ __html: glyph(s.display) }} />
      <div className="sym-text">
        <h3 id={`sym-${s.id}-name`} className="sym-name">
          <span lang={nameLang}>{name}</span> <code className="sym-tex">{[...(s.tex ?? []), ...(s.forms ?? [])].join(", ")}</code>
        </h3>
        <p className="sym-say">
          {t.sayIt} <q data-maths-words="">{spoken}</q>
          {lang === "en" && s.sounds && (
            <>
              {" "}
              ({t.soundsLike} “{s.sounds}”)
            </>
          )}
        </p>
        <ul className="sym-meanings">
          {meanings.map((m, i) => {
            // In the page's language; a meaning or unit not yet in Dutch is English, marked so (lib/symbols.ts).
            const local = localSymbolText(s, m, lang);
            return (
              <li key={i}>
                {scoped && <Scope meaning={m} pages={pages} pageBySlug={pageBySlug} lang={lang} titleOf={titleOf} />}{" "}
                <span lang={local.meaningLang}>{local.meaning}</span>
                {local.unit && (
                  <span className="sym-unit">
                    {" "}
                    {t.unit} <span lang={local.unitLang}>{local.unit}</span>.
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        {otherYears.length > 0 && (
          <p className="sym-also muted">
            {t.also} {listYears(s.id, otherYears, lang)}.
          </p>
        )}
        <UsedIn id={s.id} year={year} count={pages.length} />
      </div>
    </section>
  );
}
