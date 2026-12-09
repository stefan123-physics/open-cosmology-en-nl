import { pageCapitals, spellLetters, speechWords, texToSpeech, type SpeechLang } from "./speech";
import { dutchName } from "./speech-nl";

/**
 * The language read-aloud speaks on this page: Dutch when the page is in Dutch, either a Dutch page of the site or a
 * page the browser translated (Google Translate and the browsers' own translators set <html lang="nl">), else English
 * (docs/DUTCH-PLAN.md §2, Phase 0). Asked at the moment of reading, so a translation made after loading counts.
 */
export function pageSpeechLang(): SpeechLang {
  return typeof document !== "undefined" && /^nl\b/i.test(document.documentElement.lang) ? "nl" : "en";
}

/**
 * One piece of speech, tied to the element on screen it comes from (for highlighting). lang is set for a phrase in
 * another language inside it (`<span lang="fr">Système international d'unités</span>`), which gets a voice of its own
 * language where the device has one (WCAG 3.1.2, Language of Parts).
 */
export type Chunk = { el: HTMLElement; text: string; lang?: string };

const BLOCKS = "h1,h2,h3,h4,p,li,figcaption,.formula-label,.formula-body,blockquote,td,th,.callout-title,.flashcard .fc-text,.ps-row,.pt-row";
const SKIP = "[data-noread],script,style,button,iframe,svg,select,input,.js-plotly-plot,.katex-mathml";

/** Text of one element: maths read from its TeX source, controls and citations removed. */
export function speakableText(el: Element): string {
  return finishText(rawText(el, false), pageSpeechLang());
}

// A foreign phrase in the raw text: \u0001 lang \u0002 text \u0003 (control characters no rule below touches).
const FOREIGN = /\u0001([^\u0002]*)\u0002([^\u0003]*)\u0003/g;
const primary = (lang: string | null | undefined) => (lang ?? "").split("-")[0].toLowerCase();

/**
 * The text of one element in parts: the element's own language, and each phrase marked with another language
 * (`<span lang="fr">`, `<span lang="de">`), which is spoken as written, by a voice of that language. The rules for
 * English and Dutch (numbers, Dutch "les" …) are not applied to the foreign phrases.
 */
export function speakableParts(el: Element, contextLang?: string): { text: string; lang?: string }[] {
  const lang = pageSpeechLang();
  const raw = rawText(el, true, contextLang);
  const parts: { text: string; lang?: string }[] = [];
  let last = 0;
  for (const m of raw.matchAll(FOREIGN)) {
    parts.push({ text: finishText(raw.slice(last, m.index), lang) });
    parts.push({ text: m[2].replace(/\s+/g, " ").trim(), lang: m[1] });
    last = m.index! + m[0].length;
  }
  parts.push({ text: finishText(raw.slice(last), lang) });
  return parts.filter((p) => /[\p{L}\d]/u.test(p.text));
}

function rawText(el: Element, markForeign: boolean, contextLang?: string): string {
  const clone = el.cloneNode(true) as HTMLElement;
  const lang = pageSpeechLang();
  if (markForeign) {
    // Language of the element itself: its own lang or an ancestor's (an English lesson inside a Dutch page has lang="en");
    // a selection, copied out of the page, passes the language of where it was taken from.
    const own = primary(contextLang ?? el.closest("[lang]")?.getAttribute("lang") ?? lang);
    clone.querySelectorAll<HTMLElement>("[lang]").forEach((f) => {
      const l = f.getAttribute("lang") ?? "";
      if (primary(l) !== own && !f.closest(SKIP)) f.replaceWith(document.createTextNode(` \u0001${l}\u0002${f.textContent ?? ""}\u0003 `));
    });
  }
  const capitals = documentCapitals();
  const spoken = documentSpoken(lang);
  clone.querySelectorAll(".katex").forEach((k) => {
    const tex = k.querySelector('annotation[encoding="application/x-tex"]')?.textContent ?? "";
    // engine: spell symbol letters an engine would read as units after a number ("m sub 1 em sub 2")
    k.replaceWith(document.createTextNode(" " + texToSpeech(tex, { capitals, engine: true, spoken, lang }) + " "));
  });
  clone.querySelectorAll(SKIP).forEach((n) => n.remove());
  // Maths already in words ("In words" lines, "Say it" names): their lone letters are symbols, spelled as the engine
  // text spells them ("a dot" is "eigh dot", not the article).
  const mathsWords = [...clone.querySelectorAll<HTMLElement>("[data-maths-words]")];
  if (clone.matches("[data-maths-words]")) mathsWords.push(clone);
  // In Dutch, a line that has its TeX is read from it in Dutch: its text is English, or a browser's translation of it.
  mathsWords.forEach(
    (w) =>
      (w.textContent =
        lang === "nl" && w.dataset.tex
          ? texToSpeech(w.dataset.tex, { capitals, engine: true, spoken, lang })
          : spellLetters(w.textContent ?? "", lang))
  );
  // A formula's name ends before the formula, with a pause (a selection can hold both).
  clone.querySelectorAll(".formula-label").forEach((l) => l.append(". "));
  return clone.textContent ?? "";
}

