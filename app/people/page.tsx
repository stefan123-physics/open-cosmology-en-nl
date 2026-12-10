import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { PeopleView } from "@/components/people/PeopleView";

const DESCRIPTION = "The people behind the ideas of cosmology and physics on Open Cosmology, from Newton to the discovery of dark energy: what each found, and the lessons that mention them.";

export const metadata: Metadata = {
  title: "People",
  description: DESCRIPTION,
  ...shareMetadata("People", DESCRIPTION, "website"),
  alternates: { languages: { en: "/people", nl: "/nl/people" } },
};

/** The Dutch page app/nl/people/page.tsx shows the same view (components/people/PeopleView.tsx). */
export default function PeoplePage() {
  return <PeopleView lang="en" />;
}
