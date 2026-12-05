import type { Metadata } from "next";
import { yearName } from "@/lib/roman";
import { shareMetadata } from "@/lib/share";
import { SymbolsYearView, symbolYearParam, yearsWithSymbols } from "@/components/symbols/SymbolsYearView";

/** One year's symbols (components/symbols/SymbolsYearView.tsx; Dutch: app/nl/symbols/[year]/page.tsx). */
type Params = { year: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return yearsWithSymbols().years.map((y) => ({ year: `year-${y.number}` }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const n = symbolYearParam((await params).year);
  const title = `Symbols in ${yearName(n)}`;
  const description = `Every mathematical symbol used in ${yearName(n)} of the programme: what it means there, how to say it, and where it appears.`;
  return { title, description, ...shareMetadata(title, description, "website") };
}

export default async function SymbolsYearPage({ params }: { params: Promise<Params> }) {
  return <SymbolsYearView year={symbolYearParam((await params).year)} />;
}
