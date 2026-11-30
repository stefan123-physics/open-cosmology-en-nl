import type { Metadata } from "next";
import { HomeView } from "@/components/pages/HomeView";

/** The homepage at /nl (docs/DUTCH-PLAN.md §3.1a): its own texts are Dutch, the course texts in it still English. Not indexed until those are translated. */
export const metadata: Metadata = { robots: { index: false } };

export default function DutchHome() {
  return <HomeView lang="nl" />;
}
