/**
 * The maths of a lesson's MDX ($…$ and display maths), drawn with KaTeX at build time as ONE string of HTML per formula
 * (docs/VERCEL-USAGE.md). It replaces rehype-katex, which turned KaTeX's HTML into hundreds of small elements per
 * formula: React then wrote every one of them into the page's RSC payload as JSON ("className", "style", "children"),
 * which made the inline maths 40 to 50 per cent of a lesson's payload and up to 1.6 MB on a problem set. A string goes
 * into the payload once, as plain text, like a <Formula> already does (components/Formula.tsx). The HTML on the page is
 * KaTeX's own output, the same as before.
 *
 *  - rehypeMaths (first): draws each formula with katexHtml() (lib/tex.ts): translate="no" on the outer element and,
 *    on a Dutch page, the original TeX back in the annotation that read-aloud reads (what rehypeRestoreTex and
 *    rehypeNoTranslate do for rehype-katex's elements). It leaves an empty <span class="katex"> (or "katex-display")
 *    holding the drawing in a property, so the plugins after it (sections, glossary marks) still see maths there.
 *  - rehypeMathsJsx (last): turns each such span into <MathHtml>, which writes the drawing back (lib/mdx.tsx).
 */
import katex from "katex";
import { katexHtml } from "./tex";

type Node = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: Node[]; position?: unknown; [k: string]: unknown };
type Pairs = { drawn: string; original: string }[];
type File = { data: Record<string, unknown>; message?: (reason: string, options?: unknown) => unknown };

const HTML_KEY = "dataMathHtml";
/** KaTeX's outer element after noTranslate(): its class (katex or katex-display) and everything inside it. */
const OUTER = /^<span translate="no" class="(katex(?:-display)?)">([\s\S]*)<\/span>$/;

const classes = (n: Node): unknown[] => (Array.isArray(n.properties?.className) ? (n.properties!.className as unknown[]) : []);
const text = (n: Node): string => (n.type === "text" ? (n.value ?? "") : (n.children ?? []).map(text).join(""));

export function rehypeMaths({ dutch = false }: { dutch?: boolean } = {}) {
  return (tree: Node, file: File) => {
    // remarkDutchNumbers (lib/remark-dutch-numbers.ts) drew each Dutch formula with decimal commas and kept the original
    // TeX, in the order of the formulas in the text.
    const pairs = (file.data.dutchTex as Pairs | undefined) ?? [];
    let next = 0;
    const visit = (node: Node) => {
      const kids = node.children;
      if (!kids) return;
      for (let i = 0; i < kids.length; i++) {
        const child = kids[i];
        // MDX components (<WorkedExample>, <Step>, <Callout> …) are mdxJsx nodes, not elements: their maths is drawn too.
        if (child.type !== "element") {
          visit(child);
          continue;
        }
        let scope = child;
        let cls = classes(child);
        let display = cls.includes("math-display");
        // Display maths is <pre><code class="language-math math-display">, as rehype-katex expects it.
        if (child.tagName === "pre" && child.children?.length === 1 && classes(child.children[0]).includes("language-math")) {
          scope = child;
          cls = classes(child.children[0]);
          display = true;
        } else if (!(cls.includes("language-math") || cls.includes("math-inline") || cls.includes("math-display"))) {
          visit(child);
          continue;
        }
        const drawn = text(scope);
        let original = drawn;
        if (dutch) {
          const pair = pairs[next++];
          if (pair && pair.drawn === drawn) original = pair.original;
        }
        kids[i] = render(drawn, original, display, dutch, file, scope);
      }
    };
    visit(tree);
  };
}

function render(drawn: string, original: string, displayMode: boolean, dutch: boolean, file: File, scope: Node): Node {
  let html: string;
  const options: katex.KatexOptions = { displayMode, output: "htmlAndMathml", throwOnError: true };
  try {
    // katexHtml draws the Dutch number style itself from the original TeX: the same drawing as `drawn`.
    html = katexHtml(original, options, dutch && original !== drawn);
  } catch (error) {
    // As rehype-katex: report it, then draw it leniently (content:check fails on TeX that KaTeX cannot typeset).
    file.message?.("Could not render math with KaTeX", { cause: error, place: scope.position, source: "rehype-maths" });
    html = katexHtml(original, { ...options, strict: "ignore", throwOnError: false }, dutch && original !== drawn);
  }
  const m = OUTER.exec(html);
  if (!m) throw new Error(`rehype-maths: unexpected KaTeX output for ${original}`);
  return { type: "element", tagName: "span", properties: { className: [m[1]], translate: "no", [HTML_KEY]: m[2] }, children: [] };
}

/** Last rehype plugin: each drawn formula becomes <MathHtml c="katex" html="…" />. */
export function rehypeMathsJsx() {
  return (tree: Node) => {
    const visit = (node: Node) => {
      node.children?.forEach((child, i) => {
        const html = child.type === "element" ? child.properties?.[HTML_KEY] : undefined;
        if (typeof html === "string") {
          node.children![i] = {
            type: "mdxJsxTextElement",
            name: "MathHtml",
            attributes: [
              { type: "mdxJsxAttribute", name: "c", value: (classes(child)[0] as string) ?? "katex" },
              { type: "mdxJsxAttribute", name: "html", value: html },
            ],
            children: [],
          };
        } else visit(child);
      });
    };
    visit(tree);
  };
}

/** The component <MathHtml> renders: KaTeX's outer element with its drawing inside, as one string. */
export function MathHtml({ c, html }: { c: string; html: string }) {
  return <span className={c} translate="no" dangerouslySetInnerHTML={{ __html: html }} />;
}
