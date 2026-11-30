import type { Metadata } from "next";
import { getSite, isHighSchool } from "@/lib/content";
import { courseMetadata, renderCourse } from "@/components/course/CoursePage";

type Params = { course: string };

export const dynamicParams = false;

/** University courses only; the High School blocks are served by app/highschool/[course] with this same page. */
export function generateStaticParams(): Params[] {
  return getSite()
    .courses.filter((c) => !isHighSchool(c))
    .map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return courseMetadata((await params).course, "en");
}

export default async function CoursePage({ params }: { params: Promise<Params> }) {
  return renderCourse((await params).course, "en");
}
