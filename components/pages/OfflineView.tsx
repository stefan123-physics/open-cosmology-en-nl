import { OfflineLibrary } from "@/components/offline/OfflineLibrary";
import { dictionary } from "@/lib/i18n/dict";
import type { Lang } from "@/lib/i18n/lang";

/**
 * The page public/sw.js shows when a page is requested without a connection and no copy is saved: /offline in
 * English, /nl/offline for addresses under /nl (docs/DUTCH-PLAN.md §3.9).
 */
export function OfflineView({ lang }: { lang: Lang }) {
  const t = dictionary(lang);
  return (
    <div className="page-narrow prose">
      <h1>{t["offline.heading"]}</h1>
      <p className="lead">{t["offline.lead"]}</p>
      <OfflineLibrary />
      <p className="muted small">{t["offline.external"]}</p>
    </div>
  );
}