/** The English or Dutch reading rules, on text without foreign phrases. */
function finishText(text: string, lang: SpeechLang): string {
  const words = speechWords(lang).w;
  return text
    .replace(ROMAN_AFTER, (_, word: string, a: string, sep = "", b?: string) =>
      `${word} ${ROMAN[a]}${b ? sep + ROMAN[b] : ""}`) // "Year I", "Jaar I–IV", "Chapter IX": numbers, not the word "I"
    // Dutch "les" was read as the French article ("lé") by some Dutch voices; "less" is said as the Dutch word.
    .replace(lang === "nl" ? /(?<![\p{L}\d])([Ll])es(?![\p{L}\d])/gu : /(?!)/, "$1ess")
    // Loanwords spelled with foreign letters, which English voices stumble over: said as English speakers say them.
    .replace(lang === "en" ? /smörgåsbord/gi : /(?!)/, (w) => (w[0] === "S" ? "Smorgasbord" : "smorgasbord"))
    .replace(SUPERSCRIPTS, (run) => superscriptWords(run, lang)) // typed powers in text: m/s², 10⁻¹⁸, 10ⁿ
    .replace(/(\d)\s*[–—]\s*(?=\d)/g, `$1 ${words.to} `) // ranges in text: 3–5 Mpc is "3 to 5 Mpc"
    .replace(/(^|[\s(])−\s*(?=\d)/g, `$1${words.minus} `) // a typeset minus sign before a number
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Roman numerals after a word that numbers something (years, chapters, blocks, parts): engines read a lone "I" as the
 * pronoun or the letter, so "Year I" and "Jaar I" were heard wrongly. They become digits ("Year 1", "Jaar 1–4").
 */
const ROMAN: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 };
const NUMERAL = "(X|IX|IV|VI{0,3}|I{1,3})(?![A-Za-z])";
const ROMAN_AFTER = new RegExp(
  `\\b([Yy]ears?|[Jj]aar|[Jj]aren|[Cc]hapters?|[Hh]oofdstuk(?:ken)?|[Bb]lock|[Bb]lok|[Pp]art|[Dd]eel)\\s+${NUMERAL}` +
    `(?:(\\s*[–-]\\s*|\\s+(?:to|tot|and|en|t/m)\\s+)${NUMERAL})?`,
  "g"
);

/**
 * Superscript characters typed in text (not KaTeX, which is read from its TeX): engines drop them or run them into
 * the base, so "10ⁿ" was heard as "10n". A run of them is one exponent: ² "squared", ³ "cubed", else "to the power …".
 */
const SUPERSCRIPT_CHARS: Record<string, string> = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
  "⁺": " plus ", "⁻": " minus ", "⁼": " equals ", "⁽": " ( ", "⁾": " ) ", "ⁿ": "n", "ⁱ": "i",
};
const SUPERSCRIPTS = new RegExp(`[${Object.keys(SUPERSCRIPT_CHARS).join("")}]+`, "g");
function superscriptWords(run: string, lang: SpeechLang = "en"): string {
  const w = speechWords(lang).w;
  const power = [...run]
    .map((c) => SUPERSCRIPT_CHARS[c])
    .join("")
    .replace(/ (plus|minus|equals) /g, (_, op: "plus" | "minus" | "equals") => ` ${w[op]} `)
    .replace(/\s+/g, " ")
    .trim();
  return power === "2" ? ` ${w.squared} ` : power === "3" ? ` ${w.cubed} ` : ` ${w.toPower} ${power} `;
}

