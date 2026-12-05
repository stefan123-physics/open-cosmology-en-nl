import type { Metadata } from "next";
import { shareMetadata } from "@/lib/share";
import { SymbolsIndexView } from "@/components/symbols/SymbolsIndexView";

const DESCRIPTION =
  "Every mathematical symbol used in the lessons: what it means, how to say it, and where it appears. Generated from the lessons themselves.";

export const metadata: Metadata = {
  title: "Symbols and notation",
  description: DESCRIPTION,
  ...shareMetadata("Symbols and notation", DESCRIPTION, "website"),
};

/** The index of the symbols glossary (components/symbols/SymbolsIndexView.tsx; Dutch: app/nl/symbols/page.tsx). */
export default function SymbolsPage() {
  return <SymbolsIndexView />;
}
