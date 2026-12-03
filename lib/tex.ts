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
  const drawn = tex.replace(/\{,\}/g, "\\,").replace(/(\d)\.(?=\d)/g, "$1{,}");
  return drawn === tex.replace(/\{,\}/g, "\\,") ? drawn : listSemicolons(drawn);
}

/**
 * Once a formula has decimal commas, a comma that separates two numbers, as in a point (0.577, 0.75) or an interval
 * [0.5, 2], would read as one more decimal comma: "(0,577, 0,75)". Dutch writes a semicolon there: "(0,577; 0,75)".
 * Only a bare comma between two numbers (a sign or ± may come first; \dots counts as a number in a list) of which at
 * least one has a decimal comma changes. A list of whole numbers (n = 1, 2, 3), a comma in a sub- or superscript group
 * (Ω_{m,0}) and a comma after a subscript digit (x_1, x_2) stay.
 */
function listSemicolons(tex: string): string {
  let out = "";
  let depth = 0;
  const scriptDepths: number[] = [];
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i];
    if (c === "\\") { out += c + (tex[i + 1] ?? ""); i++; continue; }
    if (c === "{") {
      depth++;
      if (tex[i - 1] === "_" || tex[i - 1] === "^") scriptDepths.push(depth);
      out += c;
      continue;
    }
    if (c === "}") {
      if (scriptDepths[scriptDepths.length - 1] === depth) scriptDepths.pop();
      depth--;
      out += c;
      continue;
    }
    if (c === "," && scriptDepths.length === 0) {
      const before = numberBefore(tex, i);
      const after = numberAfter(tex, i);
      if (before && after && (before === "decimal" || after === "decimal")) { out += ";"; continue; }
    }
    out += c;
  }
  return out;
}

type Item = "decimal" | "whole" | "dots" | null;

function numberBefore(tex: string, i: number): Item {
  let j = i - 1;
  while (j >= 0 && tex[j] === " ") j--;
  if (/\\(l|c)?dots$/.test(tex.slice(0, j + 1))) return "dots";
  if (j < 0 || !/\d/.test(tex[j])) return null;
  const end = j;
  while (j >= 0 && /[\d{},]/.test(tex[j])) j--; // the number, with its decimal comma {,} and thin spaces \,
  if (j >= 0 && (tex[j] === "_" || tex[j] === "^")) return null;
  return tex.slice(j + 1, end + 1).includes("{,}") ? "decimal" : "whole";
}

function numberAfter(tex: string, i: number): Item {
  const rest = tex.slice(i + 1).replace(/^(\s|\\[,;:!]|\\quad|\\qquad|\\pm|\\mp|-|\+)*/, "");
  if (/^\\(l|c)?dots/.test(rest)) return "dots";
  const m = /^\d[\d{},]*/.exec(rest);
  if (!m) return null;
  return /^\d+\{,\}\d/.test(m[0]) ? "decimal" : "whole";
}

/** KaTeX's MathML annotation holds the TeX that read-aloud reads (lib/read-text.ts): put the original back there. */
export function restoreAnnotation(html: string, original: string): string {
  return html.replace(/(<annotation encoding="application\/x-tex">)[\s\S]*?(<\/annotation>)/, (_, a: string, b: string) => a + escapeHtml(original) + b);
}

export function katexHtml(tex: string, options: katex.KatexOptions, dutch: boolean): string {
  const drawn = dutch ? dutchNumbers(tex) : tex;
  const html = katex.renderToString(drawn, options);
  return noTranslate(drawn === tex ? html : restoreAnnotation(html, tex));
}
