import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import { MathHtml, rehypeMaths, rehypeMathsJsx } from "./rehype-maths";
import rehypeSections from "./rehype-sections";
import rehypeNoTranslate from "./rehype-no-translate";
import rehypeTerms from "./rehype-terms";
import rehypePeople from "./rehype-people";
import { loadPeople } from "./people";
import { remarkDutchNumbers } from "./remark-dutch-numbers";
import { getSite } from "./content";
import { pageTerms } from "./glossary";
import { pageEntries, termRank } from "./glossary-site";
import { dutchPageEntries, dutchPageTerms } from "./glossary-nl";
import { SectionHeading } from "@/components/SectionHeading";
import type { Page } from "./content";
import type { Reference } from "./schema";
import { Formula, type FormulaProps } from "@/components/Formula";
import { pageCapitals, texToSpeech } from "./speech";
import { pageSpoken } from "./symbols";
import { pageTex } from "./tex-scan";
import { Plot, type PlotProps } from "@/components/Plot";
import { PhET } from "@/components/PhET";
import { localSim } from "./phet";
import { WorkedExample, Step, Problem } from "@/components/WorkedExample";
import { VectorDiagram } from "@/components/VectorDiagram";
import type { VectorDiagramProps } from "./vector-layout";
import { Callout } from "@/components/Callout";
import { ExpansionDiagram } from "@/components/ExpansionDiagram";
import { ParallaxDiagram } from "@/components/ParallaxDiagram";
import { Exercise, Part, Hint, type ExerciseProps } from "@/components/exercise/Exercise";
import { Solution } from "@/components/exercise/Solution";
import { Answer, type AnswerProps } from "@/components/exercise/Answer";
import { renderInlineTex } from "./tex";
import { localHref, type Lang } from "./i18n/lang";

/** Resolve a citation key used by <Formula cite="…" />. */
export function resolveCite(page: Page, key: string): Reference | undefined {
  if (key === "mit") return { title: page.source.title, url: page.source.url };
  const reading = page.source.readings.find((_, i) => key === `reading${i + 1}`);
  if (reading) return reading;
  return page.references[key];
}

/**
 * A link written in a lesson ("[coordinate speed](/courses/8-286/cosmological-redshift)") on a page shown at a /nl
 * address goes to the /nl page too (docs/DUTCH-PLAN.md §3.1a, point 6). Files (anything with an extension) and
 * /wonder, which has no Dutch page (D13), keep their address; so do links to other sites and to #sections.
 */
