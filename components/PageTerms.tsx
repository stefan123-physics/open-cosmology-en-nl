import type { PageTerm } from "@/lib/glossary";
import { ReadTermsButton } from "@/components/speech/ReadButtons";
import { SaveWord } from "@/components/terms/SaveWord";
import { SaveAllWords } from "@/components/terms/SaveAllWords";
import { dictionary, fill } from "@/lib/i18n/dict";
import { localHref, type Lang } from "@/lib/i18n/lang";

/**
 * "Words on this page" (docs/GLOSSARY-PLAN.md §6): every glossary word the lesson uses, with its meaning here, grouped
 * as New here (this lesson explains it), Also used (explained elsewhere) and Academic. The accessible counterpart of
 * the marks in the text: each word opens the same word panel (components/terms/TermPanel.tsx, through
 * data-open-term; without JavaScript it is a link to the glossary entry). Its speaker button reads each row as
 * "word. meaning" (lib/read-text.ts reads .pt-row as one block). The word panel reads each word, its link and its short
 * meaning from this list (a[data-open-term], .pt-short), so the page does not carry them twice.
 */
export function PageTerms({ terms, lang = "en" }: { terms: PageTerm[]; lang?: Lang }) {
  if (!terms.length) return null;
  const t = dictionary(lang);
  const groups: [string, PageTerm[]][] = [
    [t["terms.newHere"], terms.filter((w) => w.newHere && w.kind !== "academic")],
    [t["terms.alsoUsed"], terms.filter((w) => !w.newHere && w.kind !== "academic")],
    [t["terms.academic"], terms.filter((w) => w.kind === "academic")],
  ];
  const fresh = groups[0][1];
  return (
    <section className="page-terms" aria-labelledby="page-terms-title" data-noread>
      <div className="section-head">
        <h2 id="page-terms-title">{t["terms.title"]}</h2>
        <ReadTermsButton />
      </div>
      <details>
        <summary>
          {terms.length === 1 ? t["terms.showOne"] : fill(t["terms.showMany"], { n: terms.length })}
        </summary>
        {groups
          .filter(([, list]) => list.length)
          .map(([label, list]) => (
            <div key={label} className="pt-group">
              <h3>{label}</h3>
              <dl>
                {list.map((w) => (
                  <div key={w.id} className="pt-row">
                    <dt>
                      <a href={w.href} data-open-term={w.id} lang={w.lang}>
                        {w.term}
                      </a>
                      <span className="sr-only">.</span>
                    </dt>
                    <dd>
                      <span className="pt-short">{w.short}</span>
                      {w.introduced && (
                        <span className="pt-intro muted">
                          {" "}
                          {t["terms.explainedIn"]} <a href={w.introduced.href}>{w.introduced.title}</a>.
                        </span>
                      )}
                    </dd>
                    <SaveWord id={w.id} term={w.term} compact className="pt-save" />
                  </div>
                ))}
              </dl>
            </div>
          ))}
        {fresh.length > 1 && <SaveAllWords ids={fresh.map((w) => w.id)} />}
        <p className="muted" data-noread>
          {t["terms.helpBefore"]} <a href={localHref("/glossary", lang)}>{t["terms.glossary"]}</a>
          {t["terms.helpAfter"]}
        </p>
      </details>
    </section>
  );
}
