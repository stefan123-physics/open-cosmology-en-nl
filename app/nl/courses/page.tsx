import type { Metadata } from "next";
import { ProgrammeView } from "@/components/pages/ProgrammeView";

/** The programme at /nl/courses; English text until the dictionaries exist, so not indexed yet. */
export const metadata: Metadata = { title: "The Programme", robots: { index: false } };

export default function DutchProgramme() {
  return (
    <div className="lang-wrap" lang="en">
      <ProgrammeView lang="nl" />
    </div>
  );
}
