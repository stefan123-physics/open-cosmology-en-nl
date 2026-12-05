import { LETTERS } from "@/lib/glossary-site";

/**
 * The A to Z bar of the glossary (sticky under the slim bar). Letters without words are shown faded and are not
 * links, so they are not in the Tab order.
 */
/** `base`: "/nl/glossary" on the Dutch pages. */
export function LetterBar({ counts, current, base = "/glossary", lang = "en" }: { counts: Map<string, number>; current?: string; base?: string; lang?: "en" | "nl" }) {
  const nl = lang === "nl";
  return (
    <nav className="gl-letters" aria-label={nl ? "Woordenlijst per letter" : "Glossary by letter"} data-noread>
      <ul>
        {LETTERS.map((l) => {
          const n = counts.get(l) ?? 0;
          const label = l === "0-9" ? "0–9" : l.toUpperCase();
          return (
            <li key={l}>
              {n === 0 ? (
                <span className="gl-letter empty" aria-hidden="true" title={nl ? "Nog geen woorden" : "No words yet"}>
                  {label}
                </span>
              ) : (
                <a
                  className={`gl-letter ${l === current ? "on" : ""}`}
                  href={`${base}/${l}`}
                  aria-current={l === current ? "page" : undefined}
                  aria-label={`${label}: ${n} ${n === 1 ? (nl ? "woord" : "word") : nl ? "woorden" : "words"}`}
                >
                  {label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
