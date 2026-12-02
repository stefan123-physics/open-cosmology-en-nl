Reviewer: Claude Opus 5.5. Pair: content/year-1/8.02/continuous-charge-distributions.mdx / content-nl/year-1/8.02/continuous-charge-distributions.mdx.

What I checked: frontmatter (title, summary, quiz, flashcards, leadsTo), every section, the Plot (labels and caption), the worked example, the Callout and the summary, side by side with the English. Every sentence has its counterpart; quiz choices keep their order and truth (quiz 3 was turned into a question, "Hoe gedraagt het veld zich ...", with choices that still complete it correctly). The densities are right: ρ per unit volume, σ per unit area ("per eenheid van oppervlakte", "oppervlakteladingsdichtheid", with "oppervlak" for the surface itself), λ per unit length; "coulomb per kubieke meter"; the field jumps "met $\sigma/\varepsilon_0$" across the sheet and points away from it on both sides for $\sigma > 0$. Numbers in prose are Dutch ("0,1 m"). No em dashes. Brackets at first use in running text: puntladingen, volumeladingsdichtheid, massadichtheid, oppervlakteladingsdichtheid, lineaire ladingsdichtheid, eenheidsvector, superpositie, vectorintegraal, middelloodlijn, straal, Taylor expansion, oneindig vlak, laag (sheet), omgekeerde-kwadratenwet, gravitatievelden. Pronouns: "lading ... haar", "de volumeladingsdichtheid ... ze", "het veld van de ring ... zijn piek", "de bol ... die ... zijn oppervlak ... zijn massa" (bol is masculine), "het (veld) ... Guth gebruikt het": all right.

The spot-check script's hits: "getal (scalair veld)", "vector (vectorveld)", "circulatie (rotatie)" (other page) and "ring (hieronder)" are not English brackets. "middelloodlijn (perpendicular bisector)" follows the bold run-in heading "**Op de middelloodlijn.**", which plays the part of a heading (the English has the same run-in), so the bracket is at the first use in running text. No finding.

The translator's questions, as far as they concern this page:
- (5) "de staaf", "de ring", "de bol" with hij/zijn: correct (all masculine).
- (7) volume-/oppervlakte-/lineaire ladingsdichtheid: correct and standard ("lijnladingsdichtheid" would also do). "middelloodlijn" for perpendicular bisector: the exact Dutch school term. "Coulombveld": correct spelling under decision 1 (one word, capital); a bracket "(Coulomb field)" is optional since it is "het veld van Coulomb" in plain words. "ontwikkeling in een reeks van Taylor": correct but heavy (finding 4).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 2 explanation: "Elk stukje van de ring wordt opgeheven door het tegenoverliggende stukje" | minor | It is the field of each piece that is cancelled, not the piece itself (the English is elliptic too, but Dutch "opheffen" of a piece of ring reads as physics nonsense). | "Het veld van elk stukje van de ring wordt opgeheven door dat van het tegenoverliggende stukje" |
| 2 | Quiz 1 explanation: "en dat is voor een homogene staaf $Q/L$" | minor | "homogene staaf" reads as a rod of uniform material; meant is a uniformly charged rod, as the question says. | "en dat is voor een gelijkmatig geladen staaf $Q/L$ coulomb per meter." |
| 3 | Het veld als integraal: "schrijf $dq$ uit in de integratievariabele" | minor | Dutch says "uitdrukken in". | "druk $dq$ uit in de integratievariabele" |
| 4 | Een geladen schijf: "geeft een ontwikkeling in een reeks van Taylor (Taylor expansion) weer de puntlading $Q/(4\pi\varepsilon_0 z^2)$" | minor | Heavy term, and the formula is the field of a point charge, not the charge. 18.01 uses "de reeks van Taylor" and "de formule van Taylor"; an expansion is not in decision 1's van-list, so "de Taylorontwikkeling" fits the rule. | "geeft een Taylorontwikkeling (Taylor expansion) weer het veld van een puntlading, $Q/(4\pi\varepsilon_0 z^2)$" |
| 5 | Callout: "Guth gebruikt het om af te leiden hoe een gelijkmatig gevuld, uitdijend heelal vertraagt" | minor | The expansion slows down, not the universe itself; "een heelal vertraagt" is a calque of "slows down". | "hoe de uitdijing van een gelijkmatig gevuld heelal vertraagt" |
| 6 | Intro: "kun je een voor een optellen" | minor | Spelling: accents make the numeral clear. | "kun je één voor één optellen" |

Overall: a faithful translation with correct physics and no errors; the charge densities, the field jump and the limits are worded exactly. The findings are a quiz explanation that cancels pieces instead of their fields, "homogene staaf" for a uniformly charged rod, and a heavy "ontwikkeling in een reeks van Taylor" that also recovers "de puntlading" instead of its field.

## Resolution (2026-12-02, by the translator)

All 6 findings applied:
1. The quiz 2 explanation now reads "Het veld van elk stukje van de ring wordt opgeheven door dat van het tegenoverliggende stukje".
2. In the quiz 1 explanation, "homogene staaf" is now "gelijkmatig geladen staaf".
3. "schrijf $dq$ uit in" is now "druk $dq$ uit in".
4. Now reads "geeft de Taylorontwikkeling (Taylor expansion) weer het veld van een puntlading, $Q/(4\pi\varepsilon_0 z^2)$", in the form the coordinator settled (decision 1).
5. In the Callout, "hoe een … heelal vertraagt" is now "hoe de uitdijing van een gelijkmatig gevuld heelal vertraagt".
6. "een voor een" is now "één voor één".

parity.py: OK. spotcheck.py flags only "ring (hieronder)" and "middelloodlijn (perpendicular bisector)". The review already explained both: the first is not a term bracket, and the second follows the run-in heading.
