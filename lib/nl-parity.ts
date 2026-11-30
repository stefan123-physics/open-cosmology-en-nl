/**
 * The parity check (docs/DUTCH-PLAN.md §3.4): a Dutch page may change words, never physics. Compared with its English
 * page, it must have
 *   - the same components (Formula, Plot, Answer, Step, …) in the same order, with the same attributes; only text for
 *     the reader may differ (TEXT_KEYS: labels, captions, titles, hints, notes, choices with the same count);
 *   - the same number of `##` sections;
 *   - the same inline maths, as a multiset (Dutch word order may move it), counting maths inside captions and labels;
 *   - the same numbers in the prose and in the translated frontmatter, as a multiset, after removing thousands
 *     separators (English 20,000 or 20 000; Dutch 20 000) and reading a Dutch decimal comma as a point; an English
 *     century ("the 1800s") counts as its Dutch ordinal ("de 19e eeuw").
 * Words in a `\text{}` that stands on its own may be translated (STIJL.md §3: "\text{time}" → "\text{tijd}"), so maths
 * is compared with those words left out (`maskWords`). Unit symbols (`\text{km/s}`) and labels after `_` or `^`
 * (`T_\text{CMB}`, symbol names) are still compared; written-out unit words (year, light-year) may be translated.
 * Run by `content:check` only (scripts/check-content.ts), so the site's server code never loads it.
 */
import type { Page } from "./content";
import type { DutchPage } from "./content-nl";
import { unitWord } from "./speech";

/** Attribute and object keys whose string value is text for the reader, translated freely. */
const TEXT_KEYS = new Set(["label", "caption", "title", "xLabel", "yLabel", "hint", "note", "kicker", "alt", "unit", "why"]);
/** Keys holding a list of reader texts: translated, but the count must stay. */
const TEXT_LIST_KEYS = new Set(["choices"]);
/** estree/mdast bookkeeping that differs between any two files. */
const POSITION_KEYS = new Set(["position", "loc", "range", "start", "end", "comments", "raw"]);

type Node = { type: string; name?: string | null; value?: unknown; depth?: number; children?: Node[]; attributes?: Attr[]; data?: { estree?: unknown } };
type Attr = { type: string; name?: string; value?: string | null | { type: string; value: string; data?: { estree?: unknown } } };

type Shape = {
  /** One signature per component, in order: name and its attributes with reader text blanked */
  components: { name: string; sig: string }[];
  sections: number;
  maths: string[];
  numbers: string[];
};

/** Unit words written out, which a translator may translate (only unit symbols are fixed). */
const WRITTEN_UNITS = new Set(["year", "years", "light-year", "light-years"]);
const OTHER_UNITS = new Set(["°C", "°", "%"]);
/** Is the content of a `\text{}` a unit (or units), such as "m", "km/s", "kg m^2", "kWh"? */
function isUnitText(x: string): boolean {
  const tokens = x.split(/[\s/·⋅.^()\-\d{}\\,~]+/).filter(Boolean);
  return tokens.length > 0 && tokens.every((t) => OTHER_UNITS.has(t) || (unitWord(t) !== undefined && !WRITTEN_UNITS.has(t)));
}

/**
 * TeX with the words of every free-standing `\text{…}` left out, so a translated word compares equal (STIJL.md §3).
 * Kept: units, labels after `_` or `^` (symbol names), and contents without letters.
 */
