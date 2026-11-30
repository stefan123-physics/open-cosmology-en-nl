import type { Metadata } from "next";
import { notFound } from "next/navigation";
import English, { generateMetadata as englishMetadata, generateStaticParams as englishParams } from "../../../glossary/[letter]/page";

type Params = { letter: string };

/** A glossary letter at /nl/glossary/[letter]: the English page until it is translated, marked lang="en" and not indexed (docs/DUTCH-PLAN.md §3.1a, §3.3). */
// Built on first visit, not ahead (docs/DUTCH-PLAN.md §3.10): prerendered, these English copies added 141 MB to every
// deployment. An unknown value still gives a 404 (checked against the English list below).
export const dynamicParams = true;

export function generateStaticParams(): Params[] {
  return [];
}

const known = (p: Params) => englishParams().some((q) => JSON.stringify(q) === JSON.stringify(p));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  if (!known(await params)) return {};
  return { ...(await englishMetadata({ params })), robots: { index: false } };
}

export default async function DutchGlossaryPage({ params }: { params: Promise<Params> }) {
  if (!known(await params)) notFound();
  return (
    <div className="lang-wrap" lang="en">
      <English params={params} />
    </div>
  );
}
