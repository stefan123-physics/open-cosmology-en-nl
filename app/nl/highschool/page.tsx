import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { HighSchoolView, highSchoolDescription as description, highSchoolTitle as title } from "@/components/pages/HighSchoolView";

/** The High School at /nl/highschool; English text until the dictionaries exist, so not indexed yet. */
export const metadata: Metadata = { title, description, ...shareMetadata(title, description), robots: { index: false } };

export default function DutchHighSchool() {
  return (
    <div className="lang-wrap" lang="en">
      <HighSchoolView lang="nl" />
    </div>
  );
}
