import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { getSite } from "@/lib/content";
import { overviewMetadata } from "@/lib/course-nl";
import { HighSchoolView, highSchoolDescription, highSchoolTitle } from "@/components/pages/HighSchoolView";

/** The High School at /nl/highschool. Indexed once every block and the year's texts are Dutch (lib/course-nl.ts). */
export function generateMetadata(): Metadata {
  const title = highSchoolTitle("nl");
  const description = highSchoolDescription("nl");
  return { title, description, ...shareMetadata(title, description), ...overviewMetadata(getSite(), "/highschool", "nl") };
}

export default function DutchHighSchool() {
  return <HighSchoolView lang="nl" />;
}
