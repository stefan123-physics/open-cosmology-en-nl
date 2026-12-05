import Link from "@/components/ui/Link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSite, HIGHSCHOOL_YEAR, isLesson, yearHref, type Page } from "@/lib/content";
import { LinkBar } from "@/components/LinkBar";
import { shareMetadata } from "@/lib/share";
import { ProgressTick, CourseProgress, CourseTotals } from "@/components/progress/ProgressTick";
import { SaveCourse } from "@/components/offline/SaveCourse";
import { CourseIntro } from "@/components/course/CourseIntro";
import { ChapterNav, type ChapterLink } from "@/components/course/ChapterNav";
import { WrittenOnlyToggle } from "@/components/course/WrittenOnlyToggle";
import { getDutch } from "@/lib/content-nl";
import { langMark, localCourse } from "@/lib/course-nl";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { MathText } from "@/components/MathText";
import { summaryHtml } from "@/lib/summary";
import { dictionary, fill, localLabel, localUnit, localYearName } from "@/lib/i18n/dict";
import type { DictKey } from "@/lib/i18n/en";


/** Metadata of a course page in one language, with its Dutch texts where they exist (lib/course-nl.ts). */
export function courseMetadata(slug: string, lang: Lang): Metadata {
  const english = getSite().courseBySlug.get(slug);
  if (!english) return {};
  const c = localCourse(english, lang);
  const title =
    c.kind === "highschool" ? `${c.ocwNumber}: ${c.title} (High School)` : c.kind === "textbook" ? `${c.title} (${c.ocwNumber})` : `${c.ocwNumber} ${c.title}`;
  // Indexed in Dutch only once every course text is Dutch (docs/FINISH-PLAN.md 1c); then both addresses name each other.
  const dutch = localCourse(english, "nl").complete;
  return {
    title,
    description: c.description,
    ...shareMetadata(title, c.description),
    ...(dutch ? { alternates: { languages: { en: english.href, nl: localHref(english.href, "nl") } } } : {}),
    ...(lang === "en" || dutch ? {} : { robots: { index: false } }),
  };
}

type Row = { n: number; title?: string; titleLang?: Lang; url?: string; label?: string; coveredBy: string[] };
/** A page listed once per chapter, with every section of the chapter it covers. */
type Item = { page: Page; own: boolean; rows: Row[] };

/** Anchor id of a syllabus entry: 4.3 → "sec-4-3". */
const secId = (n: number) => `sec-${String(n).replace(".", "-")}`;

