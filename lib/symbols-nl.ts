/**
 * Dutch names and spoken names of the symbols (docs/DUTCH-PLAN.md §3.7 point 4, §3.8): data/symbols-nl.json, keyed by
 * the English entry id, with only `name` and `spoken` per entry. Imported as JSON, so it is bundled and works in the
 * browser too: lib/speech-nl.ts takes the general spoken names from here. The Dutch meanings (keyed by a hash of their
 * English text) are in data/symbols-nl/<course>.json and are read on the server only, by lib/symbols-nl-meanings.ts,
 * so the 28,000 meanings never reach the browser bundle.
 */
import raw from "../data/symbols-nl.json";

export type DutchSymbol = { name?: string; spoken?: string };
export type DutchSymbols = Record<string, DutchSymbol>;

export const symbolsNl = raw as DutchSymbols;

/** The Dutch entry of a symbol (its name and spoken name), if there is one. */
export const dutchSymbol = (id: string): DutchSymbol | undefined => symbolsNl[id];
