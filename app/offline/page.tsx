import type { Metadata } from "next";
import { OfflineView } from "@/components/pages/OfflineView";

export const metadata: Metadata = { title: "Offline", robots: { index: false } };

/** Shown by public/sw.js when a page is requested without a connection and no copy is saved (Dutch: /nl/offline). */
export default function Offline() {
  return <OfflineView lang="en" />;
}
