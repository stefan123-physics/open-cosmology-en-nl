/**
 * The Dutch meanings in data/symbols-nl.json (server only: uses node:crypto). A meaning is keyed by the first 8 hex
 * characters of the SHA-1 of its English text, so a changed English meaning shows up as stale instead of pointing at
 * the wrong Dutch text (docs/DUTCH-PLAN.md §3.7 point 4).
 */
import crypto from "node:crypto";
import { dutchSymbol, symbolsNl, type DutchMeaning, type DutchSymbols } from "./symbols-nl";

/** The key of a meaning: first 8 hex of the SHA-1 of the English meaning text. */
export const meaningKey = (englishText: string) => crypto.createHash("sha1").update(englishText).digest("hex").slice(0, 8);

/** The Dutch version of one English meaning of a symbol, if there is one. */
export const dutchMeaning = (id: string, englishText: string): DutchMeaning | undefined => dutchSymbol(id)?.meanings[meaningKey(englishText)];

type EnglishEntry = { id: string; meanings: { text: string }[] };

/** content:check: every Dutch entry names an English one; every Dutch meaning matches a current English meaning. */
export function checkSymbolsNl(english: EnglishEntry[], dutch: DutchSymbols = symbolsNl): { level: "error" | "warning"; message: string }[] {
  const byId = new Map(english.map((e) => [e.id, e]));
  const out: { level: "error" | "warning"; message: string }[] = [];
  for (const [id, d] of Object.entries(dutch)) {
    const e = byId.get(id);
    if (!e) {
      out.push({ level: "error", message: `"${id}" is not an entry of data/symbols.json` });
      continue;
    }
    if (typeof d !== "object" || d === null || typeof d.meanings !== "object") {
      out.push({ level: "error", message: `"${id}" needs a "meanings" object ({} when only the name is translated)` });
      continue;
    }
    const keys = new Set(e.meanings.map((m) => meaningKey(m.text)));
    for (const [k, m] of Object.entries(d.meanings))
      if (!keys.has(k))
        out.push({ level: "warning", message: `"${id}": the Dutch meaning ${k} ("${m.text.slice(0, 50)}…") has no English meaning any more: the English text changed, translate it again` });
  }
  return out;
}
