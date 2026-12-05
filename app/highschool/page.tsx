import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { getSite } from "@/lib/content";
import { overviewMetadata } from "@/lib/course-nl";
import { HighSchoolView, highSchoolDescription, highSchoolTitle } from "@/components/pages/HighSchoolView";

export function generateMetadata(): Metadata {
  const title = highSchoolTitle("en");
  const description = highSchoolDescription("en");
  return { title, description, ...shareMetadata(title, description), ...overviewMetadata(getSite(), "/highschool", "en") };
}

export default function HighSchool() {
  return <HighSchoolView lang="en" />;
}
