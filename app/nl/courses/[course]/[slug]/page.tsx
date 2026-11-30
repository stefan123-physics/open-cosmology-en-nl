import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSite, isHighSchool } from "@/lib/content";
import { lessonMetadata, renderLesson, type LessonParams } from "@/components/lesson/LessonPage";

/**
 * A university lesson in Dutch, at /nl/courses/<course>/<slug> (docs/DUTCH-PLAN.md §3.1a, §3.10). Built on its first
 * visit and kept until the next deployment: no page is built ahead, and nothing here reads cookies, headers or search
 * parameters, so the page stays static. Without a Dutch file it shows the English text with a note (§3.3).
 */
export const dynamicParams = true;

export function generateStaticParams(): LessonParams[] {
  return [];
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
