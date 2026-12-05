import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSite } from "@/lib/content";
import { localYearName } from "@/lib/i18n/dict";
import { shareMetadata } from "@/lib/share";
import { dutchYearProgress, symbolYearPath } from "@/lib/symbols";
import { SymbolsYearView, symbolYearParam, yearsWithSymbols } from "@/components/symbols/SymbolsYearView";

type Params = { year: string };

/**
 * A year's symbols at /nl/symbols/[year] in Dutch (docs/FINISH-PLAN.md 2b): Dutch meanings where translated, else
 * English marked lang="en". Not indexed until every meaning on the page is in Dutch (dutchYearProgress in
 * lib/symbols.ts; docs/FINISH-PLAN.md 2e); then it is indexed by itself.
 */
// Built on first visit, not ahead (docs/DUTCH-PLAN.md §3.10): prerendered, these pages added 141 MB to every
// deployment. An unknown value still gives a 404 (checked against the English list below).
export const dynamicParams = true;

export function generateStaticParams(): Params[] {
  return [];
}

const known = (p: Params) => yearsWithSymbols().years.some((y) => `year-${y.number}` === p.year);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = await params;
  if (!known(p)) return {};
  const n = symbolYearParam(p.year);
  const name = localYearName(n, "nl");
  const title = `Symbolen in ${name}`;
  const description = `Elk wiskundig symbool uit ${name} van het programma: wat het daar betekent, hoe je het uitspreekt en waar het voorkomt.`;
  const complete = dutchYearProgress(getSite(), n).complete;
  return {
    title,
    description,
    ...shareMetadata(title, description, "website"),
    ...(complete ? { alternates: { languages: { en: symbolYearPath(n), nl: `/nl${symbolYearPath(n)}` } } } : { robots: { index: false } }),
  };
}

export default async function DutchSymbolsYearPage({ params }: { params: Promise<Params> }) {
  const p = await params;
  if (!known(p)) notFound();
  return <SymbolsYearView year={symbolYearParam(p.year)} lang="nl" />;
}
