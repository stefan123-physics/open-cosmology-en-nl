import Link from "@/components/ui/Link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cosmologyDestinations, courseOf, getSite, isLesson, orderedPages, practiceFor, readingPath, yearHref, type Page } from "@/lib/content";
import { renderPage } from "@/lib/mdx";
import { renderInlineTex } from "@/lib/tex";
import { shareMetadata } from "@/lib/share";
import { CourseNav } from "@/components/CourseNav";
import { Credit } from "@/components/Credit";
import { MathText } from "@/components/MathText";
import { summaryHtml, summaryPlain } from "@/lib/summary";
import { LinkBar, LinkBars } from "@/components/LinkBar";
import { Quiz } from "@/components/Quiz";
import { Flashcards } from "@/components/Flashcards";
import { pageCards } from "@/lib/page-cards";
import { FocusToggle } from "@/components/a11y/FocusToggle";
import { ReadPageControls } from "@/components/speech/ReadButtons";
import { OnThisPage } from "@/components/OnThisPage";
import { extractHeadings } from "@/lib/headings";
import { PageProgress } from "@/components/progress/PageProgress";
import { SetProgress } from "@/components/progress/SetProgress";
import { PageSymbols } from "@/components/PageSymbols";
import { SymbolPopups } from "@/components/SymbolPopups";
import { pageSpoken, symbolHref, symbolsOnPage } from "@/lib/symbols";
import { pageTerms, panelTerms } from "@/lib/glossary";
import { dutchPageTerms } from "@/lib/glossary-nl";
import { TermPanel } from "@/components/terms/TermPanel";
import { PageTerms } from "@/components/PageTerms";
import { SITE_URL } from "@/lib/site-url";
import { getDutch, localPage } from "@/lib/content-nl";
import { localCourse } from "@/lib/course-nl";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { dictionary, fill, localUnit, localYearName } from "@/lib/i18n/dict";

/** The lesson page in either language (docs/DUTCH-PLAN.md §3.1a): app/courses/…, app/highschool/… and app/nl/… call it. */

export type LessonParams = { course: string; slug: string };
type Params = LessonParams;

export function findLesson(params: Params) {
  const site = getSite();
  const page = site.pageBySlug.get(params.slug);
  if (!page || page.courseSlug !== params.course) return null;
  return { site, page, course: courseOf(site, page) };
}

/**
 * Metadata of a lesson in one language (docs/DUTCH-PLAN.md §3.1a). A Dutch address that shows the English text
 * (no translation yet, §3.3) is not indexed, so search engines keep sending readers to the English page.
 */
export function lessonMetadata(params: Params, lang: Lang): Metadata {
  const found = findLesson(params);
  if (!found) return {};
  const { page, translated } = localPage(found.site, found.page, lang);
  const title = `${page.title} (${found.course.id})`;
  // hreflang: a lesson with a Dutch translation names both versions, from either address.
  const hasDutch = getDutch(found.site).bySlug.has(found.page.slug);
  const alternates = hasDutch ? { alternates: { languages: { en: found.page.href, nl: localHref(found.page.href, "nl") } } } : {};
  return {
    title,
    description: summaryPlain(page.summary, translated ? lang : "en"),
    ...shareMetadata(title, summaryPlain(page.summary, translated ? lang : "en"), "article"),
    ...alternates,
    ...(translated ? {} : { robots: { index: false } }),
  };
}

