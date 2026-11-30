import type { Metadata } from "next";
import { getSite, isHighSchool } from "@/lib/content";
import { courseMetadata, renderCourse } from "@/components/course/CoursePage";

type Params = { course: string };

/** A High School block at /nl/highschool/<course>: prerendered like the English page (docs/DUTCH-PLAN.md §3.10). */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getSite()
    .courses.filter((c) => isHighSchool(c))
    .map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return courseMetadata((await params).course, "nl");
}

export default async function DutchCoursePage({ params }: { params: Promise<Params> }) {
  return renderCourse((await params).course, "nl");
}
