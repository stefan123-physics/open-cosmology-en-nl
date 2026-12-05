import type { Metadata } from "next";
import { ProgrammeView } from "@/components/pages/ProgrammeView";
import { getSite } from "@/lib/content";
import { overviewMetadata } from "@/lib/course-nl";
import { dictionary } from "@/lib/i18n/dict";

/** The programme at /nl/courses ("Het programma"). Indexed once every course and year text in it is Dutch (lib/course-nl.ts). */
export function generateMetadata(): Metadata {
  return { title: dictionary("nl")["prog.title"], ...overviewMetadata(getSite(), "/courses", "nl") };
}

export default function DutchProgramme() {
  return <ProgrammeView lang="nl" />;
}
