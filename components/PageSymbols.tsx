import katex from "katex";
import { dictionary, fill } from "@/lib/i18n/dict";
import type { Lang } from "@/lib/i18n/lang";
import { noTranslate } from "@/lib/katex-html";
import type { PageSymbol } from "@/lib/symbols";
import { ReadSymbolsButton } from "@/components/speech/ReadButtons";

/**
 * "Symbols on this page": every symbol the lesson uses, with its meaning here and how to say it.
 * The accessible counterpart of the tap-to-explain popups (components/SymbolPopups.tsx).
 * Its own speaker button reads each row as "name. meaning. Unit: …" (lib/read-text.ts reads .ps-row as one block);
 * the glyph and the "Say it" line are skipped there, since read-aloud already says the name.
 */
export function PageSymbols({ symbols, indexHref = "/symbols", lang = "en" }: { symbols: PageSymbol[]; indexHref?: string; lang?: Lang }) {
  if (!symbols.length) return null;
  const t = dictionary(lang);
  return (
    <section className="page-symbols" aria-labelledby="page-symbols-title" data-noread>
      <div className="section-head">
        <h2 id="page-symbols-title">{t["symbols.title"]}</h2>
        <ReadSymbolsButton />
      </div>
      <details>
        <summary>
          {symbols.length === 1 ? t["symbols.showOne"] : fill(t["symbols.show"], { n: symbols.length })}
        </summary>
        <dl>
          {symbols.map((s) => (
            <div key={s.id} className="ps-row">
              <dt>
                <span
                  className="ps-glyph"
                  data-noread
                  dangerouslySetInnerHTML={{ __html: noTranslate(katex.renderToString(s.display, { throwOnError: false })) }}
                />{" "}
                <a href={s.href} lang={s.nameLang}>
                  {s.name}
                </a>
                <span className="sr-only">.</span>
              </dt>
              <dd>
                {/* A meaning, name or unit not yet in Dutch is shown in English, marked so (docs/FINISH-PLAN.md 2b). */}
                {s.meaningLang ? <span lang="en">{s.meaning}</span> : s.meaning}{" "}
                {s.unit && (
                  <span className="ps-unit">
                    {fill(t["symbols.unit"], { unit: "\uE000" })
                      .split("\uE000")
                      .flatMap((part, i) => (i ? [<span key={i} lang={s.unitLang}>{s.unit}</span>, part] : [part]))}
                  </span>
                )}{" "}
                <span className="muted" data-noread>
                  {t["symbols.sayIt"]} “<span data-maths-words="">{s.spoken}</span>”{s.sounds && <> ({t["symbols.soundsLike"]} “{s.sounds}”)</>}.
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="muted" data-noread>
          {t["symbols.tapBefore"]} <a href={indexHref}>{t["symbols.tapLink"]}</a>.
        </p>
      </details>
    </section>
  );
}
