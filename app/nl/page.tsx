import type { Metadata } from "next";
import { HomeView } from "@/components/pages/HomeView";

/** The homepage at /nl (docs/DUTCH-PLAN.md §3.1a). Its text is English until the dictionaries exist: not indexed yet. */
export const metadata: Metadata = { robots: { index: false } };

export default function DutchHome() {
  return (
    <div className="lang-wrap" lang="en">
      <HomeView lang="nl" />
    </div>
  );
}
