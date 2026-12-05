import type { Metadata } from "next";
import { getSite } from "@/lib/content";
import { shareMetadata } from "@/lib/share";
import { dutchSymbolPages } from "@/lib/symbols";
import { SymbolsIndexView } from "@/components/symbols/SymbolsIndexView";

const DESCRIPTION =
  "Elk wiskundig symbool uit de lessen: wat het betekent, hoe je het uitspreekt en waar het voorkomt. Opgebouwd uit de lessen zelf.";

/**
 * The Symbols page at /nl/symbols in Dutch (docs/FINISH-PLAN.md 2b). Not indexed until every year's symbol meanings
 * are in Dutch (dutchSymbolPages in lib/symbols.ts; docs/FINISH-PLAN.md 2e): then it is indexed by itself.
 */
export function generateMetadata(): Metadata {
  const complete = dutchSymbolPages(getSite()).complete;
  return {
    title: "Symbolen en notatie",
    description: DESCRIPTION,
    ...shareMetadata("Symbolen en notatie", DESCRIPTION, "website"),
    ...(complete ? { alternates: { languages: { en: "/symbols", nl: "/nl/symbols" } } } : { robots: { index: false } }),
  };
}

export default function DutchSymbols() {
  return <SymbolsIndexView lang="nl" />;
}
