/**
 * Dutch number style for the maths written in a Dutch lesson's text ($…$), docs/DUTCH-PLAN.md §3.5. A pair of
 * remarkDutchNumbers draws each formula from dutchNumbers(tex) and remembers the original; rehypeMaths
 * (lib/rehype-maths.tsx) then puts the original TeX back in KaTeX's annotation, which read-aloud reads (lib/tex.ts).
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
