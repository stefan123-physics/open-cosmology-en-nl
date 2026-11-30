"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { applySiteSection } from "@/lib/site-section";

/**
 * Keeps `data-site="highschool"` and the /nl `lang` on <html> in step with the address while the reader moves
 * between sections and languages. The first paint is handled by SITE_SECTION_SCRIPT in the root layout, so nothing
 * flashes.
 */
export function SiteSection() {
  const pathname = usePathname();
  useEffect(() => applySiteSection(pathname), [pathname]);
  return null;
}
