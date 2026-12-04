Reviewer: Opus. Pair: content/year-4/8.07/spherical-shell-circular-hole.mdx / content-nl/year-4/8.07/spherical-shell-circular-hole.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, all 29 Formula labels (including the ones that now carry maths in dollars: "om $\hat z$", "binnen, $r < R$", "buiten, $r > R$", "bij $-1$", "voor $\ell > 0$", "voor $\ell = 0$"; all match the English), the worked example (problem and four steps), the plot labels and caption (maths in dollars as in the English) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "het randwaardeprobleem (boundary value problem)", "de oppervlakteladingsdichtheid", "de oppervlakteladingslaag", "de kap", "de kegel", "de halve tophoek", "de evenredigheidsconstanten", "de Legendrereeks", "de afspraak" (convention), "het pillendoosje (pillbox)" as in 8.02, "de wet van Gauss", "de formule van Rodrigues", "het dipoolmoment", "scheef verdeeld" (lopsided). "De potentiaal" is masculine throughout ("hij daalt naar het gat toe", "Buiten nadert hij"); "de identiteit ... Ze geldt", "de reeks ... haar eerste drie termen", "het Legendrepolynoom ... zijn buren" are right. `\text{ als }` is translated; `\text{in}`, `\text{out}` and `\text{const}` stay, as settled. Prose numbers are in Dutch notation ("0,25 nC", "44,9 V", "89,9 V", "67,4 V"); decimals inside maths keep the point.

Tool runs: parity.py OK; plain-maths.mts 0 plain-text formulas, 0 TeX errors; spotcheck.py no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Elke coëfficiënt eruit halen" ... "De integraal uitrekenen", "(of uit de formule van Rodrigues (Rodrigues' formula), die de aantekeningen als "Rodriguez" spellen)" | minor | English-term bracket inside a bracketed aside, and two brackets nested (binding rule). | "(of uit de formule van Rodrigues, die de aantekeningen als "Rodriguez" spellen)" |
| 2 | "Het probleem", "Q is dus de lading die de schil zonder het gat zou dragen" | minor | "schil" / "bolschil" never gets its English bracket in the body (earlier Dutch pages: "bolschil (spherical shell)"); the title does not count. | "$Q$ is dus de lading die de bolschil (spherical shell) zonder het gat zou dragen" |
| 3 | Intro, "Collegeaantekeningen 7 zetten ze aan het werk op een volledig probleem" | minor | Calque of "put them to work on". | "Collegeaantekeningen 7 passen ze toe op een volledig probleem" |
| 4 | "Een slimmere start", "dat een betere keuze van de constanten aan het begin hier sneller komt" | minor | Calque of "gets here faster"; a choice does not "come" somewhere. | "dat je met een betere keuze van de constanten aan het begin hier sneller uitkomt" |
| 5 | "De sprong in het veld", "De lading is nog niet gebruikt, en zij is het die de $\tilde A_\ell$ bepaalt" | minor | Stilted cleft construction. | "De lading is nog niet gebruikt, en juist die bepaalt de $\tilde A_\ell$." |
| 6 | Same section, "de ladingsdichtheid is een stap in $\theta$" | minor | "een stap in θ" is a calque; quiz 4 on this page already says "stapfunctie". | "de ladingsdichtheid is een stapfunctie van $\theta$" |
| 7 | "De integraal uitrekenen", "Eén formule dekt alleen elke $\ell$ als ..." | minor | "alleen" seems to attach to "elke ℓ"; the English says one formula covers all ℓ only on that condition. | "Eén formule geldt alleen voor alle $\ell$ als $P_{-1}(\cos\alpha)$ hier gelezen wordt als $-1$, ..." |
| 8 | Worked example, step "De exacte potentiaal op de as", "Voor een punt op hoogte $z$ ... geeft hij" | minor | "hij" refers to "de integraal", which takes "ze" (REVIEWER-UNI pronoun list). | "... geeft ze $V(z) = ...$" |
| 9 | Same step, "Meer termen dichten het gat tussen de twee" | minor | "het gat" is also the hole in the shell, the subject of the page: the sentence first reads as "more terms close the hole". | "Meer termen verkleinen het verschil, langzaam op de schil zelf, ..." |
| 10 | Frontmatter summary, "Een identiteit voor afgeleiden van Legendrepolynomen doet de integraal" | minor | Calque of "does the integral". | "Met een identiteit voor afgeleiden van Legendrepolynomen is de integraal uit te rekenen: Ã_ℓ = ..." |
| 11 | Quiz 2 explanation, "Voor $\ell = 0$ is ze $P_1(1) + 1 = 2$" | minor | "ze" refers to "de haak", which is masculine. | "Voor $\ell = 0$ is hij $P_1(1) + 1 = 2$" |

The translation is accurate and complete: the continuity argument, the jump condition, the orthogonality step, the derivative identity and the two conventions for $P_{-1}$ all say exactly what the English says, and the worked example's numbers and directions ("naar het gat", "naar het zuiden") are right. The findings are one forbidden nested bracket, a missing bracket for "bolschil" and some calques and pronouns; none changes the meaning.

English page, plain maths outside dollars (note for the orchestrator, not a finding on the Dutch): none in Formula labels, captions or Step/WorkedExample titles ("A 10 cm shell with a 60° hole" holds only a number and a unit). The plot's curve label "ℓ ≤ 2" (`curves[].label`, both languages) is maths as plain text; it is outside the attributes the rule names, and the point labels "hole" / "south pole" are words.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: dropped "(Rodrigues' formula)" inside the aside. |
| 2 | Applied: "de bolschil (spherical shell) zonder het gat". |
| 3 | Applied: "Collegeaantekeningen 7 passen ze toe op een volledig probleem". |
| 4 | Applied: "dat je met een betere keuze van de constanten aan het begin hier sneller uitkomt". |
| 5 | Applied: "en juist die bepaalt de $\tilde A_\ell$". |
| 6 | Applied: "een stapfunctie van $\theta$". |
| 7 | Applied: "Eén formule geldt alleen voor alle $\ell$ als". |
| 8 | Applied: "geeft ze" (de integraal). |
| 9 | Applied: "Meer termen verkleinen het verschil". |
| 10 | Applied: "Met een identiteit voor afgeleiden van Legendrepolynomen is de integraal uit te rekenen: Ã_ℓ = ...". |
| 11 | Applied, using the settled term: "dus de factor tussen haakjes is nul voor $\ell > 0$. Voor $\ell = 0$ is hij ...". The "Het antwoord controleren" section also had "elke haak met $\ell > 0$", which is now "elke factor tussen haakjes met $\ell > 0$". |

parity.py: OK. spotcheck.py: no hits. status: draft.
