import { getSite } from "@/lib/content";
import { getDutch } from "@/lib/content-nl";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { type SearchDoc } from "@/lib/search";
import { summaryPlain } from "@/lib/summary";
import { glossary } from "@/lib/symbols";
import { glossaryHref, KIND_LABEL, loadGlossary } from "@/lib/glossary";
import { localCourse } from "@/lib/course-nl";
import { dictionary, fill, localUnit, localYearName } from "@/lib/i18n/dict";
import { lifespan, loadPeople } from "@/lib/people";

/**
 * The rows of the title search (components/Search.tsx) in one language. On /nl every address is a Dutch one, and a
 * lesson with a Dutch translation has its Dutch title and summary, and courses their Dutch texts (lib/course-nl.ts).
 */
export function searchDocs(lang: Lang): SearchDoc[] {
  const site = getSite();
  const dutch = lang === "nl" ? getDutch(site) : null;
  const t = dictionary(lang);
  const local = new Map(site.courses.map((c) => [c.id, localCourse(c, lang)]));
  /** "Lecture 3" / "College 3" */
  const unitN = (unit: string, n: string | number) => `${lang === "en" ? unit : localUnit(unit, lang).replace(/^./, (x) => x.toUpperCase())} ${n}`;
  const docs: SearchDoc[] = [
    ...site.pages.map((p) => {
      const course = local.get(p.course)!;
      return {
        kind: "page" as const,
        title: dutch?.bySlug.get(p.slug)?.fm.title ?? p.title,
        href: p.href,
        meta:
          course.kind === "highschool"
            ? `${fill(t["search.hsCourseMeta"], { course: `${course.ocwNumber} ${course.title}` })} · ${unitN(course.unit, `${course.block}.${p.lecture}`)}`
            : `${course.ocwNumber} ${course.title} · ${unitN(course.unit, p.lecture)}`,
        summary: summaryPlain(dutch?.bySlug.get(p.slug)?.fm.summary ?? p.summary, dutch?.bySlug.has(p.slug) ? "nl" : "en"),
        // The lesson text is searched by the full-text index (public/pagefind, scripts/build-search.mts).
        headings: [],
        body: "",
        role: course.role,
      };
    }),
    ...[...local.values()].map((c) => ({
      kind: "course" as const,
      title: c.kind === "highschool" ? `${c.ocwNumber}: ${c.title}` : `${c.ocwNumber} ${c.title}`,
      href: c.href,
      meta: c.kind === "highschool" ? t["search.hsMeta"] : `${localYearName(c.year, lang)} · ${c.term} · ${c.instructors.join(", ")}`,
      summary: c.description,
      headings: [],
      body: [c.description, c.cosmologyNeeds ?? "", ...c.syllabus.map((s) => s.title), ...c.themes.map((t) => `${t.title}. ${t.blurb}`)].join(" "),
      role: c.role,
    })),
    {
      kind: "page" as const,
      title: "High School Physics",
      href: "/highschool",
      meta: "Before Year I: nine blocks for beginners",
      summary: "Pre-university physics and maths, from a maths toolkit to the Big Bang, the CMB and dark matter.",
      headings: [],
      body: "high school beginner pre-university VWO blocks",
      role: "highschool",
    },
    {
      kind: "page" as const,
      title: "Symbols and notation",
      href: "/symbols",
      meta: "Glossary of every symbol used in the lessons",
      summary: "What each mathematical symbol means, how to say it, and where it is used.",
      headings: [],
      body: glossary(site)
        .map((s) => `${s.name} ${s.glyphs.join(" ")} ${s.spoken}. ${s.meanings.map((m) => m.text).join(" ")}`)
        .join(" "),
      role: "foundation",
    },
    {
      kind: "page" as const,
      title: "Glossary",
      href: "/glossary",
      meta: "Difficult words explained in plain English",
      summary: "Physics and maths terms, academic English and abbreviations: what each word means in each course.",
      headings: [],
      body: "glossary words definitions dictionary meaning my words saved",
      role: "foundation",
    },
    // Every glossary word: shown as a "Definition" row above the lesson titles (components/Search.tsx).
    ...loadGlossary().entries.map((e) => {
      const m = e.meanings.find((x) => !x.pages && !x.courses) ?? e.meanings[0];
      return {
        kind: "term" as const,
        title: e.term,
        href: glossaryHref(e),
        meta: `Definition · ${KIND_LABEL[e.kind]}`,
        summary: m?.short ?? "",
        headings: [],
        body: e.allForms.filter((f) => f !== e.term).join(" · "),
        role: "foundation",
      };
    }),
    {
      kind: "page" as const,
      title: "Review",
      href: "/review",
      meta: "Flashcards due today from every lesson",
      summary: "Spaced-repetition flashcards from all lessons, with export and import of your progress.",
      headings: [],
      body: "flashcards spaced repetition review again hard good easy due export import reset progress",
      role: "foundation",
    },
    {
      kind: "page" as const,
      title: "Accessibility",
      href: "/accessibility",
      meta: "Screen readers, keyboard, read-aloud, focus mode and more",
      summary: "How the site works with screen readers and the keyboard, and the reading options, focus mode and listening tools.",
      headings: [],
      body: "accessibility screen reader keyboard shortcuts focus mode read aloud listen to graph sound MathML reading options dyslexia font contrast text size",
      role: "foundation",
    },
    {
      kind: "page" as const,
      title: lang === "nl" ? "Mensen" : "People",
      href: "/people",
      meta: lang === "nl" ? "De mensen achter de ideeën" : "The people behind the ideas",
      summary: lang === "nl" ? "Korte levensbeschrijvingen met portretten, en de lessen waarin elk persoon voorkomt." : "Short biographies with portraits, and the lessons that mention each person.",
      headings: [],
      body: `people scientists biographies history portraits mensen wetenschappers ${loadPeople().map((p) => p.name).join(" ")}`,
      role: "foundation",
    },
    // Every person on /people (lib/people.ts): found by name, field or what they are known for.
    ...loadPeople().map((p) => {
      const bio = lang === "nl" ? p.bioNl : p.bio;
      return {
        kind: "page" as const,
        title: p.name,
        href: `/people#${p.id}`,
        meta: `${lang === "nl" ? "Persoon" : "Person"} · ${lifespan(p) ?? (lang === "nl" ? "wetenschapper van nu" : "present-day scientist")} · ${lang === "nl" ? p.fieldNl : p.field}`,
        summary: bio.split(/(?<=\.)\s/)[0],
        headings: [],
        body: bio,
        role: "foundation",
      };
    }),
  ];
  // Addresses in the reader's language (localHref leaves English ones as they are).
  return docs.map((d) => ({ ...d, href: localHref(d.href, lang) }));
}
