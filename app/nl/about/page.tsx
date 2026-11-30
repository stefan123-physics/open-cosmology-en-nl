import type { Metadata } from "next";
import English, { metadata as english } from "../../about/page";

/** The About page at /nl/about: the English page until it is translated, marked lang="en" and not indexed (docs/DUTCH-PLAN.md §3.1a, §3.3). */
export const metadata: Metadata = { ...english, robots: { index: false } };

export default function DutchAbout() {
  return (
    <div className="lang-wrap" lang="en">
      <English />
    </div>
  );
}
