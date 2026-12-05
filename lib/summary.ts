import { renderInlineTex } from "./tex";
import { texToSpeech } from "./speech";

/**
 * A page summary (frontmatter `summary`) may hold inline maths between single dollar signs, like captions and quiz
 * text. Places that show HTML typeset it (summaryHtml, with components/MathText.tsx); places that take plain text only
 * (the page description, the title search, the full-text index) get the maths in words (summaryPlain), so no dollar
 * signs or TeX commands reach the reader.
 */
export function summaryHtml(text: string | undefined, { dutch = false }: { dutch?: boolean } = {}): string | undefined {
  return text?.includes("$") ? renderInlineTex(text, { dutch }) : undefined;
}

export function summaryPlain(text: string | undefined, lang: "en" | "nl" = "en"): string {
  return (text ?? "").replace(/\$([^$]+)\$/g, (_, tex: string) => texToSpeech(tex, { lang }));
}