export function lessonLink(href: string | undefined, lang: Lang): string | undefined {
  if (!href || lang === "en" || !href.startsWith("/") || href.startsWith("//")) return href;
  const path = href.split(/[?#]/)[0];
  if (/\.[a-z0-9]+$/i.test(path) || path === "/wonder" || path.startsWith("/wonder/")) return href;
  return localHref(href, lang);
}

/** Components available inside every MDX page, bound to that page's frontmatter. */
function componentsFor(page: Page, lang: Lang, dutch: boolean) {
  // Capitals said "capital R" on this page, the same as read-aloud and the symbol popups (lib/speech.ts).
  const capitals = pageCapitals(pageTex(page));
  // Spoken names that differ on this page ("v initial"), the same as read-aloud (lib/symbols.ts pageSpoken).
  const spoken = pageSpoken(page, dutch ? "nl" : "en");
  // Captions, titles and labels may hold inline maths ("computed from $a = F_\text{net}/m$"), rendered here like quiz
  // text, so the reader sees typeset maths and read-aloud reads it from TeX. `words` is the same text with the maths
  // in words, for places that take plain text only (aria labels, the "Read" buttons, the table of values).
  const math = (text?: string) =>
    text?.includes("$")
      ? { html: renderInlineTex(text, { dutch }), words: text.replace(/\$([^$]+)\$/g, (_, tex: string) => texToSpeech(tex, { capitals, spoken })) }
      : undefined;
  const caption = <P extends { caption?: string }>(props: P) => {
    const m = math(props.caption);
    return m ? { ...props, caption: m.words, captionHtml: m.html } : props;
  };
  const titled = <P extends { title?: string }>(props: P) => {
    const m = math(props.title);
    return m ? { ...props, title: m.words, titleHtml: m.html } : props;
  };
  return {
    MathHtml,
    Formula: (props: FormulaProps) => {
      const m = math(props.label);
      return <Formula {...props} label={m?.words ?? props.label} labelHtml={m?.html} resolved={resolveCite(page, props.cite)} capitals={capitals} spoken={spoken} dutch={dutch} lang={dutch ? "nl" : "en"} />;
    },
    Plot: (props: PlotProps) => <Plot {...caption(props)} />,
    PhET: (props: { id?: string; title?: string; height?: number }) => {
      const id = props.id ?? page.phet;
      const sim = id ? localSim(id) : undefined; // content:check guarantees a local copy exists
      return id && sim ? <PhET {...props} id={id} src={sim.file} version={sim.version} /> : null;
    },
    WorkedExample: (props: React.ComponentProps<typeof WorkedExample>) => <WorkedExample {...titled(props)} />,
    Step: (props: React.ComponentProps<typeof Step>) => <Step {...titled(props)} />,
    Problem,
    VectorDiagram: (props: VectorDiagramProps) => <VectorDiagram {...caption(props)} />,
    Callout: (props: React.ComponentProps<typeof Callout>) => <Callout {...titled(props)} lang={dutch ? "nl" : "en"} />,
    ExpansionDiagram: (props: { caption?: string }) => <ExpansionDiagram {...caption(props)} />,
    ParallaxDiagram: (props: { caption?: string }) => <ParallaxDiagram {...caption(props)} />,
    // Problem sets (docs/PROBLEM-SETS-DESIGN.md). Text that holds maths is rendered here, on the server.
    Exercise: (props: ExerciseProps) => <Exercise {...titled(props)} source={{ title: page.source.title, url: page.source.url }} lang={dutch ? "nl" : "en"} />,
    Part: (props: React.ComponentProps<typeof Part>) => <Part {...props} lang={dutch ? "nl" : "en"} />,
    Hint: (props: React.ComponentProps<typeof Hint>) => <Hint {...props} lang={dutch ? "nl" : "en"} />,
    Solution,
    Answer: (props: AnswerProps) => (
      <Answer
        {...props}
        labelHtml={props.label ? renderInlineTex(props.label, { dutch }) : undefined}
        choicesHtml={props.choices?.map((c) => renderInlineTex(c, { dutch }))}
        namesHtml={props.names && Object.fromEntries(Object.entries(props.names).map(([k, tex]) => [k, renderInlineTex(`$${tex}$`, { dutch })]))}
        textsHtml={Object.fromEntries(
          [...(props.mistakes ?? []).map((m) => m.hint), ...(props.alsoAccept ?? []).map((a) => a.note ?? "")]
            .filter((x) => x.includes("$"))
            .map((x) => [x, renderInlineTex(x, { dutch })]),
        )}
      />
    ),
    h2: SectionHeading,
    ...(lang === "en" ? {} : { a: (props: React.ComponentProps<"a">) => <a {...props} href={lessonLink(props.href, lang)} /> }),
  };
}

export async function renderPage(page: Page, { terms = true, lang = "en", dutch = false }: { terms?: boolean; lang?: Lang; dutch?: boolean } = {}) {
  // Glossary words with a meaning on this page are marked in the prose (lib/rehype-terms.ts, docs/GLOSSARY-PLAN.md).
  // A Dutch text is marked with the Dutch glossary (data/glossary-nl/, lib/glossary-nl.ts). `lang` is the language of
  // the address (an untranslated lesson at /nl is English text whose links still go to /nl pages). `dutch`: the text is
  // Dutch, so its maths is drawn with decimal commas (lib/tex.ts dutchNumbers, docs/DUTCH-PLAN.md §3.5).
  const site = getSite();
  const entries = !terms
    ? []
    : dutch
      ? dutchPageEntries(dutchPageTerms(site, page).map((t) => t.id))
      : pageEntries(pageTerms(site, page).map((t) => t.id));
  const { default: Content } = await evaluate(page.body, {
    ...(runtime as any),
    remarkPlugins: [remarkGfm, remarkMath, ...(dutch ? [remarkDutchNumbers] : [])],
    rehypePlugins: [
      // KaTeX, one HTML string per formula (lib/rehype-maths.tsx; it also restores the Dutch annotation).
      [rehypeMaths, { dutch }],
      rehypeNoTranslate,
      [rehypeSections, { introLabel: dutch ? "Inleiding" : "Introduction" }],
      // The first mention of each person of /people links to their card (lib/rehype-people.ts); before the glossary
      // marks, which leave links alone.
      [rehypePeople, { people: loadPeople(), href: (p: { id: string }) => localHref(`/people#${p.id}`, lang) }],
      [rehypeTerms, { entries, rank: (e: (typeof entries)[number]) => termRank(site, e), lang: dutch ? "nl" : "en" }],
      rehypeMathsJsx, // last: the drawn formulas become <MathHtml>
    ],
    development: false,
  });
  return <Content components={componentsFor(page, lang, dutch)} />;
}
