/**
 * Dutch names and spoken names of the symbols (docs/DUTCH-PLAN.md §3.7 point 4, §3.8): data/symbols-nl.json, keyed by
 * the English entry id. Imported as JSON, so it is bundled and works in the browser too: B's lib/speech-nl.ts takes
 * the general spoken names from here. Meanings (keyed by a hash of their English text) are looked up on the server
 * only, in lib/symbols-nl-meanings.ts.
 */
import raw from "../data/symbols-nl.json";

export type DutchMeaning = { text: string; spoken?: string; name?: string };
export type DutchSymbol = { name?: string; spoken?: string; meanings: Record<string, DutchMeaning> };
export type DutchSymbols = Record<string, DutchSymbol>;

export const symbolsNl = raw as DutchSymbols;

/** The Dutch entry of a symbol, if there is one. */
export const dutchSymbol = (id: string): DutchSymbol | undefined => symbolsNl[id];
