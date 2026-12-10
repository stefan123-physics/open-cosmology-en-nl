import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { PeopleView } from "@/components/people/PeopleView";

const DESCRIPTION = "De mensen achter de ideeën van kosmologie en natuurkunde op Open Cosmology, van Newton tot de ontdekking van donkere energie: wat ieder ontdekte, en de lessen waarin ze voorkomen.";

export const metadata: Metadata = {
  title: "Mensen",
  description: DESCRIPTION,
  ...shareMetadata("Mensen", DESCRIPTION, "website"),
  alternates: { languages: { en: "/people", nl: "/nl/people" } },
};

/** /nl/people: the view of app/people/page.tsx in Dutch. */
export default function DutchPeoplePage() {
  return <PeopleView lang="nl" />;
}