/** A course (or High School block) page in one language: app/courses/…, app/highschool/… and app/nl/… call it. */
export function renderCourse(slug: string, lang: Lang) {
  const site = getSite();
  const english = site.courseBySlug.get(slug);
  if (!english) notFound();
  // The course's texts in the page's language (lib/course-nl.ts): Dutch where translated, else English, marked so.
  const course = localCourse(english, lang);
  const mark = (l: Lang) => langMark(lang, l);
  /** Links stay in the reader's language; a lesson with a Dutch file shows its Dutch title and summary. */
  const href = (h: string) => localHref(h, lang);
  const t = dictionary(lang);
  /** The course's unit in running text, singular and plural: "lecture" / "lectures", "college" / "colleges". */
  const unitWord = (u: string) => localUnit(u, lang).toLowerCase();
  const unitsWord = (u: string) => (`units.${u}` in t ? t[`units.${u}` as DictKey] : `${u.toLowerCase()}s`);
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  // On /nl an untranslated lesson title or summary is English: marked so.
  const en = lang === "en" ? undefined : "en";
  const nlTag = lang === "en" ? undefined : "nl";
  const dutch = lang === "nl" ? getDutch(site) : null;
  const nl = (p: Page) => dutch?.bySlug.get(p.slug)?.fm;
  const titleOf = (p: Page) => {
    const t = nl(p)?.title;
    return t ? <span lang="nl">{t}</span> : p.title;
  };
  const summaryOf = (p: Page) => {
    const t = nl(p)?.summary;
    // Summaries may hold inline maths ($…$, lib/summary.ts).
    return t ? (
      <span lang="nl">
        <MathText text={t} html={summaryHtml(t, { dutch: true })} />
      </span>
    ) : (
      <MathText text={p.summary} html={summaryHtml(p.summary)} />
    );
  };

  // Merge MIT's syllabus with the pages that exist; pages for lectures not in the syllabus are listed too.
  const byNumber = new Map<number, Row>();
  for (const s of course.syllabus) byNumber.set(s.lecture, { n: s.lecture, title: s.title, titleLang: course.textLang.syllabus.get(s.lecture), url: s.url, label: s.label, coveredBy: s.coveredBy });
  // Problem sets are not lessons: they get rows of their own at the end of their chapter.
  const lessons = course.pages.filter(isLesson);
  const sets = course.pages.filter((p) => !isLesson(p)).sort((a, b) => a.lecture - b.lecture || a.order - b.order);
  for (const p of lessons) if (!byNumber.has(p.lecture)) byNumber.set(p.lecture, { n: p.lecture, coveredBy: [] });
  const rows = [...byNumber.values()].sort((a, b) => a.n - b.n);
  const pagesOf = (n: number) => lessons.filter((p) => p.lecture === n).sort((a, b) => a.order - b.order);
  const coveredOf = (r: Row) => r.coveredBy.map((s) => site.pageBySlug.get(s)).filter((p): p is Page => p !== undefined);
  const hasPages = (r: Row) => pagesOf(r.n).length > 0 || coveredOf(r).length > 0;
  const written = rows.filter(hasPages).length;
  const textbook = course.kind === "textbook";
  const highschool = course.kind === "highschool";
  const lastBlockOrder = Math.max(...site.courses.filter((c) => c.year === course.year).map((c) => c.order));
  const unitLabel = lang === "en" ? course.unit : cap(localUnit(course.unit, lang));
  const rowLabel = (r: Row) => (r.label ? localLabel(r.label, lang) : highschool ? `${unitLabel} ${course.block}.${r.n}` : `${unitLabel} ${r.n}`);

  // Chapters (book chapters, MIT weeks or units, or topics); without any, one group with no heading.
  const groups = (course.chapters.length ? course.chapters : [{ label: "", title: "", from: -Infinity }]).map((ch, i, all) => {
    const titleLang = course.textLang.chapters.get(ch.from) ?? lang;
    const next = all[i + 1]?.from ?? Infinity;
    const chRows = rows.filter((r) => r.n >= ch.from && r.n < next);
    const items = new Map<string, Item>();
    for (const r of chRows)
      for (const [p, own] of [...pagesOf(r.n).map((p) => [p, true] as const), ...coveredOf(r).map((p) => [p, false] as const)]) {
        const it = items.get(p.slug) ?? { page: p, own: own || p.course === course.id, rows: [] };
        it.rows.push(r);
        items.set(p.slug, it);
      }
    return {
      id: course.chapters.length ? `chapter-${i + 1}` : "",
      label: ch.label,
      title: ch.title,
      titleLang,
      rows: chRows,
      items: [...items.values()],
      sets: sets.filter((p) => p.lecture >= ch.from && p.lecture < next),
      unwritten: chRows.filter((r) => !hasPages(r)),
    };
  });
  const chapterLinks: ChapterLink[] = groups
    .filter((g) => g.id)
    .map((g) => ({ id: g.id, label: g.label, title: g.title, titleLang: mark(g.titleLang), empty: g.items.length === 0 }));
  // Contents row: "Chapter 1 … Chapter 8" becomes "Chapters 1 2 … 8" to stay short on phones.
  const firstWords = chapterLinks.map((c) => c.label.split(" ")[0]);
  const prefix = firstWords.find((w) => firstWords.filter((x) => x === w).length > chapterLinks.length / 2);
  const shortLabel = (label: string) => (prefix && label.startsWith(`${prefix} `) ? label.slice(prefix.length + 1) : label);

  // Each section number gets its anchor once: on the first page that covers it, else on its "not written" row.
  const anchored = new Set<number>();
  const anchorsFor = (rs: Row[]) =>
    rs
      .filter((r) => !anchored.has(r.n) && anchored.add(r.n))
      .map((r) => <span key={r.n} id={secId(r.n)} className="sec-anchor" aria-hidden="true" />);

  // Theme cards jump to the theme's first section here; a theme made only of pages elsewhere links to its first page.
  const themeTarget = (lectures: number[], pages: string[]) => {
    const first = rows.find((r) => lectures.includes(r.n));
    if (first) return { href: `#${secId(first.n)}`, where: rowLabel(first) };
    const p = pages.map((s) => site.pageBySlug.get(s)).find((x) => x !== undefined);
    if (!p) return null;
    const pc = site.courseById.get(p.course);
    return { href: href(p.href), where: `${nl(p)?.title ?? p.title} · ${pc?.ocwNumber ?? p.course}` };
  };

  const credit = highschool ? (
    <p className="muted">
      {(() => {
        const [before, after] = fill(t["course.hsCredit"], { block: course.block ?? "" }).split("{link}");
        return (
          <>
            {before}
            <Link href={yearHref(course.year, lang)}>{t["year.highSchool"]}</Link>
            {after}
          </>
        );
      })()}
    </p>
  ) : textbook ? (
    <p className="muted">
      {course.instructors.join(", ")} · {course.publisher}, {course.term} ·{" "}
      <a href={course.licenseUrl} target="_blank" rel="noopener noreferrer">
        {course.license}
      </a>{" "}
      ·{" "}
      <a href={course.url} target="_blank" rel="noopener noreferrer">
        {t["course.readBook"]}
      </a>
    </p>
  ) : (
    <p className="muted">
      {fill(t["course.basedOn"], { term: course.term, instructors: course.instructors.join(", ") })}{" "}
      <a href={course.url} target="_blank" rel="noopener noreferrer">
        {t["course.onOcw"]}
      </a>
    </p>
  );

  return (
    <div className="page-narrow course-page">
      <nav className="breadcrumbs" aria-label={t["lesson.breadcrumb"]}>
        <Link href={href("/courses")}>{t["nav.programme"]}</Link> › <Link href={yearHref(course.year, lang)}>{localYearName(course.year, lang)}</Link>
      </nav>
      <header className="course-header">
        <div className={`role-tag ${course.role}`}>
          {highschool ? course.ocwNumber : course.role === "cosmology" ? t["course.roleCosmology"] : course.role === "mathematics" ? t["course.roleMathematics"] : t["course.rolePhysics"]} ·{" "}
          {localYearName(course.year, lang)}
          {course.level === "graduate" && t["course.graduate"]}
        </div>
        <h1 lang={mark(course.textLang.title)}>{course.kind === "mit" ? `${course.ocwNumber} ${course.title}` : course.title}</h1>
        <CourseIntro
          lead={<p className="lead" lang={mark(course.textLang.description)}>{course.description}</p>}
          more={
            <>
              {textbook && (
                <p className="course-level-note">
                  {t["course.textbookNote"]}
                </p>
              )}
              {!textbook && course.level === "graduate" && (
                <p className="course-level-note">
                  {fill(t["course.graduateNote"], { course: course.ocwNumber })}
                </p>
              )}
              {credit}
              <SaveCourse courseId={course.id} />
              {course.cosmologyNeeds && (
                <aside className="callout callout-cosmology">
                  <div className="callout-title">{highschool ? t["course.needsBlock"] : t["course.needsCourse"]}</div>
                  <div className="callout-body" lang={mark(course.textLang.cosmologyNeeds)}>{course.cosmologyNeeds}</div>
                </aside>
              )}
            </>
          }
        />
      </header>

      {course.year === 1 && (
        <LinkBar
          className="course-highschool"
          href={yearHref(HIGHSCHOOL_YEAR, lang)}
          kicker={t["course.notReady"]}
          title={t["course.startHs"]}
          sub={t["course.startHsSub"]}
        />
      )}
      {highschool && course.order === lastBlockOrder && (
        <LinkBar className="course-highschool" href={yearHref(1, lang)} kicker={t["course.afterBlock"]} title={t["course.goYear1"]} sub={t["course.goYear1Sub"]} />
      )}

      <nav className="course-contents" aria-label={t["course.contents"]}>
        <span className="course-contents-label">{t["course.contents"]}</span>
        <ul>
          {course.themes.length > 0 && (
            <li>
              <a href="#themes">{t["course.themes"]}</a>
            </li>
          )}
          <li>
            <a href="#sections">{fill(t["course.all"], { units: unitsWord(course.unit) })}</a>
          </li>
          {sets.length > 0 && (
            <li>
              <a href="#problem-sets">{t["course.problemSets"]}</a>
            </li>
          )}
        </ul>
        {chapterLinks.length > 0 && (
          <ul aria-label={prefix ? `${prefix}s` : t["course.chapters"]}>
            {prefix && (
              <li className="course-contents-group" aria-hidden="true">
                {localLabel(`${prefix}s`, lang)}
              </li>
            )}
            {chapterLinks.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} title={`${localLabel(c.label, lang)}: ${c.title}`} className="course-contents-chapter">
                  <span aria-hidden="true">{shortLabel(c.label)}</span>
                  <span className="sr-only">
                    {localLabel(c.label, lang)}: <span lang={c.titleLang}>{c.title}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>

      {course.themes.length > 0 && (
        <section id="themes" aria-labelledby="themes-h">
          <h2 id="themes-h">{t["course.themes"]}</h2>
          <ul className="theme-links">
            {course.themes.map((th, i) => {
              const target = themeTarget(th.lectures, th.pages);
              const body = (
                <>
                  <span className="theme-link-title" lang={mark(course.textLang.themes[i].title)}>{th.title}</span>
                  <span className="theme-link-blurb" lang={mark(course.textLang.themes[i].blurb)}>{th.blurb}</span>
                  {target && <span className="sr-only"> ({fill(t["course.goTo"], { where: target.where })})</span>}
                  <span className="link-bar-arrow" aria-hidden="true">
                    {target?.href.startsWith("#") ? "↓" : "→"}
                  </span>
                </>
              );
              return (
                <li key={i}>
                  {target ? (
                    target.href.startsWith("#") ? (
                      <a className="theme-link" href={target.href}>
                        {body}
                      </a>
                    ) : (
                      <Link className="theme-link" href={target.href}>
                        {body}
                      </Link>
                    )
                  ) : (
                    <div className="theme-link">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section id="sections" className="course-sections" aria-labelledby="sections-h">
        <div className="course-sections-head">
          <h2 id="sections-h">
            {lang === "en" ? `${course.unit}s` : cap(unitsWord(course.unit))}{" "}
            <span className="course-sections-count">
              {rows.length === 0
                ? fill(t["course.listMissing"], { units: unitsWord(course.unit) })
                : highschool && written === 0
                  ? fill(t["course.plannedNone"], { n: rows.length })
                  : fill(t[textbook ? "course.covered" : "course.withPages"], { written, total: rows.length })}
            </span>
          </h2>
          {written < rows.length && written > 0 && <WrittenOnlyToggle target="sections" />}
        </div>
        {sets.length > 0 && <CourseTotals lessons={lessons.map((p) => p.slug)} sets={sets.map((p) => p.slug)} />}
        <div className={chapterLinks.length ? "course-sections-layout" : undefined}>
          {chapterLinks.length > 0 && <ChapterNav chapters={chapterLinks.map((c) => ({ ...c, label: localLabel(c.label, lang) }))} />}
          <div className="chapters">
            {groups.map((g) => (
              <section
                key={g.id || "all"}
                id={g.id || undefined}
                className={g.id ? "chapter" : "chapter chapter-plain"}
                data-empty={g.items.length === 0 ? "" : undefined}
                aria-labelledby={g.id ? `${g.id}-h` : undefined}
              >
                {g.id && (
                  <header className="chapter-head">
                    <span className="chapter-label">{localLabel(g.label, lang)}</span>
                    <h3 id={`${g.id}-h`} lang={mark(g.titleLang)}>{g.title}</h3>
                    <p className="chapter-meta">
                      {g.rows.length === 1 ? fill(t["course.oneUnit"], { n: 1, unit: unitWord(course.unit) }) : fill(t["course.manyUnits"], { n: g.rows.length, units: unitsWord(course.unit) })}
                      {g.items.length > 0 && (g.items.length === 1 ? t["course.onePage"] : fill(t["course.manyPages"], { n: g.items.length }))}
                      <CourseProgress slugs={g.items.map((it) => it.page.slug)} />
                    </p>
                  </header>
                )}
                {g.items.length > 0 && (
                  <ul className="lesson-list">
                    {g.items.map((it) => {
                      const pc = site.courseById.get(it.page.course);
                      return (
                        <li key={it.page.slug} className="lesson-item">
                          {anchorsFor(it.rows)}
                          <Link href={href(it.page.href)} className="lesson-link">
                            <span className="lesson-title" lang={en}>
                              {titleOf(it.page)}
                              <ProgressTick slug={it.page.slug} />
                            </span>
                            <span className="link-bar-arrow" aria-hidden="true">
                              →
                            </span>
                          </Link>
                          {!it.own && (
                            <span className="lesson-elsewhere">
                              {fill(t["course.inOther"], { course: pc?.ocwNumber ?? it.page.course, unit: lang === "en" ? (pc?.unit ?? "Lecture") : unitWord(pc?.unit ?? "Lecture"), n: it.page.lecture })}
                            </span>
                          )}
                          <p className="lesson-summary" lang={en}>{summaryOf(it.page)}</p>
                          <ul className="lesson-covers" aria-label={t["course.covers"]}>
                            {it.rows.map((r) => (
                              <li key={r.n}>
                                <span className="sec-num">{rowLabel(r)}</span> {r.title ? <span lang={mark(r.titleLang ?? "en")}>{r.title}</span> : titleOf(it.page)}
                                {r.url && (
                                  <>
                                    {" "}
                                    <a className="sec-src" href={r.url} target="_blank" rel="noopener noreferrer">
                                      {textbook ? t["course.source"] : "MIT"} ↗<span className="sr-only">{t["link.newTab"]}</span>
                                    </a>
                                  </>
                                )}
                              </li>
                            ))}
                          </ul>
                        </li>
                      );
                    })}
                  </ul>
                )}
                {g.sets.length > 0 && (
                  <ul className="lesson-list set-list" aria-label={t["course.problemSets"]}>
                    {g.sets.map((p) => (
                      <li key={p.slug} className="lesson-item set-item" id={p === sets[0] ? "problem-sets" : undefined}>
                        <Link href={href(p.href)} className="lesson-link">
                          <span className="lesson-title" lang={en}>
                            <span className="set-tag" lang={nlTag}>{p.kind === "exam" ? t["course.practiceExam"] : t["course.problemSet"]}</span> {titleOf(p)}
                            <ProgressTick slug={p.slug} label="done" />
                          </span>
                          <span className="link-bar-arrow" aria-hidden="true">
                            →
                          </span>
                        </Link>
                        <p className="lesson-summary" lang={en}>{summaryOf(p)}</p>
                        {p.covers.length > 0 && (
                          <p className="lesson-covers">
                            {p.covers.length === 1
                              ? fill(t["course.practisesOne"], { unit: unitWord(course.unit), list: p.covers.join(", ") })
                              : fill(t["course.practises"], { units: unitsWord(course.unit), list: p.covers.join(", ") })}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {g.unwritten.length > 0 && (
                  <div className="unwritten">
                    <p className="unwritten-label">
                      {g.items.length > 0 ? t["course.notWritten"] : fill(t["course.notWrittenN"], { n: g.unwritten.length })}
                    </p>
                    <ul>
                      {g.unwritten.map((r) => (
                        <li key={r.n}>
                          {anchorsFor([r])}
                          <span className="sec-num">{rowLabel(r)}</span> <span lang={mark(r.titleLang ?? "en")}>{r.title}</span>
                          {r.url && (
                            <>
                              {" "}
                              <a className="sec-src" href={r.url} target="_blank" rel="noopener noreferrer">
                                {textbook ? t["course.source"] : "MIT"} ↗<span className="sr-only">{t["link.newTab"]}</span>
                              </a>
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
        {course.notes && (
          <p className="muted small">
            {(() => {
              const [before, after] = t["course.note"].split("{note}");
              return (
                <>
                  {before}
                  <span lang={mark(course.textLang.notes)}>{course.notes}</span>
                  {after}
                </>
              );
            })()}
          </p>
        )}
      </section>
    </div>
  );
}
