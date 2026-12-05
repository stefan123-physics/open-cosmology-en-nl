import type { Metadata } from "next";
import { HomeView } from "@/components/pages/HomeView";
import { getSite } from "@/lib/content";
import { overviewMetadata } from "@/lib/course-nl";

/** The homepage at /nl (docs/DUTCH-PLAN.md §3.1a). Indexed once every course and year text in it is Dutch (lib/course-nl.ts). */
export function generateMetadata(): Metadata {
  return overviewMetadata(getSite(), "/", "nl");
}

export default function DutchHome() {
  return <HomeView lang="nl" />;
}
