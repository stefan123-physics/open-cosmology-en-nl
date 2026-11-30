import type { Metadata } from "next";
import { OfflineView } from "@/components/pages/OfflineView";

export const metadata: Metadata = { title: "Offline", robots: { index: false } };

/** The offline page for addresses under /nl: public/sw.js shows it when a Dutch page is not saved (docs/DUTCH-PLAN.md §3.9). */
export default function DutchOffline() {
  return <OfflineView lang="nl" />;
}
