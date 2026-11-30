import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { HighSchoolView, highSchoolDescription as description, highSchoolTitle as title } from "@/components/pages/HighSchoolView";

export const metadata: Metadata = { title, description, ...shareMetadata(title, description) };

export default function HighSchool() {
  return <HighSchoolView lang="en" />;
}
