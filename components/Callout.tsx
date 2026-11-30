import { MathText } from "./MathText";
import { dictionary } from "@/lib/i18n/dict";
import type { Lang } from "@/lib/i18n/lang";
import { ReadSectionButton } from "./speech/ReadButtons";

/** Highlighted aside: kind = "key" (key idea), "note", "cosmology" (link forward), "warning". */
export function Callout({
  kind = "note",
  title,
  titleHtml,
  children,
  lang = "en",
}: {
  kind?: "key" | "note" | "cosmology" | "warning";
  title?: string;
  titleHtml?: string;
  children: React.ReactNode;
  lang?: Lang;
}) {
  const t = dictionary(lang);
  const defaults = { key: t["callout.key"], note: t["callout.note"], cosmology: t["callout.cosmology"], warning: t["callout.warning"] };
  return (
    <aside className={`callout callout-${kind}`}>
      <div className="callout-head">
        <div className="callout-title"><MathText text={title ?? defaults[kind]} html={titleHtml} /></div>
        <ReadSectionButton scope=".callout" label={title ?? defaults[kind]} />
      </div>
      <div className="callout-body">{children}</div>
    </aside>
  );
}
