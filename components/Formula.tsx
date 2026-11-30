import { MathText } from "./MathText";
import { dictionary } from "@/lib/i18n/dict";
import type { Lang } from "@/lib/i18n/lang";
import { renderDisplayTex } from "@/lib/tex";
import { texToSpeech } from "@/lib/speech";
import type { Reference } from "@/lib/schema";

export type FormulaProps = {
  /** LaTeX source */
  tex: string;
  /** Required: reference key ("mit" = the page's MIT source, or a key from frontmatter `references`) */
  cite: string;
  /** Where in the source, e.g. "Sec. 4.3.3, Eq. (4.3.5)" */
  at?: string;
  /** Optional name shown above the equation, e.g. "Instantaneous velocity" */
  label?: string;
  children?: React.ReactNode;
};

/** Display equation rendered with KaTeX at build time, always with a visible source citation. */
export function Formula({ tex, cite, at, label, labelHtml, children, resolved, capitals, spoken, dutch, lang = "en" }: FormulaProps & { labelHtml?: string; resolved?: Reference; capitals?: string[]; spoken?: Record<string, string>; dutch?: boolean; lang?: Lang }) {
  const t = dictionary(lang);
  const where = [resolved?.location, at].filter(Boolean).join(", ");
  return (
    <figure className="formula" data-tex={tex}>
      {label && <div className="formula-label"><MathText text={label} html={labelHtml} /></div>}
      <div className="formula-body" dangerouslySetInnerHTML={{ __html: renderDisplayTex(tex, { dutch }) }} />
      {children && <figcaption className="formula-note">{children}</figcaption>}
      {/* The formula in words, from the same converter read-aloud uses (docs/SYMBOLS_PLAN.md, item 8). */}
      <details className="formula-words" data-noread>
        <summary>{t["formula.inWords"]}</summary>
        {/* data-maths-words: read-aloud reads a selection here with its letters spelled, or from data-tex (lib/read-text.ts) */}
        {/* translate="no": a browser translator would make mixed Dutch of it. A translated Dutch page shows the Dutch
            wording from texToSpeech with lang "nl" (lib/speech-nl.ts, docs/DUTCH-PLAN.md §3.7). */}
        <p data-maths-words="" data-tex={tex} translate="no">
          {texToSpeech(tex, { capitals, spoken, lang: dutch ? "nl" : "en" })}
        </p>
      </details>
      <div className="formula-cite" data-noread>
        {t["formula.source"]}{" "}
        {resolved ? (
          resolved.url ? (
            <a href={resolved.url} target="_blank" rel="noopener noreferrer">
              {resolved.title}
            </a>
          ) : (
            resolved.title
          )
        ) : (
          <span className="cite-missing">missing reference “{cite}”</span>
        )}
        {where && <span>, {where}</span>}
      </div>
    </figure>
  );
}
