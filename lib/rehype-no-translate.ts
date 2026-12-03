/** `translate="no"` on the maths (lib/katex-html.ts says why); runs right after rehypeMaths (lib/rehype-maths.tsx),
 *  which already sets it: this one stays for any other KaTeX element in the tree. */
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
