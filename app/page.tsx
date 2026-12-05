import type { Metadata } from "next";
import { HomeView } from "@/components/pages/HomeView";
import { getSite } from "@/lib/content";
import { overviewMetadata } from "@/lib/course-nl";

/** Names its Dutch version (hreflang) once every course and year text is Dutch (lib/course-nl.ts). */
export function generateMetadata(): Metadata {
  return overviewMetadata(getSite(), "/", "en");
}

export default function Home() {
  return <HomeView lang="en" />;
}
