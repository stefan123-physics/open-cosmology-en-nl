import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSite, isHighSchool } from "@/lib/content";
import { getDutch } from "@/lib/content-nl";
import { lessonMetadata, renderLesson, type LessonParams } from "@/components/lesson/LessonPage";

/**
 * A High School lesson in Dutch, at /nl/highschool/<block>/<lesson>: prerendered at build time when it has a Dutch file,
 * otherwise built on its first visit, like the Dutch university lessons (app/nl/courses/[course]/[slug]/page.tsx,
 * docs/DUTCH-PLAN.md §3.10).
 */
export const dynamicParams = true;

/** Every lesson that has a Dutch file; the others are built on demand. */
export function generateStaticParams(): LessonParams[] {
  const site = getSite();
  return [...getDutch(site).bySlug.keys()].flatMap((slug) => {
    const page = site.pageBySlug.get(slug);
    return page && isHighSchool(page) ? [{ course: page.courseSlug, slug }] : [];
  });
}

function check(params: LessonParams) {
  const page = getSite().pageBySlug.get(params.slug);
  return !!page && page.courseSlug === params.course && isHighSchool(page);
}

export async function generateMetadata({ params }: { params: Promise<LessonParams> }): Promise<Metadata> {
  const p = await params;
  return check(p) ? lessonMetadata(p, "nl") : {};
}

export default async function DutchHighSchoolLessonPage({ params }: { params: Promise<LessonParams> }) {
  const p = await params;
  if (!check(p)) notFound();
  return renderLesson(p, "nl");
}
