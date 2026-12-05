Reviewer: Opus. Pair: content/year-4/8.09/hamiltonian-generators-conservation-laws.mdx / content-nl/year-4/8.09/hamiltonian-generators-conservation-laws.mdx.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Behouden grootheden, "De quantumversie: een waarneembare grootheid (observable)" | minor | TERMEN's main list has "de observabele" (the "waarneembare grootheid" is only an "ook"), and 24 Dutch quantum pages (8.04, 8.05, 8.06) use "observabele"; this is the only page with "waarneembare grootheid". | "De quantumversie: een observabele (observable) is behouden als ze commuteert (commutes) met de hamiltoniaan." |
| 2 | Summary, "Een grootheid zonder expliciete tijdafhankelijkheid" | minor | Missing first-use bracket for a subject term; the sibling page poisson-brackets-symplectic-condition brackets it. | "Een grootheid zonder expliciete tijdafhankelijkheid (explicit time dependence) is behouden (conserved) …" |
| 3 | De beweging als kanonieke transformatie, "(Onze opmerking, … daarom volgt de stelling van Liouville" | minor | Missing first-use bracket. The bracket would sit inside a bracketed aside, which the orchestrator rules forbid, so it cannot simply be added here; it is acceptable to leave it, or rephrase so the aside closes before the term. | Leave as is, or: "Onze opmerking, niet die van de aantekeningen: daarom volgt de stelling van Liouville (Liouville's theorem) uit paragraaf 4.2 …" written as a normal sentence. |
| 4 | Flashcard 5 back, "Dus $G$ is behouden precies als de transformatie die ze genereert"; same in the body, "**$G$ is een bewegingsconstante precies als de transformatie die ze genereert**" | minor | $G$ is the generator here, and the last summary bullet refers to "een generator … als hij". "ze" reads as if it points to a feminine noun that is not there (flashcard) or to "bewegingsconstante" (body). Clearer to repeat $G$. (The page summary's "een grootheid $G$ … die ze genereert" is correct: ze = de grootheid.) | "… precies als de transformatie die $G$ genereert $H$ onveranderd laat" (both places). |
| 5 | In de gestapelde notatie (stacked notation) van paragraaf 4.2 | minor | "gestapelde notatie" is a calque; the Dutch 8.09 page of Section 4.2 never says "stapelen" but "in één vector" / "onder elkaar zetten". Not a subject term, so the bracket is not needed either. | "In de vectornotatie van paragraaf 4.2, met alle coördinaten en impulsen in één vector $\vec\eta$, zijn beide veranderingen één haakje:" |
| 6 | Behouden grootheden, "Het gewone geval is …" | minor | "The common case" is the usual case, not the ordinary one. | "Het gebruikelijke geval is …" |
| 7 | Symmetrieën en behoudswetten, "en elke zulke symmetrie met een behouden grootheid" | minor | "elke zulke" is not idiomatic Dutch. | "en omgekeerd hoort bij elke symmetrie van die soort een behouden grootheid." |
| 8 | De beweging als kanonieke transformatie, "nodigt uit tot een **actieve** lezing (active reading)" | minor | Acceptable, but "lezing" for "reading" (interpretation) is slightly literary; "opvatting" is the usual word with actief/passief in physics, and the page itself later says "deze actieve kijk". Optional. | "nodigt uit tot een **actieve** opvatting (active reading)" |

Spotcheck: the hit at line 129 ("de grafiek", no pronoun follows) and the caption hit (the letters m and s are units after $…$) are false positives.

Translator's choices asked about: "de Heisenbergvergelijking" (as on the Dutch 8.05 pages, with bracket in the summary), "de tijdsevolutie" (as on 18 Dutch pages; "tijdevolutie" is used nowhere), "de infinitesimale kanonieke transformatie" (bracket at the first prose use, after the heading), "de bewegingsconstante" (TERMEN), "de regels van type 2" (matches the Dutch Section 4.1 page, "Transformatie van type 2"), "de passieve hernummering" (TERMEN's "relabelling" row; "herbenoeming" would also do, no change needed) and "Aaneengeregen" (correct spelling, natural in Dutch) are all fine. "de generator (hij)" is right; see finding 4 for the two places that use "ze".

Overall: a faithful and accurate translation; every sentence is there, the physics (signs, order-$\epsilon$ statements, active versus passive) is rendered correctly, numbers and the semicolon list in the caption follow STIJL. The findings are terms and idiom only: chiefly "observabele" instead of "waarneembare grootheid" and a missing bracket for "expliciete tijdafhankelijkheid".

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "een observabele (observable) is behouden als ze commuteert (commutes) met de hamiltoniaan". |
| 2 | Applied: "zonder expliciete tijdafhankelijkheid (explicit time dependence)" in the summary. |
| 3 | Applied, rephrased so the aside is no longer in brackets: "Dit is onze opmerking, niet die van de aantekeningen. Daarom volgt de stelling van Liouville (Liouville's theorem) uit paragraaf 4.2: de beweging behoudt het volume in de faseruimte." |
| 4 | Applied with a change: repeating "$G$" adds inline maths that the English does not have, and parity.py fails on it. Both places now read "de transformatie die deze generator genereert", so no pronoun is left. The summary's "die ze genereert" stays, as the review says. |
| 5 | Applied without the maths: "In de vectornotatie van paragraaf 4.2, met alle coördinaten en impulsen in één vector, zijn beide veranderingen één haakje:" ($\vec\eta$ left out for parity). |
| 6 | Applied: "Het gebruikelijke geval is". |
| 7 | Applied: "en omgekeerd hoort bij elke symmetrie van die soort een behouden grootheid." |
| 8 | Applied: "een **actieve** opvatting (active reading)". |

parity.py: OK. spotcheck.py: 2 hits, both false positives (line 98 "de grafiek" with no pronoun after it; the caption's m and s are units). status: draft.
