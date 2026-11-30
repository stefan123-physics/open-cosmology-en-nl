import type { Metadata } from "next";
import { ProgrammeView } from "@/components/pages/ProgrammeView";

export const metadata: Metadata = { title: "The Programme" };

export default function LearningPath() {
  return <ProgrammeView lang="en" />;
}
