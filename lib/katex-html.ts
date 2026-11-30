/**
 * Rendered maths must never be changed by a browser translator (docs/DUTCH-PLAN.md §3.7): KaTeX's HTML and its MathML
 * get `translate="no"` on the outer element, which Chrome, Edge, Safari and Firefox's translators respect.
 * No imports: server code and client components both use this.
 */
export const noTranslate = (html: string): string => html.replace(/^<span class="katex/, '<span translate="no" class="katex');
