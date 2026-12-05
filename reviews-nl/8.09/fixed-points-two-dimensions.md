Reviewer: Opus. Pair: content/year-4/8.09/fixed-points-two-dimensions.mdx / content-nl/year-4/8.09/fixed-points-two-dimensions.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the leadsTo line), the intro, all sections, every Formula label ("2 × 2" kept as plain text), both worked examples, the three Plots (curve and point labels, captions) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way; numbers in prose and Plot labels use the decimal comma ("0,968", "H = −0,15"), maths keeps the point. Terms follow the term extract and orchestrator decisions: "het spoor (trace)", "de knoop", "de spiraal", "de ster", "de ontaarde knoop", "het centrum", "het zadelpunt", "Lyapunov-stabiel", "de stabiele / instabiele variëteit", "instabiele knoop / spiraal" as fixed compounds and "labiel" for an unstable fixed point, "de Jacobimatrix", "het attractiebekken", "de reeks van Taylor", "het model van Lotka en Volterra", "de verschrijving" for the slips in the notes, "de dubbele put". Pronouns are right ("de baan ... voordat ze terugkeert", "het vaste punt ... zijn soort", "de hamiltoniaan ... zijn stationaire punten").

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Twee ontkoppelde stromingen", "de **instabiele variëteit** (unstable manifold) (pagina 165)" | minor | English-term bracket directly before another bracket. | "Als $a > 0$, is de oorsprong een **zadelpunt** (pagina 165): banen komen binnen langs de $y$-as, de **stabiele variëteit** (stable manifold), en vertrekken langs de $x$-as, de **instabiele variëteit** (unstable manifold)." |
| 2 | "## Eigenwaarden uit spoor en determinant", "Zoek ... langs eigenvectoren (eigenvectors) (pagina 166):" | minor | English-term bracket directly before another bracket. | "Zoek (pagina 166) voor een algemene $M$ naar oplossingen langs eigenvectoren (eigenvectors):" |
| 3 | "Twee ontkoppelde stromingen", "De aantekeningen noemen alle drie stabiele knopen; ... **stabiele knopen** (stable nodes) zijn" | minor | The bracket is not at the first use, which is earlier in the same sentence; the summary already has "knopen (nodes)" and "stabiel (stable)". | Drop "(stable nodes)". |
| 4 | Same paragraph, "dus klappen de banen eerst naar de $y$-as" | minor | "klappen naar" for "collapse onto" is unidiomatic. | "dus worden de banen eerst naar de $y$-as gedrukt en glijden ze daarlangs naar binnen" |
| 5 | Same paragraph and "2. Gelijke reële eigenwaarden", "rechte halfrechten" (twice) | minor | Pleonasm: a halfrechte is straight. | "zijn de banen halfrechten" |
| 6 | "1. Reële, verschillende eigenwaarden", "dus komen de banen aan rakend aan $\vec a_+$" | minor | Clumsy word order; "aankomen rakend aan" is unclear. | "dus naderen de banen het vaste punt rakend aan $\vec a_+$, de langzame richting" |
| 7 | "Konijnen en schapen", "Alleen zou een populatie bijvoorbeeld ..." | minor | "Alleen" reads first as "only", not "alone". | "Zonder de andere soort zou een populatie bijvoorbeeld $\dot x = x(1 - x)$ kunnen volgen" |
| 8 | Same section, "De groeifactoren bevoordelen de konijnen (3 voor $x$, 2 voor $y$)" | minor | 3 and 2 are growth rates, not factors; the Dutch 18.03 pages use "groeisnelheid". | "De groeisnelheden bevoordelen de konijnen" |
| 9 | Quiz 3, "Welke van deze lineaire indelingen kunnen niet-lineaire termen veranderen?" | minor | Subject and object are both plural, so the Dutch can be read the wrong way round (classifications changing terms). | "Welke van deze lineaire indelingen kan door niet-lineaire termen veranderen?" |
| 10 | Summary bullet 4, "een centrum kan stabiliteit verliezen of winnen" | minor | "stabiliteit winnen" is a calque (STIJL §5a on "winnen"). | "een centrum kan stabiel of labiel worden" |

Overall: a faithful, complete translation with no meaning, physics or number errors; the classification, the stability definitions and the slips in the notes are all carried over correctly. The findings are two brackets placed directly before page brackets, one misplaced bracket, and some unidiomatic wording. parity.py: OK. spotcheck.py: one hit, "stabiele knoop (alleen schapen)", a false positive (an aside, not a term bracket). No em dashes, no control characters. The Dutch Plot labels ("τ² = 4Δ (ster, ontaarde knoop)", "instabiele spiralen", "gelineariseerde slinger, q = 2") are no longer than the English.

Note for the English page: no maths as plain text in its Formula labels, captions or titles; the flashcard front "Conservative systems with a conserved E(x)" has plain-text maths (a flashcard, so outside the listed places; the Dutch copies it).

## Resolution (2026-12-05, by the translator)

1. Applied: "(pagina 165)" moved after "**zadelpunt**".
2. Applied: "Zoek (pagina 166) voor een algemene $M$ naar oplossingen langs eigenvectoren (eigenvectors):".
3. Applied: "(stable nodes)" dropped.
4. Applied: "worden de banen eerst naar de $y$-as gedrukt en glijden ze daarlangs naar binnen".
5. Applied: "halfrechten" without "rechte", in both places.
6. Applied: "dus naderen de banen het vaste punt rakend aan $\vec a_+$, de langzame richting".
7. Applied: "Zonder de andere soort zou een populatie bijvoorbeeld ...".
8. Applied: "De groeisnelheden bevoordelen de konijnen".
9. Applied: "Welke van deze lineaire indelingen kan door niet-lineaire termen veranderen?".
10. Applied: "een centrum kan stabiel of labiel worden".

parity.py: OK. spotcheck.py: 1 hit, "stabiele knoop (alleen schapen)", a false positive (an aside). status: draft.
