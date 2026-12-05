import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import { shareMetadata } from "@/lib/share";
import { ReviewDeck } from "@/components/review/ReviewDeck";
import { nl } from "@/lib/i18n/nl";

const DESCRIPTION = nl["rv.description"];

export const metadata: Metadata = {
  title: nl["rv.title"],
  description: DESCRIPTION,
  alternates: { languages: { en: "/review", nl: "/nl/review" } },
  ...shareMetadata(nl["rv.title"], DESCRIPTION, "website"),
};

/** The Review page in Dutch (Account B, 2026-12-05). It says the same as app/review/page.tsx: change both together.
 *  The cards come from /nl/flashcards.json (Dutch where the lesson is translated) and the saved words from the Dutch glossary. */
export default function DutchReview() {
  return (
    <div className="page-narrow prose">
      <h1>{nl["rv.title"]}</h1>
      <p className="lead">{nl["rv.lead"]}</p>
      <p>
        Beoordeel na het omdraaien van een kaart hoe goed je hem kende. <strong>Opnieuw</strong> brengt hem later vandaag
        terug; <strong>Moeilijk</strong>, <strong>Goed</strong> en <strong>Makkelijk</strong> brengen hem terug na een
        groeiend aantal dagen, zodat kaarten die je goed kent minder vaak terugkomen (gespreide herhaling). Woorden die je in
        de <Link href="/nl/glossary">woordenlijst</Link> hebt bewaard (Mijn woorden), komen hier ook langs. Er wordt niets
        verstuurd: zie <Link href="/nl/privacy">Privacy</Link>.
      </p>
      <ReviewDeck />
    </div>
  );
}