/** A lesson or problem set in one language: the English routes pass "en", the routes under app/nl/ pass "nl". */
export async function renderLesson(params: Params, lang: Lang) {
  const found = findLesson(params);
  if (!found) notFound();
  const { site, course } = found;
  const local = localPage(site, found.page, lang);
  const page = local.page;
  /** Links to other pages stay in the reader's language, with the Dutch title where a translation exists. */
  const href = (h: string) => localHref(h, lang);
  const dutch = lang === "nl" ? getDutch(site) : null;
  const titleOf = (p: { slug: string; title: string }) => dutch?.bySlug.get(p.slug)?.fm.title ?? p.title;
  const englishHref = found.page.href;
  const t = dictionary(lang);
  /** The course's unit as a word: "Lecture" in English, "college" in Dutch. */
  const unit = (u: string) => localUnit(u, lang);
  /** A course's title in the page's language (lib/course-nl.ts), with the language of the text: the lesson around it
   *  may be an untranslated (lang="en") one, so on a Dutch page it is always named. */
  const courseTitle = (c: typeof course) => {
    const l = localCourse(c, lang);
    return { title: l.title, lang: lang === "en" ? undefined : l.textLang.title };
  };
  /** A syllabus entry's title in the page's language, marked with its language on a Dutch page. */
  const entryTitle = (c: typeof course, lecture: number) => {
    const l = localCourse(c, lang);
    const text = l.syllabus.find((e) => e.lecture === lecture)?.title ?? "";
    return <span lang={lang === "en" ? undefined : (l.textLang.syllabus.get(lecture) ?? "en")}>{text}</span>;
  };
  const setLabel = (p: Page) => (p.kind === "problems" && p.set !== undefined ? fill(t["set.name"], { n: p.set }) : titleOf(p));

  const fullPath = readingPath(site, page.slug);
  const directDependents = (site.dependents.get(page.slug) ?? []).map((s) => site.pageBySlug.get(s)!);
  const cosmology = course.role === "cosmology" ? [] : cosmologyDestinations(site, page);
  const practice = practiceFor(site, page);
  const ordered = orderedPages(site);
  const idx = ordered.findIndex((p) => p.slug === page.slug);
  const prev = ordered[idx - 1];
  const next = ordered[idx + 1];
  // "Report a mistake": a GitHub issue with the page named. Only page details go in the link, never anything about the reader.
  const reportUrl =
    "https://github.com/stefan123-physics/open-cosmology-en-nl/issues/new?" +
    new URLSearchParams({
      title: `Mistake: ${page.title} (${course.id})`,
      body: `Page: ${SITE_URL}${page.href}${lang === "en" ? "" : ` (English text: ${SITE_URL}${englishHref})`}
Source: ${page.source.title}

What is wrong (and, if you know, what it should be):
`,
    }).toString();

  /** "8.286 · Lecture 3": where a linked page sits in the programme. */
  const where = (p: { course: string; lecture: number }) =>
    `${p.course} · ${unit(site.courseById.get(p.course)?.unit ?? "Lecture")} ${p.lecture}`;

  // Written prerequisites link to their page; a planned one (named in a lesson list, not written yet: possible while
  // two people write different blocks, docs/TWO-PC-WORKFLOW.md) links to its row on the block page, marked "coming".
  const prerequisites = page.prerequisites.flatMap((s): { slug: string; href: string; title: React.ReactNode; sub: string }[] => {
    const p = site.pageBySlug.get(s);
    if (p) return [{ slug: p.slug, href: href(p.href), title: titleOf(p), sub: where(p) }];
    const pl = site.planned.get(s);
    if (!pl) return [];
    const label = pl.course.kind === "highschool" ? `${pl.course.block}.${pl.entry.lecture}` : `${pl.entry.lecture}`;
    return [{ slug: s, href: href(`${pl.course.href}#sec-${String(pl.entry.lecture).replace(".", "-")}`), title: entryTitle(pl.course, pl.entry.lecture), sub: fill(t["lesson.planned"], { where: `${pl.course.ocwNumber} · ${unit(pl.course.unit)} ${label}` }) }];
  });

  const nlTex = { dutch: local.lang === "nl" };
  const quiz = page.quiz.map((q) => ({
    question: renderInlineTex(q.question, nlTex),
    choices: q.choices.map((c) => renderInlineTex(c, nlTex)),
    answer: q.answer,
    explanation: q.explanation ? renderInlineTex(q.explanation, nlTex) : undefined,
  }));
  const cards = pageCards(page, local.lang === "nl" ? { english: found.page } : undefined);

  // Glossary marks in the language of the text: a Dutch text uses the Dutch glossary (data/glossary-nl/).
  const content = await renderPage(page, { lang, dutch: local.lang === "nl" });
  const headings = extractHeadings(page.body);
  // In the page's language: Dutch meanings and names where translated, else English marked lang="en" (lib/symbols.ts).
  const symbols = symbolsOnPage(page, (id) => href(symbolHref(id, page.yearNumber)), lang);
  // Glossary words with a meaning here (docs/GLOSSARY-PLAN.md): marked in the prose by lib/rehype-terms.ts.
  const terms = local.lang === "nl" ? dutchPageTerms(site, page) : pageTerms(site, page);
  // Spoken names that differ on this page ("v initial"): read-aloud reads them from data-spoken (lib/read-text.ts).
  const spokenNames = pageSpoken(page, local.lang);
  const spokenJson = Object.keys(spokenNames).length ? JSON.stringify(spokenNames) : undefined;

  return (
    <div className="topic-layout" lang={lang === "en" ? undefined : local.lang}>
      <aside className="topic-sidebar">
        <CourseNav site={site} course={course} current={page.slug} lang={lang} />
      </aside>

      <article className="topic" data-read-root data-path={page.href} data-next-href={next && href(next.href)} data-spoken={spokenJson}>
        <nav className="breadcrumbs" aria-label={t["lesson.breadcrumb"]} data-noread>
          <Link href={href("/courses")}>{t["nav.programme"]}</Link> › <Link href={yearHref(course.year, lang)}>{localYearName(course.year, lang)}</Link> › <Link href={href(course.href)}>
            {course.ocwNumber} <span lang={courseTitle(course).lang}>{courseTitle(course).title}</span>
          </Link>{" "}
          ›{" "}
          <span>
            {lang === "en" ? course.unit : localUnit(course.unit, lang).replace(/^./, (c) => c.toUpperCase())} {course.kind === "highschool" ? `${course.block}.${page.lecture}` : page.lecture}
          </span>
        </nav>

        {lang === "nl" && !local.translated && (
          <p className="lang-note" lang="nl" data-noread>
            Deze les is nog niet vertaald. Je leest de Engelse tekst; menu&apos;s en knoppen volgen later in het Nederlands.
          </p>
        )}
        {local.stale && (
          <p className="lang-note" lang="nl" data-noread>
            De Engelse les is gewijzigd sinds deze vertaling.{" "}
            <Link href={englishHref} hrefLang="en">
              Lees de Engelse les
            </Link>{" "}
            voor de nieuwste tekst.
          </p>
        )}

        <header className="topic-header">
          <h1>{page.title}</h1>
          {page.summary && (
            <p className="topic-summary">
              <MathText text={page.summary} html={summaryHtml(page.summary, { dutch: local.lang === "nl" })} />
            </p>
          )}
          <div className="topic-source" data-noread>
            <LinkBar
              href={page.source.url}
              external
              newTabText={t["link.newTab"]}
              kicker={
                course.kind === "highschool"
                  ? fill(t["lesson.sourceHighSchool"], { n: `${course.block}.${page.lecture}` })
                  : course.kind === "textbook"
                    ? fill(t["lesson.sourceTextbook"], { book: course.title, unit: unit(course.unit).toLowerCase(), n: page.lecture })
                    : fill(t["lesson.sourceMit"], { course: course.ocwNumber, unit: unit(course.unit).toLowerCase(), n: page.lecture })
              }
              title={page.source.title}
              sub={
                course.kind === "highschool"
                  ? t["lesson.sourceSubHighSchool"]
                  : course.kind === "textbook"
                    ? fill(t["lesson.sourceSubTextbook"], { authors: course.instructors.join(", "), publisher: course.publisher ?? "", year: course.term })
                    : t["lesson.sourceSubMit"]
              }
            />
            {page.status === "draft" && (
              <span className="badge" title={t["lesson.draftTitle"]}>
                {t["lesson.draft"]}
              </span>
            )}
            {local.lang === "nl" && local.status === "draft" && (
              <span className="badge" title="Deze vertaling is nog niet nagekeken naast de Engelse tekst">
                Conceptvertaling
              </span>
            )}
          </div>
          <div className="lesson-tools">
            <ReadPageControls />
            <FocusToggle />
          </div>
          {page.kind === "problems" ? (
            <SetProgress slug={page.slug} href={page.href} title={page.title} />
          ) : (
            <PageProgress slug={page.slug} href={page.href} title={page.title} />
          )}
        </header>

        {prerequisites.length > 0 && (
          <section className="prereqs" aria-labelledby="prereq-title" data-noread>
            <h2 id="prereq-title">{t["lesson.prereqs"]}</h2>
            <LinkBars>
              {prerequisites.map((p) => (
                <li key={p.slug}>
                  <LinkBar href={p.href} title={p.title} sub={p.sub} />
                </li>
              ))}
            </LinkBars>
            {fullPath.length > prerequisites.length && (
              <details>
                <summary>{fill(t["lesson.fullPath"], { n: fullPath.length })}</summary>
                <ol>
                  {fullPath.map((p) => (
                    <li key={p.slug}>
                      <Link href={href(p.href)}>{titleOf(p)}</Link> <span className="muted">({p.course})</span>
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </section>
        )}

        <OnThisPage headings={headings} variant="inline" />

        <div className="prose" id="article-body">
          {content}
        </div>

        <PageSymbols symbols={symbols} indexHref={href("/symbols")} lang={lang} />
        <PageTerms terms={terms} lang={lang} />
        <SymbolPopups symbols={symbols} />
        {terms.length > 0 && <TermPanel terms={panelTerms(terms)} />}

        {(directDependents.length > 0 || cosmology.length > 0) && (
          <section className="leads-to" aria-labelledby="leads-title" data-noread>
            <h2 id="leads-title">{t["lesson.leadsTo"]}</h2>
            {cosmology.length > 0 && (
              <>
                <h3>{t["lesson.inCosmology"]}</h3>
                {(() => {
                  // Foundation pages can feed dozens of cosmology pages: show the first few, the rest on request.
                  const SHOWN = 5;
                  // A leadsTo "why" may hold $…$ maths, typeset as in the summary.
                  const maths = (text: string) =>
                    text.includes("$") ? <MathText text={text} html={summaryHtml(text, { dutch: local.lang === "nl" })} /> : text;
                  const bar = (l: (typeof cosmology)[number], i: number) =>
                    l.kind === "page" ? (
                      <li key={i}>
                        <LinkBar href={href(l.page.href)} title={titleOf(l.page)} sub={l.why ? maths(l.why) : where(l.page)} />
                      </li>
                    ) : (
                      <li key={i}>
                        <LinkBar
                          href={href(l.course.href)}
                          title={
                            <>
                              {`${l.course.id} ${unit(l.course.unit)} ${l.entry.lecture}: `}
                              {entryTitle(l.course, l.entry.lecture)}
                            </>
                          }
                          sub={l.why ? maths(fill(t["lesson.pagePlannedWhy"], { why: l.why })) : t["lesson.pagePlanned"]}
                        />
                      </li>
                    );
                  return (
                    <>
                      <LinkBars>{cosmology.slice(0, SHOWN).map(bar)}</LinkBars>
                      {cosmology.length > SHOWN && (
                        <details className="more-bars">
                          <summary>{fill(t["lesson.moreCosmology"], { n: cosmology.length - SHOWN })}</summary>
                          <LinkBars>{cosmology.slice(SHOWN).map((l, i) => bar(l, i + SHOWN))}</LinkBars>
                        </details>
                      )}
                    </>
                  );
                })()}
              </>
            )}
            {directDependents.length > 0 && (
              <>
                <h3>{t["lesson.buildOn"]}</h3>
                <LinkBars>
                  {directDependents.map((p) => (
                    <li key={p.slug}>
                      <LinkBar href={href(p.href)} title={titleOf(p)} sub={where(p)} />
                    </li>
                  ))}
                </LinkBars>
              </>
            )}
          </section>
        )}

        {practice.length > 0 && (
          <section className="practice" aria-labelledby="practice-title" data-noread>
            <h2 id="practice-title">{t["lesson.practise"]}</h2>
            <LinkBars>
              {practice.map((p) => (
                <li key={p.slug}>
                  <LinkBar href={href(p.href)} title={fill(t["lesson.practiseSet"], { set: setLabel(p) })} sub={summaryPlain(dutch?.bySlug.get(p.slug)?.fm.summary ?? p.summary, dutch?.bySlug.has(p.slug) ? "nl" : "en")} />
                </li>
              ))}
            </LinkBars>
          </section>
        )}

        {quiz.length > 0 && <Quiz questions={quiz} slug={page.slug} />}
        {cards.length > 0 && <Flashcards cards={cards} />}

        <nav className="prev-next" aria-label={t["lesson.prevNext"]} data-noread>
          {prev && <LinkBar href={href(prev.href)} back className="pn-prev" kicker={isLesson(prev) ? t["lesson.prev"] : t["lesson.prevSet"]} title={titleOf(prev)} sub={where(prev)} />}
          {next && <LinkBar href={href(next.href)} className="pn-next" kicker={isLesson(next) ? t["lesson.next"] : t["lesson.nextSet"]} title={titleOf(next)} sub={where(next)} />}
        </nav>

        <div className="report-mistake" data-noread>
          <LinkBar
            href={reportUrl}
            external
            newTabText={t["link.newTab"]}
            title={t["lesson.report"]}
            sub={t["lesson.reportSub"]}
          />
        </div>

        {local.lang === "nl" ? (
          <>
            {/* The credits are the English page's, word for word (licences, sources); docs/nl/STIJL.md §7 adds one line. */}
            <div className="lang-wrap" lang="en">
              <Credit page={page} course={course} heading={<span lang="nl">{t["credit.heading"]}</span>} />
            </div>
            <p className="credit-translation muted small" data-noread>
              {t["credit.translated"]}{" "}
              <Link href={englishHref} hrefLang="en">
                {t["credit.englishPage"]}
              </Link>
              .
            </p>
          </>
        ) : (
          <Credit page={page} course={course} />
        )}
      </article>

      <aside className="topic-toc">
        <OnThisPage headings={headings} variant="aside" />
      </aside>
    </div>
  );
}
