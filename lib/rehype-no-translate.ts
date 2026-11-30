/** `translate="no"` on the maths rehype-katex made (lib/katex-html.ts says why); runs right after rehype-katex. */
type Node = { type: string; children?: Node[]; properties?: Record<string, unknown> };

function walk(node: Node) {
  const cls = node.properties?.className;
  if (node.type === "element" && Array.isArray(cls) && (cls.includes("katex") || cls.includes("katex-display"))) {
    node.properties!.translate = "no";
    return; // everything inside is maths too
  }
  node.children?.forEach(walk);
}

export default function rehypeNoTranslate() {
  return (tree: Node) => walk(tree);
}