/**
 * Capitals said "capital R" on the page being read: those whose small letter the page's maths also uses (the same
 * rule as the "In words" panels and the symbol popups, lib/speech.ts pageCapitals). Worked out once per page.
 */
let capitalsCache: { path: string; count: number; capitals: string[] } | null = null;
function documentCapitals(): string[] {
  const annotations = document.querySelectorAll('main annotation[encoding="application/x-tex"], article annotation[encoding="application/x-tex"]');
  const path = location.pathname;
  if (capitalsCache && capitalsCache.path === path && capitalsCache.count === annotations.length) return capitalsCache.capitals;
  const capitals = pageCapitals([...annotations].map((a) => a.textContent ?? ""));
  capitalsCache = { path, count: annotations.length, capitals };
  return capitals;
}

/**
 * Spoken names that differ on this page ("v_i" -> "v initial", lib/symbols.ts pageSpoken), which the lesson page puts
 * on its read root as data-spoken. Pages without any have none, and the registry's general names apply.
 */
let spokenCache: { path: string; lang: SpeechLang; spoken: Record<string, string> } | null = null;
function documentSpoken(lang: SpeechLang = pageSpeechLang()): Record<string, string> {
  const path = location.pathname;
  if (spokenCache?.path === path && spokenCache.lang === lang) return spokenCache.spoken;
  let spoken: Record<string, string> = {};
  try {
    const root = document.querySelector<HTMLElement>("[data-read-root]");
    const raw = root?.dataset.spoken;
    if (raw) spoken = JSON.parse(raw);
    // A page the browser translated still carries the English names: put them into Dutch. A Dutch page of the site
    // marks its content lang="nl" itself (DUTCH-PLAN.md §3.1a) and already has Dutch names.
    if (lang === "nl" && !root?.closest("[lang]:not(html)")?.getAttribute("lang")?.startsWith("nl"))
      spoken = Object.fromEntries(Object.entries(spoken).map(([k, v]) => [k, dutchName(v)]));
  } catch {}
  spokenCache = { path, lang, spoken };
  return spoken;
}

/** Inside a closed <details> (a hint or a solution not opened yet), or one that is not shown at all. */
function inClosedDetails(el: HTMLElement) {
  for (let d = el.closest("details"); d; d = d.parentElement?.closest("details") ?? null) {
    if (!d.open && !el.closest("summary")) return true;
    if (getComputedStyle(d).display === "none") return true;
  }
  return false;
}

function isVisible(el: HTMLElement) {
  if (el.closest("[hidden]")) return false;
  // Problem sets: statements and opened hints and solutions are read; closed ones never are.
  if (inClosedDetails(el)) return false;
  const s = getComputedStyle(el);
  return s.display !== "none" && s.visibility !== "hidden";
}

/**
 * Split long text at sentence boundaries. Short utterances start faster, can be skipped, and avoid
 * Chrome's habit of stopping long utterances after about 15 seconds.
 */
