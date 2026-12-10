/**
 * Rehype plugin: links the first mention of each person of /people (data/people.json, lib/people.ts) in a page's
 * prose to their card: <a class="person-link" href="/people#<id>">Hubble</a>.
 *
 * Only a mention of the person counts, not a thing named after them, so a name is skipped when it is
 *  - joined to another word by a hyphen or dash (Bose–Einstein, Friedmann-Lemaître, Planck-satelliet);
 *  - preceded by "the"/"de"/"het" (the Hubble constant, the Planck satellite, de Hubble-telescoop);
 *  - followed (after an optional 's) by a number or one of NAMED_THING (Hubble's law, Planck units, Planck 2018).
 * A later plain mention on the page is then linked instead. Never inside headings, links, buttons, code, maths,
 * figures, captions or the MDX elements in SKIP_JSX. Runs before rehype-terms, which leaves links alone.
 */
import type { Person } from "./people";

type Node = {
  type: string;
  tagName?: string;
  name?: string;
  value?: string;
  children?: Node[];
  properties?: Record<string, unknown>;
};

const SKIP_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "a", "button", "code", "pre", "kbd", "samp", "figure", "figcaption", "svg", "math", "summary", "script", "style", "label", "select", "textarea", "sup", "sub", "cite", "q", "blockquote"]);
const SKIP_JSX = new Set(["Formula", "Plot", "VectorDiagram", "ExpansionDiagram", "ParallaxDiagram", "PhET", "Answer", "Hint", "Solution"]);

/** Words that, right after a name, show that the name labels a thing (English and Dutch). */
const NAMED_THING = new Set(
  (
    "law laws constant constants parameter parameters time radius radii length lengths mass masses limit limits telescope " +
    "satellite satellites space mission spectrum spectra distribution distributions equation equations unit units scale " +
    "scales flow diagram diagrams statistics condensate condensates function functions tension distance distances relation " +
    "relations sphere metric metrics solution solutions universe universes model models temperature horizon horizons data " +
    "results collaboration measurement measurements era epoch number numbers frequency curve curves effect principle tensor " +
    "tensors operator operators matrix matrices notation delta sea field fields transformation transformations series " +
    "transform theorem theorems integral integrals cloud belt diagram polynomial polynomials coefficient coefficients " +
    "gas gases particle particles radiation density densities rate wavelength energy point points sequence " +
    "variable variables survey project shift approximation picture equilibrium oscillator mechanics gauge identity " +
    "satelliet telescoop ruimtetelescoop constante constanten tijd straal massa grens vergelijking vergelijkingen " +
    "friction observatory occupation occupations level levels " +
    "verdeling eenheden metingen resultaten heelal ruimte temperatuur deeltjes"
  ).split(" "),
);
const ARTICLE = /(?:^|[^\p{L}])(?:the|The|a|A|an|An|de|De|het|Het|een|Een)\s+$/u;
const DASH = /[-‐‑‒–—]/;

function skipped(node: Node): boolean {
  if (node.type === "element") {
    if (SKIP_TAGS.has(node.tagName!)) return true;
    const cls = node.properties?.className;
    if (Array.isArray(cls) && cls.some((c) => typeof c === "string" && c.startsWith("katex"))) return true;
  }
  if ((node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") && SKIP_JSX.has(node.name ?? "")) return true;
  return node.type === "mdxFlowExpression" || node.type === "mdxTextExpression" || node.type === "raw";
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** True when the name at [index, index + length) in `value` names the person, not a thing named after them. */
export function mentionsPerson(value: string, index: number, length: number): boolean {
  const before = value.slice(0, index);
  const after = value.slice(index + length);
  if (DASH.test(before.slice(-1)) || DASH.test(after.slice(0, 1))) return false;
  if (ARTICLE.test(before)) return false;
  const next = after.match(/^(?:['’]s)?\s+([\p{L}\d]+)/u)?.[1];
  if (next && (/^\d/.test(next) || NAMED_THING.has(next.toLowerCase()))) return false;
  return true;
}

export type RehypePeopleOptions = {
  people: Person[];
  /** The address of a person's card in the page's language ("/people#hubble" or "/nl/people#hubble") */
  href: (person: Person) => string;
};

export default function rehypePeople(options: RehypePeopleOptions) {
  return (tree: Node) => {
    if (!options?.people?.length) return;
    // Names only: phrases such as "Penzias and Wilson" find a lesson for the People page but are not link text.
    const names = options.people.flatMap((p) => (p.link ?? p.match).filter((m) => !/\sand\s/.test(m)).map((m) => ({ name: m, person: p })));
    names.sort((a, b) => b.name.length - a.name.length);
    const re = new RegExp(`(?<![\\p{L}])(?:${names.map((n) => escape(n.name)).join("|")})(?![\\p{L}])`, "gu");
    const byName = new Map(names.map((n) => [n.name, n.person]));
    const linked = new Set<string>();
    type Hit = { parent: Node; text: Node; index: number; length: number; person: Person };
    const hits: Hit[] = [];

    const walk = (node: Node) => {
      if (skipped(node)) return;
      for (const child of node.children ?? []) {
        if (child.type !== "text") {
          walk(child);
          continue;
        }
        const value = child.value ?? "";
        for (const m of value.matchAll(re)) {
          const person = byName.get(m[0])!;
          if (linked.has(person.id) || !mentionsPerson(value, m.index!, m[0].length)) continue;
          linked.add(person.id);
          hits.push({ parent: node, text: child, index: m.index!, length: m[0].length, person });
        }
      }
    };
    walk(tree);

    const byText = new Map<Node, Hit[]>();
    for (const h of hits) byText.set(h.text, [...(byText.get(h.text) ?? []), h]);
    for (const [text, list] of byText) {
      const parent = list[0].parent;
      const value = text.value ?? "";
      const out: Node[] = [];
      let at = 0;
      for (const h of list.sort((a, b) => a.index - b.index)) {
        if (h.index > at) out.push({ type: "text", value: value.slice(at, h.index) });
        out.push({
          type: "element",
          tagName: "a",
          properties: { className: ["person-link"], href: options.href(h.person), dataPerson: h.person.id },
          children: [{ type: "text", value: value.slice(h.index, h.index + h.length) }],
        });
        at = h.index + h.length;
      }
      if (at < value.length) out.push({ type: "text", value: value.slice(at) });
      const kids = parent.children!;
      kids.splice(kids.indexOf(text), 1, ...out);
    }
  };
}
