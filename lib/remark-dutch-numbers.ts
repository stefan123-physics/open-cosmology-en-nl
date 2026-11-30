/**
 * Dutch number style for the maths written in a Dutch lesson's text ($…$), docs/DUTCH-PLAN.md §3.5. A pair of
 * plugins around rehype-katex: remarkDutchNumbers draws each formula from dutchNumbers(tex) and remembers the original;
 * rehypeRestoreTex then puts the original TeX back in KaTeX's annotation, which read-aloud reads (lib/tex.ts).
 */
import { dutchNumbers } from "./tex";

type Node = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: Node[] };
type Pairs = { drawn: string; original: string }[];

export function remarkDutchNumbers(this: { data: (k: string, v?: unknown) => unknown }) {
  return (tree: Node, file: { data: Record<string, unknown> }) => {
    const pairs: Pairs = [];
    const walk = (n: Node) => {
      if ((n.type === "inlineMath" || n.type === "math") && typeof n.value === "string") {
        const drawn = dutchNumbers(n.value);
        pairs.push({ drawn, original: n.value });
        n.value = drawn;
        // remark-math also keeps a copy for the HTML in data.hChildren, made while parsing: change that one too.
        const copy = (n as { data?: { hChildren?: Node[] } }).data?.hChildren?.[0];
        if (copy?.type === "text") copy.value = drawn;
      }
      n.children?.forEach(walk);
    };
    walk(tree);
    file.data.dutchTex = pairs;
  };
}

export function rehypeRestoreTex() {
  return (tree: Node, file: { data: Record<string, unknown> }) => {
    const pairs = (file.data.dutchTex as Pairs | undefined) ?? [];
    let i = 0;
    const walk = (n: Node) => {
      if (n.type === "element" && n.tagName === "annotation" && n.properties?.encoding === "application/x-tex") {
        const text = n.children?.[0];
        // Same order as the maths in the text; a mismatch (never expected) leaves the annotation as drawn.
        const pair = pairs[i++];
        if (text?.type === "text" && pair && text.value === pair.drawn) text.value = pair.original;
        return;
      }
      n.children?.forEach(walk);
    };
    walk(tree);
  };
}