export function splitSentences(text: string, max = 220): string[] {
  if (text.length <= max) return [text];
  // A sentence ends only at . ! or ? followed by a space (or the end), so a decimal point
  // ("minus 4.2 times ten cubed") stays inside its number instead of ending a piece at "4.".
  const sentences = text.match(/[^]*?[.!?]+["')\]]*(?:\s+|$)|[^]+$/g) ?? [text];
  const out: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if ((cur + s).length > max && cur) {
      out.push(cur.trim());
      cur = "";
    }
    cur += s;
  }
  if (cur.trim()) out.push(cur.trim());
  // Hard-split anything still too long (e.g. a very long formula).
  return out.flatMap((s) => (s.length <= max * 1.6 ? [s] : s.match(new RegExp(`.{1,${max}}(\\s|$)`, "g")) ?? [s]));
}

/** All readable blocks inside a root element, in document order. */
export function collectChunks(root: Element): Chunk[] {
  const blocks = root.matches(BLOCKS) ? [root as HTMLElement] : [...root.querySelectorAll<HTMLElement>(BLOCKS)];
  const chunks: Chunk[] = [];
  for (const el of blocks) {
    if (el.closest("[data-noread]") && !root.closest("[data-noread]")) continue;
    if (!isVisible(el)) continue;
    // A container whose children are blocks is read through those children.
    if (el !== root && el.querySelector("p,li,h2,h3,h4,blockquote,.formula-body")) continue;
    // Formula bodies are read inside their figure; skip katex inside a formula label etc.
    for (const { text, lang } of speakableParts(el))
      for (const part of splitSentences(text)) chunks.push(lang ? { el, text: part, lang } : { el, text: part });
  }
  return chunks;
}

/** Chunks for the user's current text selection (null if nothing is selected). */
export function selectionChunks(): Chunk[] | null {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
  if (sel.toString().trim().length < 2) return null;
  // Read the selected DOM (not toString(), which repeats rendered maths) so formulas are spoken properly.
  // A mouse drag over a formula selects only its visible glyphs ("a×10n"), not the hidden TeX source that KaTeX
  // keeps beside them, so widen the range to every formula it starts or ends in: those are then read from TeX.
  const range = sel.getRangeAt(0).cloneRange();
  const elementOf = (node: Node) => (node.nodeType === 1 ? (node as Element) : node.parentElement);
  // A selection inside maths written in words (a formula's "In words" line, a symbol's "Say it" name, the answer box's
  // preview: every element marked data-maths-words) reads just what is selected and highlights just that element:
  // all of it from its TeX when it has one (data-tex), else the selected words with their letters spelled ("a" is
  // "eigh", not the article).
  const words = elementOf(range.startContainer)?.closest<HTMLElement>("[data-maths-words]");
  if (words && words.contains(range.endContainer)) {
    const selected = sel.toString().replace(/\s+/g, " ").trim();
    const whole = (words.textContent ?? "").replace(/\s+/g, " ").trim();
    const tex = words.dataset.tex;
    const lang = pageSpeechLang();
    const text =
      tex && selected === whole
        ? texToSpeech(tex, { capitals: documentCapitals(), engine: true, spoken: documentSpoken(lang), lang })
        : spellLetters(selected, lang);
    if (text.length < 2) return null;
    return splitSentences(text).map((t) => ({ el: words, text: t }));
  }
  const formulaAt = (node: Node) => elementOf(node)?.closest(".katex");
  const first = formulaAt(range.startContainer);
  const last = formulaAt(range.endContainer);
  if (first) range.setStartBefore(first);
  if (last) range.setEndAfter(last);
  const box = document.createElement("div");
  box.appendChild(range.cloneContents());
  box.querySelectorAll(".katex-html").forEach((h) => {
    // Keep the visual copy only when the TeX source was not part of the selection.
    if (h.parentElement?.querySelector('annotation[encoding="application/x-tex"]')) h.remove();
  });
  const node = range.commonAncestorContainer;
  const el = (node.nodeType === 1 ? (node as HTMLElement) : node.parentElement) ?? document.body;
  const parts = speakableParts(box, el.closest("[lang]")?.getAttribute("lang") ?? pageSpeechLang());
  if (parts.map((p) => p.text).join(" ").length < 2) return null;
  // A selection inside a foreign phrase has the phrase as its element, whose lang the player uses.
  return parts.flatMap(({ text, lang }) => splitSentences(text).map((t) => (lang ? { el, text: t, lang } : { el, text: t })));
}

/** A short label for a region, used in the player bar ("Coordinate systems", "Worked example: …"). */
export function regionLabel(root: Element): string {
  const h = root.querySelector("h1,h2,h3");
  return h ? speakableText(h) : "";
}
