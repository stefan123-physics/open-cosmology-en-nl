import type { Metadata } from "next";
import { getSite, isHighSchool } from "@/lib/content";
import { lessonMetadata, renderLesson, type LessonParams } from "@/components/lesson/LessonPage";

type Params = LessonParams;

export const dynamicParams = false;

/** University lessons only; High School lessons are served by app/highschool/[course]/[slug] with this same page. */
export function generateStaticParams(): Params[] {
  return getSite()
    .pages.filter((p) => !isHighSchool(p))
    .map((p) => ({ course: p.courseSlug, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return lessonMetadata(await params, "en");
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  return renderLesson(await params, "en");
}

