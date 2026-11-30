import katex from "katex";
import { noTranslate } from "./katex-html";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Renders a plain string that may contain inline math between single dollar signs
 * ("The slope is $v = dx/dt$.") into safe HTML. Used for quiz and flashcard text
 * that lives in frontmatter.
 */
export function renderInlineTex(text: string, { dutch = false }: { dutch?: boolean } = {}): string {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts
    .map((part) => {
      if (part.length > 2 && part.startsWith("$") && part.endsWith("$")) {
        return katexHtml(part.slice(1, -1), { throwOnError: false, output: "htmlAndMathml" }, dutch);
      }
      return escapeHtml(part).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    })
    .join("");
}

export function renderDisplayTex(tex: string, { dutch = false }: { dutch?: boolean } = {}): string {
  return katexHtml(tex, { displayMode: true, throwOnError: false, output: "htmlAndMathml" }, dutch);
}

/**
 * Dutch number style in maths (docs/DUTCH-PLAN.md §3.5, D4): first every thousands separator {,} becomes a thin space,
 * only then every decimal point a comma ({,}, so KaTeX puts no space after it). In that order, 10{,}000 stays ten
 * thousand. Only for drawing: the TeX itself, which read-aloud, "In words" and the parity check use, stays English.
 */
export function dutchNumbers(tex: string): string {
  return tex.replace(/\{,\}/g, "\\,").replace(/(\d)\.(?=\d)/g, "$1{,}");
}

/** KaTeX's MathML annotation holds the TeX that read-aloud reads (lib/read-text.ts): put the original back there. */
export function restoreAnnotation(html: string, original: string): string {
  return html.replace(/(<annotation encoding="application\/x-tex">)[\s\S]*?(<\/annotation>)/, (_, a: string, b: string) => a + escapeHtml(original) + b);
}

function katexHtml(tex: string, options: katex.KatexOptions, dutch: boolean): string {
  const drawn = dutch ? dutchNumbers(tex) : tex;
  const html = katex.renderToString(drawn, options);
  return noTranslate(drawn === tex ? html : restoreAnnotation(html, tex));
}
