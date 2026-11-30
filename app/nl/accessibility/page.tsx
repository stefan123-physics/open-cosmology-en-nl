import type { Metadata } from "next";
import English, { metadata as english } from "../../accessibility/page";

/** The Accessibility page at /nl/accessibility: the English page until it is translated, marked lang="en" and not indexed (docs/DUTCH-PLAN.md §3.1a, §3.3). */
export const metadata: Metadata = { ...english, robots: { index: false } };

export default function DutchAccessibility() {
  return (
    <div className="lang-wrap" lang="en">
      <English />
    </div>
  );
}
