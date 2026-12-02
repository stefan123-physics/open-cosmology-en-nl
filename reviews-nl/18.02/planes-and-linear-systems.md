Reviewer: Opus. Pair: content/year-1/18.02/planes-and-linear-systems.mdx / content-nl/year-1/18.02/planes-and-linear-systems.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions, three flashcards, the leadsTo line), every heading, the six Formula labels, both bullet lists, the worked example and the summary. Meaning, order and maths match the English. The quiz choices keep the English order and stay right or wrong in the same way ("loodrecht op elkaar" / "evenwijdig" / "geen van beide"). The `\text{}` words are translated (`\text{ is inverteerbaar}`, `\text{ staat loodrecht op }`, `\text{ en }`). The terms follow TERMEN.md and the earlier 18.02 pages: "het stelsel lineaire vergelijkingen (linear system)", "de normaalvector (normal vector)", "het uitproduct (cross product)", "de geadjugeerde matrix (adjoint matrix)", "de triviale oplossing (trivial solution)", "het parallellepipedum (parallelepiped)", "coplanair (coplanar)", "het inproduct (dot product)". Each bracket stands at the term's first use in the body. "Inverteerbaar (invertible)" is bracketed in the Summary. That is its first use in the prose; before it the word appears only in a Formula label and in the TeX, so it is acceptable. Pronouns are right: "Ze is alleen de afstand … je haar delen" (de constante), "omdat ze door de oorsprong gaat, ligt ze" (de lijn, feminine as in Woordenlijst), "Hij staat ook loodrecht" (the vector), "als die nul is" (de determinant). "Anders moet je haar delen door de lengte van de normaalvector" makes the English "scaled by" precise without changing its meaning.

The translator's own terms:
- "het linkerlid / het rechterlid": right, the standard Dutch terms, bracketed at first use.
- "evenwijdig", "loodrecht": right, bracketed at first use (both in the paragraph "Door een ander punt").
- "matrixvorm": good, an ordinary compound that needs no bracket.
- "de tegenspraak": right ("de strijdigheid" would also do).
- "de constante", "de determinant", "de inverse" without a bracket: right, because the words are the same in both languages.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Homogene stelsels, last paragraph: "(Dit vraagt dat $\vec N_1$ en $\vec N_2$ niet evenwijdig zijn; …)" | minor | "Dit vraagt dat" is a calque of "This needs". | "(Hiervoor mogen $\vec N_1$ en $\vec N_2$ niet evenwijdig zijn; …)" |
| 2 | Algemene stelsels, first sentence: "… zijn de vlakken die van $AX = 0$, verschoven naar evenwijdige posities" | minor | "verschoven naar evenwijdige posities" is a word-for-word rendering of "shifted to parallel positions". | "… zijn de vlakken die van $AX = 0$, evenwijdig verschoven" |
| 3 | Samenvatting, bullet 1: "$d$ verschuift het vlak en ligt vast door een willekeurig punt van het vlak" | minor | "ligt vast door" reads awkwardly here. The English "fixed by any one point on it" is clearer as an active sentence. | "$d$ verschuift het vlak, en één willekeurig punt van het vlak legt $d$ vast" |
| 4 | Quiz 3, question: "Een 3 × 3-stelsel met $\det A = 0$ kan hebben…" | minor | The verb is pulled forward to sit before the ellipsis, which is not Dutch word order ("kan … hebben"). | "Wat kan een 3 × 3-stelsel met $\det A = 0$ hebben?" |

Overall: a faithful, clear translation with no meaning, maths or number errors. The terms are consistent with TERMEN.md and with the three 18.02 pages already reviewed, and every English bracket is at its first use. The findings are four small wording points.

## Resolution (2026-12-02, by the translator)

1. Applied: "(Hiervoor mogen $\vec N_1$ en $\vec N_2$ niet evenwijdig zijn; …)".
2. Applied: "… zijn de vlakken die van $AX = 0$, evenwijdig verschoven".
3. Applied, with "haar" for the second $d$ so that the inline maths stays equal to the English: "$d$ verschuift het vlak, en één willekeurig punt van het vlak legt haar vast."
4. Applied: quiz 3 now asks "Wat kan een 3 × 3-stelsel met $\det A = 0$ hebben?"

parity.py: OK. spotcheck.py: no hits.

Orchestrator addition (2026-12-02): the Summary bullet now ends "één willekeurig punt van het vlak legt die waarde vast" ("haar" had only the bare $d$ to refer to). Fix pass checked by grep on all four findings.
