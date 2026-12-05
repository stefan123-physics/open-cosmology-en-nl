import { SaveWord } from "@/components/terms/SaveWord";
import { CopyLink, Senses } from "@/components/glossary/EntryTools";
import type { Lang } from "@/lib/i18n/lang";
import type { Site } from "@/lib/content";
import { glossaryHref, KIND_LABEL, type TermEntry } from "@/lib/glossary";
import { senseLabel } from "@/lib/glossary-site";
import { loadGlossaryNl, termMeaningKey } from "@/lib/glossary-nl";

/** One word of a glossary letter page, ready to show (built by app/glossary/[letter] and app/nl/glossary/[letter]). */
export type LetterItem = {
  id: string;
  term: string;
  /** Language of a foreign phrase (Latin), for screen readers */
  lang?: string;
  say?: string;
  kind: string;
  /** The usual meaning on this site (general, else the first) */
  short: string;
  everyday?: string;
  origin?: string;
  /** Every meaning; `index` is its place in the English entry */
  senses: { label: string; short: string; long?: string; here?: string; index?: number }[];
  related: { id: string; term: string; href: string }[];
  /** The address of this word's anchor, for "Copy link" */
  href: string;
};

/** An English word as the letter page shows it. */
export function englishItem(site: Site, e: TermEntry, byId: Map<string, TermEntry>, letter: string, base = "/glossary"): LetterItem {
  const main = e.meanings.find((m) => !m.pages && !m.courses) ?? e.meanings[0];
  return {
    id: e.id,
    term: e.term,
    lang: e.lang,
    say: e.say,
    kind: KIND_LABEL[e.kind],
    short: main.short,
    everyday: e.everyday,
    origin: e.origin,
    senses: e.meanings.map((m, k) => ({ label: senseLabel(site, e, k), short: m.short, long: m.long, here: m.here })),
    related: e.related.flatMap((r) => byId.get(r) ?? []).map((r) => ({ id: r.id, term: r.term, href: glossaryHref(r) })),
    href: `${base}/${letter}#${e.id}`,
  };
}

const KIND_NL: Record<TermEntry["kind"], string> = { physics: "Natuurkunde", maths: "Wiskunde", academic: "Academisch", abbreviation: "Afkorting", named: "Naam" };

/**
 * A word with a Dutch version as the Dutch letter page shows it: Dutch word and texts, only the meanings that have a
 * Dutch text (each with its index in the English entry, for the lists of lessons). `en` is the English entry, `nl` the
 * Dutch one (lib/glossary-nl.ts dutchTermEntry); related words link to their Dutch entry, else to the English entry
 * under /nl.
 */
export function dutchItem(site: Site, en: TermEntry, nl: TermEntry, dutchById: Map<string, TermEntry>, englishById: Map<string, TermEntry>): LetterItem {
  const t = loadGlossaryNl().terms.get(en.id)!;
  const senses = en.meanings.flatMap((m, k) => {
    const d = t.meanings[termMeaningKey(m)];
    return d ? [{ label: senseLabel(site, en, k, "nl"), short: d.short, long: d.long, here: d.here, index: k, general: !m.pages && !m.courses }] : [];
  });
  const main = senses.find((s) => s.general) ?? senses[0];
  return {
    id: en.id,
    term: nl.term,
    lang: en.lang,
    say: nl.say,
    kind: KIND_NL[en.kind],
    short: main.short,
    everyday: nl.everyday,
    origin: nl.origin,
    senses: senses.map(({ general: _, ...s }) => s),
    related: en.related.flatMap((r) => {
      const d = dutchById.get(r);
      if (d) return [{ id: d.id, term: d.term, href: glossaryHref(d, "nl") }];
      const e = englishById.get(r);
      return e ? [{ id: e.id, term: e.term, href: `/nl${glossaryHref(e)}` }] : [];
    }),
    href: glossaryHref(nl, "nl"),
  };
}

const LABELS = {
  en: { say: "Say it: ", everyday: "Not the everyday meaning:", origin: "Origin:", related: "Related:" },
  nl: { say: "Uitspraak: ", everyday: "Niet de alledaagse betekenis:", origin: "Herkomst:", related: "Verwant:" },
};

/** The words of a glossary letter page as a definition list, one `<dfn id>` per word. */
export function LetterEntries({ items, lang = "en" }: { items: LetterItem[]; lang?: Lang }) {
  const l = LABELS[lang];
  return (
    <dl className="gl-list">
      {items.map((e) => (
        <div key={e.id} className="gl-entry">
          <dt>
            <dfn id={e.id} lang={e.lang}>
              {e.term}
            </dfn>
            {e.say && (
              <span className="gl-say">
                <span className="sr-only">{l.say}</span>
                {e.say}
              </span>
            )}
            <span className="gl-kind">{e.kind}</span>
          </dt>
          <dd>
            <p className="gl-short">{e.short}</p>
            {e.everyday && (
              <p>
                <span className="gl-sense-label">{l.everyday}</span> {e.everyday}
              </p>
            )}
            {e.origin && (
              <p className="gl-origin">
                <span className="gl-sense-label">{l.origin}</span> {e.origin}
              </p>
            )}
            <Senses id={e.id} term={e.term} senses={e.senses} />
            {e.related.length > 0 && (
              <p className="gl-related">
                <span className="gl-sense-label">{l.related}</span>{" "}
                {e.related.map((r, k) => (
                  <span key={r.id}>
                    {k > 0 && ", "}
                    <a href={r.href} data-open-term={r.id}>
                      {r.term}
                    </a>
                  </span>
                ))}
              </p>
            )}
            <p className="gl-tools" data-noread>
              <SaveWord id={e.id} term={e.term} compact />
              <CopyLink href={e.href} term={e.term} />
            </p>
          </dd>
        </div>
      ))}
    </dl>
  );
}
