import type { Metadata } from "next";
import { ProgrammeView } from "@/components/pages/ProgrammeView";
import { getSite } from "@/lib/content";
import { overviewMetadata } from "@/lib/course-nl";
import { dictionary } from "@/lib/i18n/dict";

export function generateMetadata(): Metadata {
  return { title: dictionary("en")["prog.title"], ...overviewMetadata(getSite(), "/courses", "en") };
}

export default function LearningPath() {
  return <ProgrammeView lang="en" />;
}
