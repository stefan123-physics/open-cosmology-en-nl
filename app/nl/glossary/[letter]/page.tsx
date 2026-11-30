import type { Metadata } from "next";
import English, { generateMetadata as englishMetadata, generateStaticParams as englishParams } from "../../../glossary/[letter]/page";

type Params = { letter: string };

/** A glossary letter at /nl/glossary/[letter]: the English page until it is translated, marked lang="en" and not indexed (docs/DUTCH-PLAN.md §3.1a, §3.3). */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return englishParams();
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return { ...(await englishMetadata({ params })), robots: { index: false } };
}

export default async function DutchGlossaryPage({ params }: { params: Promise<Params> }) {
  return (
    <div className="lang-wrap" lang="en">
      <English params={params} />
    </div>
  );
}
