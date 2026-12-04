import type { Reference } from "@/lib/schema";
import { MathText } from "@/components/MathText";
import { dictionary, fill } from "@/lib/i18n/dict";
import type { Lang } from "@/lib/i18n/lang";

export type ExerciseProps = {
  /** Unique on the page; also the anchor (#p1). */
  id: string;
  /** Plain words (maths spoken), for labels; titleHtml shows the maths (lib/mdx.tsx). */
  title: string;
  titleHtml?: string;
  /** MIT's points for the problem. */
  points?: number;
  /** MIT's own number, for the citation: "Problem 1". */
  mit?: string;
  /** MIT's extra credit. */
  optional?: boolean;
  children: React.ReactNode;
};

const pts = (n: number, lang: Lang) => (n === 1 ? dictionary(lang)["ex.pointOne"] : fill(dictionary(lang)["ex.points"], { n }));

/** One problem of a problem set (docs/PROBLEM-SETS-DESIGN.md §3): statement, hints, answer boxes and a solution. */
export function Exercise({ id, title, titleHtml, points, mit, optional, children, source, lang = "en" }: ExerciseProps & { source?: Reference; lang?: Lang }) {
  const t = dictionary(lang);
  return (
    <section className="exercise" id={id} aria-labelledby={`${id}-title`} data-label={title} data-points={points} data-optional={optional ? "" : undefined}>
      <header className="ex-head">
        <div>
          <span className="ex-tag">{optional ? t["ex.optional"] : t["ex.problem"]}</span>
          <h3 id={`${id}-title`}><MathText text={title} html={titleHtml} /></h3>
        </div>
        {points !== undefined && (
          <span className="ex-points">
            {pts(points, lang)}
            {optional && t["ex.extra"]}
          </span>
        )}
      </header>
      <div className="ex-body">{children}</div>
      {/* "After:" only for a problem adapted from the source (it has `mit`); our own problems carry no such line. */}
      {source && mit && (
        <div className="ex-cite" data-noread>
          {t["ex.after"]}{" "}
          {source.url ? (
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.title}
            </a>
          ) : (
            source.title
          )}
          {mit && <span>, {mit}</span>}
        </div>
      )}
    </section>
  );
}

/** One part of a multi-part problem; hints, answers and a solution may sit inside it. */
export function Part({ label, points, children, lang = "en" }: { label: string; points?: number; children: React.ReactNode; lang?: Lang }) {
  return (
    <div className="ex-part" role="group" aria-label={fill(dictionary(lang)["ex.part"], { label })} data-part={label} data-points={points}>
      <h4 className="ex-part-head">
        <span className="ex-part-label">({label})</span>
        {points !== undefined && <span className="ex-points">{pts(points, lang)}</span>}
      </h4>
      {children}
    </div>
  );
}

/**
 * A hint. Native <details>: works without JavaScript and by keyboard. Hints open one at a time: a later hint shows
 * only once the one before it is open (app/globals.css), and each is numbered by a CSS counter.
 * Read aloud only while open (lib/read-text.ts skips what is inside a closed <details>).
 */
export function Hint({ children, lang = "en" }: { children: React.ReactNode; lang?: Lang }) {
  return (
    <details className="ex-hint">
      <summary>
        <span className="ex-hint-name">{dictionary(lang)["ex.hint"]}</span>
      </summary>
      <div className="ex-hint-body">{children}</div>
    </details>
  );
}
