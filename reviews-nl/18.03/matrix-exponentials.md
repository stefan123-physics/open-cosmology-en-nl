Reviewer: Opus. Pair: content/year-2/18.03/matrix-exponentials.mdx / content-nl/year-2/18.03/matrix-exponentials.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels, the Plot labels and caption, the cosh–sinh example, the initial value problem, the exponential law, the computing section, the three-step WorkedExample and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the previous page: "de fundamentaalmatrix", "de wronskiaan", "de exponentenregel" (as complex-exponentials), "de eenheidsmatrix", "de diagonaalelementen", "de hyperbolische functies"; pronouns for "de matrix", "de reeks" and "de exponentiaal" (ze/haar) are right. The spot-check script reported no hits.

Points the orchestrator asked about:
- "de eigenwaardemethode": accepted; the right compound (as "eigenwaardeprobleem", no linking -n), bracketed at first use.
- "de elementen buiten de diagonaal": accepted; the usual Dutch for off-diagonal entries and transparent. It could take a bracket parallel to "diagonaalelementen (diagonal entries)" (finding 3), optional.
- "commuteren": accepted; the standard Dutch term for matrices, bracketed "(commute)" at first use in the body.
- "Waarom men zo dol is op $e^{At}$": accepted. "People" here are mathematicians and engineers in general, not the reader, so "je" would change the meaning; "men" is correct Dutch for that. "Waarom iedereen zo dol is op $e^{At}$" would sound a little less formal, optional.
- "Het addertje onder het gras": accepted; an exact and natural idiom for "the catch".
- Quiz choice "De exponentiële functie van elk element van $A$": accepted; it says entry-by-entry exponentiation, like "Each entry of $A$ exponentiated", and stays a wrong choice.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | leadsTo, "Lineaire stelsels ontkoppelen door een verandering van variabelen." | minor | "change of variables" is "de variabelentransformatie" (TERMEN, term extract, and the decoupling page itself: "een lineaire variabelentransformatie (change of variables)"). | "Lineaire stelsels ontkoppelen met een variabelentransformatie." |
| 2 | Samenvatting, "Het beginwaardeprobleem: $\vec x = e^{At}\vec x_0$." | minor | The subject term "beginwaardeprobleem" (initial value problem) gets no English bracket anywhere in the body (the heading and a Step title come first, where brackets do not go; the section's prose never names it). | "Het beginwaardeprobleem (initial value problem): $\vec x = e^{At}\vec x_0$." |
| 3 | e^(At) berekenen, "gelijke diagonaalelementen (diagonal entries) en gelijke elementen buiten de diagonaal" | minor | Optional: the companion term has its bracket, this one not. | "en gelijke elementen buiten de diagonaal (off-diagonal entries)" |
| 4 | Een formule, geen methode, "Software zoals Matlab, Maple of Mathematica berekent haar even gemakkelijk" | minor | "haar" points back grammatically to "de reeks" of the previous sentence; the English "it" is the matrix exponential itself, which software computes without summing the series. | "berekent $e^{At}$ even gemakkelijk als een gewone exponentiële functie" |
| 5 | WorkedExample (a), "met het voorbeeld uit het college met $2t$ in plaats van $t$" | minor | Two "met" in a row read awkwardly. | "volgens het voorbeeld uit het college, met $2t$ in plaats van $t$" |

Overall: a faithful and fluent translation with no meaning, maths or number errors; the idioms ("het addertje onder het gras", "om en om") fit well and the terms are consistent with the previous page. The findings are a term in the leadsTo line, one missing bracket and small language points.

Note on the English page (not a finding on the Dutch): the heading "Computing e^(At)" and the Plot curve labels "cosh t" and "sinh t" contain maths written as plain text (copied unchanged into the Dutch, as the machine notes require).

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: leadsTo "Lineaire stelsels ontkoppelen met een variabelentransformatie." |
| 2 | Applied: summary "Het beginwaardeprobleem (initial value problem): $\vec x = e^{At}\vec x_0$." |
| 3 | Applied: "gelijke elementen buiten de diagonaal (off-diagonal entries)". |
| 4 | Applied in words: "berekent de matrixexponentiaal even gemakkelijk …". Writing $e^{At}$ there would add inline maths the English sentence does not have and break the maths parity. |
| 5 | Applied: "volgens het voorbeeld uit het college, met $2t$ in plaats van $t$". |

"Waarom men zo dol is op $e^{At}$" stays (accepted). parity.py: OK. spotcheck.py: no hits. status: draft.
