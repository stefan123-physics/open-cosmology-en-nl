import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSite, isHighSchool } from "@/lib/content";
import { getDutch } from "@/lib/content-nl";
import { lessonMetadata, renderLesson, type LessonParams } from "@/components/lesson/LessonPage";

/**
 * A university lesson in Dutch, at /nl/courses/<course>/<slug> (docs/DUTCH-PLAN.md §3.1a, §3.10). Lessons with a Dutch
 * file are prerendered at build time, like the English pages (owner decision 2026-12-03, Vercel Pro). A lesson without
 * one is built on its first visit and kept until the next deployment (`dynamicParams`); it shows the English text with a
 * note (§3.3). Nothing here reads cookies, headers or search parameters, so every page stays static.
 */
export const dynamicParams = true;

/** Every lesson that has a Dutch file; the others are built on demand. */
export function generateStaticParams(): LessonParams[] {
  const site = getSite();
  return [...getDutch(site).bySlug.keys()].flatMap((slug) => {
    const page = site.pageBySlug.get(slug);
    return page && !isHighSchool(page) ? [{ course: page.courseSlug, slug }] : [];
  });
}

/** Only university lessons here; a High School lesson lives at /nl/highschool/…, as in English. */
function check(params: LessonParams) {
  const page = getSite().pageBySlug.get(params.slug);
  return !!page && page.courseSlug === params.course && !isHighSchool(page);
}

export async function generateMetadata({ params }: { params: Promise<LessonParams> }): Promise<Metadata> {
  const p = await params;
  return check(p) ? lessonMetadata(p, "nl") : {};
}

export default async function DutchLessonPage({ params }: { params: Promise<LessonParams> }) {
  const p = await params;
  if (!check(p)) notFound();
  return renderLesson(p, "nl");
}