export function maskWords(tex: string): string {
  return tex.replace(/\\text\s*\{([^{}]*)\}/g, (whole: string, inner: string, at: number) => {
    if (/[_^]\s*\{?\s*$/.test(tex.slice(0, at)) || !/\p{L}/u.test(inner) || isUnitText(inner.trim())) return whole;
    return "\\text{…}";
  });
}

const maths = (s: string) => [...s.matchAll(/\$([^$]+)\$/g)].map((m) => maskWords(m[1].trim()));

/** Numbers in a piece of prose, normalised: no thousands separators, a point for decimals. */
export function proseNumbers(text: string, lang: "en" | "nl"): string[] {
  let t = text.replace(/\$[^$]+\$/g, " ");
  // The English term in brackets at its first use (STIJL.md §2) repeats a number of the Dutch term: "3-sfeer (3-sphere)".
  if (lang === "nl") t = t.replace(/\(\d+-[A-Za-z][A-Za-z-]*\)/g, " ");
  t =
    lang === "en"
      ? t
          .replace(/(\d)[,    ](?=\d{3}(?!\d))/g, "$1")
          // a decimal comma in English text (a page about notation: "3,24 rather than 3.24")
          .replace(/(\d),(?=\d{1,2}(?!\d))/g, "$1.")
          // "the 1800s" is "de 19e eeuw" in Dutch
          .replace(/\b(\d{1,2})00s\b/g, (_, c: string) => `${Number(c) + 1}e`)
      :t.replace(/(\d)[    ](?=\d{3}(?!\d))/g, "$1").replace(/(\d),(?=\d)/g, "$1.");
  return [...t.matchAll(/\d+(?:\.\d+)?/g)].map((m) => m[0]);
}

/** A JSON-like copy of an estree node or attribute value with reader text blanked and positions dropped. */
function normalise(v: unknown, key: string | undefined, out: Shape): unknown {
  if (Array.isArray(v)) return v.map((x) => normalise(x, key, out));
  if (v === null || typeof v !== "object") return v;
  const n = v as Record<string, unknown>;
  if (n.type === "Property") {
    const k = n.key as { name?: string; value?: string };
    const name = k.name ?? String(k.value);
    return { key: name, value: blank(n.value, name, out) };
  }
  const copy: Record<string, unknown> = {};
  for (const [k, x] of Object.entries(n)) if (!POSITION_KEYS.has(k)) copy[k] = normalise(x, key, out);
  return copy;
}

/** The value of a reader-text key: its maths is kept (as part of the maths multiset), the words are not compared. */
function blank(v: unknown, key: string, out: Shape): unknown {
  const node = v as { type?: string; value?: unknown; elements?: unknown[] };
  if (TEXT_KEYS.has(key) && node?.type === "Literal" && typeof node.value === "string") {
    out.maths.push(...maths(node.value));
    return "<text>";
  }
  if (TEXT_LIST_KEYS.has(key) && node?.type === "ArrayExpression") {
    for (const e of node.elements ?? []) {
      const s = (e as { value?: unknown })?.value;
      if (typeof s === "string") out.maths.push(...maths(s));
    }
    return `<${node.elements?.length ?? 0} texts>`;
  }
  return normalise(v, key, out);
}

function attrSig(a: Attr, out: Shape): unknown {
  const name = a.name ?? "{…}";
  const v = a.value;
  if (typeof v === "string") {
    if (TEXT_KEYS.has(name)) {
      out.maths.push(...maths(v));
      return [name, "<text>"];
    }
    return [name, name === "tex" ? maskWords(v) : v];
  }
  if (v && typeof v === "object") {
    const program = v.data?.estree as { body?: { expression?: unknown }[] } | undefined;
    const expr = program?.body?.[0]?.expression;
    return [name, expr ? blank(expr, name, out) : v.value];
  }
  return [name, true];
}

function shapeOf(tree: Node, lang: "en" | "nl"): Shape {
  const out: Shape = { components: [], sections: 0, maths: [], numbers: [] };
  const walk = (n: Node) => {
    if (n.type === "mdxJsxFlowElement" || n.type === "mdxJsxTextElement") {
      const attrs = (n.attributes ?? []).map((a) => attrSig(a, out)).sort((x, y) => JSON.stringify(x).localeCompare(JSON.stringify(y)));
      out.components.push({ name: n.name ?? "<>", sig: JSON.stringify(attrs) });
    } else if (n.type === "heading" && n.depth === 2) out.sections++;
    else if (n.type === "inlineMath" || n.type === "math") out.maths.push(maskWords(String(n.value).trim()));
    else if (n.type === "text") out.numbers.push(...proseNumbers(String(n.value), lang));
    n.children?.forEach(walk);
  };
  walk(tree);
  return out;
}

/** Items of `a` not in `b`, as multisets. */
function minus(a: string[], b: string[]): string[] {
  const left = new Map<string, number>();
  for (const x of b) left.set(x, (left.get(x) ?? 0) + 1);
  const out: string[] = [];
  for (const x of a) {
    const k = left.get(x) ?? 0;
    if (k > 0) left.set(x, k - 1);
    else out.push(x);
  }
  return out;
}

const list = (xs: string[], max = 6) => xs.slice(0, max).map((x) => `"${x}"`).join(", ") + (xs.length > max ? ` and ${xs.length - max} more` : "");

/** The texts of the frontmatter that a Dutch file translates, English and Dutch, for the maths and numbers check. */
function frontmatterTexts(en: Page, nl: DutchPage): { en: string[]; nl: string[] } {
  const fm = nl.fm;
  const e: string[] = [en.title];
  const d: string[] = [fm.title];
  if (fm.summary !== undefined) {
    e.push(en.summary ?? "");
    d.push(fm.summary);
  }
  en.quiz.forEach((q, i) => {
    e.push(q.question, ...q.choices, q.explanation ?? "");
    const t = fm.quiz[i];
    if (t) d.push(t.question, ...t.choices, t.explanation ?? "");
  });
  if (fm.flashcards && en.flashcards) {
    for (const c of en.flashcards) e.push(c.front, c.back);
    for (const c of fm.flashcards) d.push(c.front, c.back);
  }
  en.leadsTo.forEach((l, i) => {
    if (fm.leadsTo[i] != null) {
      e.push(l.why ?? "");
      d.push(fm.leadsTo[i]!);
    }
  });
  return { en: e, nl: d };
}

/** Every difference that breaks parity; an empty list means the Dutch page says the same physics. */
export async function checkParity(en: Page, nl: DutchPage): Promise<string[]> {
  const [{ createProcessor }, { default: remarkMath }] = await Promise.all([import("@mdx-js/mdx"), import("remark-math")]);
  const processor = createProcessor({ remarkPlugins: [remarkMath] });
  const parse = (s: string) => processor.parse(s) as unknown as Node;
  let nlTree: Node;
  try {
    nlTree = parse(nl.body);
  } catch (e) {
    return [`the Dutch text is not valid MDX: ${(e as Error).message}`];
  }
  const a = shapeOf(parse(en.body), "en");
  const b = shapeOf(nlTree, "nl");
  const problems: string[] = [];

  // Components: same list, same order, same attributes apart from reader text.
  const n = Math.max(a.components.length, b.components.length);
  for (let i = 0; i < n; i++) {
    const x = a.components[i];
    const y = b.components[i];
    if (x && y && x.name === y.name && x.sig === y.sig) continue;
    if (!x || !y || x.name !== y.name) {
      problems.push(
        `component ${i + 1}: English has ${x ? `<${x.name}>` : "nothing"}, Dutch ${y ? `<${y.name}>` : "nothing"} (${a.components.length} components in English, ${b.components.length} in Dutch); components must stay in the English order`,
      );
    } else {
      const ex = JSON.parse(x.sig) as [string, unknown][];
      const nx = JSON.parse(y.sig) as [string, unknown][];
      const names = [...new Set([...ex, ...nx].map(([k]) => k))].filter(
        (k) => JSON.stringify(ex.find(([q]) => q === k)) !== JSON.stringify(nx.find(([q]) => q === k)),
      );
      problems.push(`<${x.name}> (component ${i + 1}) differs from English in ${names.map((k) => `"${k}"`).join(", ")}: only labels, captions, titles, hints and notes may be translated`);
    }
    if (problems.length >= 5) break;
  }

  if (a.sections !== b.sections) problems.push(`${b.sections} "##" sections, the English page ${a.sections}`);

  const fm = frontmatterTexts(en, nl);
  const mathsEn = [...a.maths, ...fm.en.flatMap(maths)];
  const mathsNl = [...b.maths, ...fm.nl.flatMap(maths)];
  const lostMaths = minus(mathsEn, mathsNl);
  const newMaths = minus(mathsNl, mathsEn);
  if (lostMaths.length) problems.push(`maths of the English page missing or changed: ${list(lostMaths.map((m) => `$${m}$`))}`);
  if (newMaths.length) problems.push(`maths not on the English page: ${list(newMaths.map((m) => `$${m}$`))}`);

  const numsEn = [...a.numbers, ...fm.en.flatMap((t) => proseNumbers(t, "en"))];
  const numsNl = [...b.numbers, ...fm.nl.flatMap((t) => proseNumbers(t, "nl"))];
  const lostNums = minus(numsEn, numsNl);
  const newNums = minus(numsNl, numsEn);
  if (lostNums.length) problems.push(`numbers in the English text missing or changed in the Dutch text: ${list(lostNums)} (STIJL.md §4: digits where English has digits)`);
  if (newNums.length) problems.push(`numbers in the Dutch text that the English text does not have: ${list(newNums)}`);
  return problems;
}
