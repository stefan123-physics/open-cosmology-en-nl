Reviewer: Opus. Pair: content/year-3/8.06/symmetrization-postulate.mdx / content-nl/year-3/8.06/symmetrization-postulate.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, three leadsTo strings), every heading, all 18 Formula labels, the opening with its aside, "Waar college 23 ophield", "De symmetrisator en de antisymmetrisator", "S en A zijn hermitisch", "Vermenigvuldigen met één permutatie" (with the α₀ remark), "S en A zijn orthogonale projectoren", "Waar S en A een toestand heen brengen" with the "1 plus P21" slip bracket, "Drie deeltjes: S + A is niet 1" with the board-slip bracket and the notes' observable paragraph, the postulate block quote, comments 1 to 7 (with the inaudible-names aside, the page's own sharper form, the "at most" slip bracket and the rows/columns bracket), the worked example (problem and three steps), the cosmology callout and the summary. Meaning, order, physics and numbers match the English; no sentence is left out or added.

Directions and contrasts are kept. Bosons/fermions: postulate "totaal symmetrisch … dan heten de deeltjes **bosonen**, ofwel totaal antisymmetrisch … **fermionen**"; comment 3 "heeltallige spin … zijn bosonen, … halftallige spin … zijn fermionen"; summary "bosonen hebben heeltallige spin en fermionen halftallige spin"; flashcard 3 in the same order. Even/odd: "de identiteit $P_{123}$ en de cycli … zijn even, de transposities … zijn oneven", "twee even permutaties geven een even permutatie, en een even en een oneven geven een oneven", "vallen de oneven permutaties weg en verdubbelen de even". Composite particles: "Waterstof, met twee fermionen, krijgt $(-1)^2 = +1$ en is een boson", "het samengestelde deeltje is een fermion precies als het een oneven aantal ervan bevat". Single / at most: "**één enkele** symmetrische toestand en **hoogstens één** antisymmetrische toestand", and the slip bracket "zet de "hoogstens" eerst bij de symmetrische toestand en verbetert zichzelf dan". Rows/columns: "elke rij (row) is één toestand, elke kolom (column) één deeltje", "rij $\alpha(1)$ uit de eerste kolom". Quiz choices keep their status (quiz 1 third, quiz 2 second, quiz 3 fourth, quiz 4 first right), in the English order.

Relative clauses checked for reversal: "de extra wet van de quantummechanica … die zegt welke toestanden identieke deeltjes mogen hebben", "een nieuw postulaat, dat niet kan worden afgeleid", "een volledig symmetrische observabele … als een observabele die met elke permutatie commuteert", "een determinant, die nul is als twee deeltjes een toestand delen", "Elektronen die geen toestanden kunnen delen, geven de ontaardingsdruk die een witte dwerg overeind houdt" (semantics fix it), "het tellen van toestanden dat leidt tot de verdelingen …" (het tellen: dat). One clause is reversed on its natural reading (finding 1).

Script compare (python3): the 18 tex, 18 cite and 18 at values are identical and in the same order, apart from `\text{ or } 1 \text{ for fermions}` → `\text{ of } 1 \text{ voor fermionen}` (eqs. 8.4.8–8.4.9), which reads correctly ("$n_k = 0$ of 1 voor fermionen"). The inline formulas are the same multiset as in English. Recomputed: quiz 2 ($S + A = \frac13(1 + P_{312} + P_{231})$), quiz 3 ($(-1)^3 = -1$), quiz 4 (6, 10, 16), step (a) ($\frac13$, squared norm $\frac13$), step (b) ($\frac16$, normalised with $\sqrt6$), step (c) (6 + 3 = 9; 10 + 1 = 11, 16 left of 27). Callout 7/8 and 3/4 as in English.

parity.py: `symmetrization-postulate: OK`. spotcheck.py: one bracket warning ("'totaal antisymmetrisch (fermionen)'", line 205) is a false positive: the bracket is the English summary's own "(fermions)" gloss. Six labels with maths as plain text (lines 54, 68, 86, 90, 98, 114: "S en A zijn hermitisch", "Een permutatie die op S en A werkt", "S is gelijk aan zijn kwadraat", "A en S zijn orthogonaal", "S en A maken symmetrische en antisymmetrische toestanden", "S + A voor drie deeltjes") mirror the English labels (note 8). No em dashes; "Bepaal" throughout; no "hen"; no decimals in prose; "slechts een deel" for "only part" (line 116) and label "Slechts één symmetrische toestand". Pronouns: de toestand, de determinant, de operator hij; de som, de formule, de permutatie, de fermionsoort ze/haar; het postulaat, het deeltje het: right.

Terms asked about:
- **"de symmetrisator / de antisymmetrisator"**: main list (rows still marked "?", alternative "-operator"). The short forms are the usual Dutch rendering of Zwiebach's names and match "het symmetrisatiepostulaat". Accepted; the "?" can go.
- **"de Youngtableaus (Young tableaux)"**: the main list has "het Youngtableau"; the Dutch plural of "tableau" is "tableaus" or "tableaux" (both accepted in Dutch spelling). "Youngtableaus" is the regular Dutch form and reads naturally after a Dutch singular; the English bracket shows the "-x" form anyway. Accepted.
- **"op een factor na" for "up to scale"** (flashcard 3, line 149): standard Dutch ("op een constante/factor na", main list "up to a constant"). Accepted.
- **"7/8 keer zoveel energiedichtheid … als"** (leadsTo 1, callout) and "3/4 keer zoveel deeltjes": "x keer zoveel" with a fraction below 1 is normal Dutch and keeps the English figure as is. Accepted.
- **"elk natuurlijk getal" for "any whole number"**: see finding 2. Dutch school mathematics usually counts 0 as a natural number, but not every reader or textbook does, and 0 is exactly the case that matters here (an empty state). "elk niet-negatief geheel getal" adds no digit and is unambiguous. "elk geheel getal vanaf 0" would add a "0" the English sentence lacks (parity risk), so not that.
- **"het spin-statistiektheorema (spin–statistics theorem)"**, **"het higgsboson (Higgs boson)"**, **"de snaartheorie (string theory)"**, **"het uitsluitingsprincipe van Pauli (Pauli exclusion principle)"**, **"de verdelingen van Maxwell en Boltzmann, van Fermi en Dirac en van Bose en Einstein"** (decision 2), **"de condensatie van Bose en Einstein"**, **"de limiet van Chandrasekhar"**: main list / decisions. Accepted.
- Also accepted: "de hermitisch geconjugeerde (Hermitian conjugate)", "injectief (one to one) en surjectief (onto) op zichzelf" (English "one to one and onto itself"), "de gemengde symmetrie (mixed symmetry)", "de permutatiegroep (permutation group)", "de volledig symmetrische observabele (completely symmetric observable)", "heeltallige / halftallige spin", "de samengestelde deeltjes (composite particles)", "de producttoestand (product state)", "de eendeeltjestoestand (single-particle state)", "de ontwikkeling (expansion)" of a determinant, "de nulvector (zero vector)", "de bereiken (ranges)", "de fermionsoort / bosonsoort", "zwartelichaamsstraling (black-body radiation)", "de ontaardingsdruk (degeneracy pressure)", "de materiedeeltjes (matter particles)", "spinvrijheidsgraden (degrees of freedom)".
- Brackets: at the first use from the top (summary first); none in quiz choices; none in asides (the bracketed quark/lepton aside was made an apposition so "leptonen (leptons)" can carry its bracket; "anyonen" moved the page citation into the sentence to avoid stacking; "vectorruimten (vector spaces); zie transcript" recast). Exceptions in findings 6, 7.

| # | Line | Kind | Dutch text | Problem | Suggested Dutch |
|---|---|---|---|---|---|
| 1 | 100 | error | "snijden de twee deelruimten elkaar alleen in de nulvector (zero vector), die elke deelruimte bevat" | Reversed on the natural reading: "die" is taken as the subject, so it says the zero vector contains every subspace. The English says every subspace contains the zero vector. Both nouns are de-words, so the verb does not settle it. | "… alleen in de nulvector (zero vector), die in elke deelruimte ligt, zoals een student antwoordt als Zwiebach het vraagt" |
| 2 | 27, 173, 197, 207 | minor | "Voor bosonen kan $n_k$ elk natuurlijk getal zijn" (flashcard 4); "kan elke $n_k$ elk natuurlijk getal zijn" (173); "0 of 1 en elk natuurlijk getal" (callout); "elk natuurlijk getal voor bosonen" (summary) | "natuurlijk getal" is ambiguous about 0 for part of the readers (some textbooks start ℕ at 1), and 0 is a possible occupation number. | "elk niet-negatief geheel getal" in all four places |
| 3 | 147 | minor | "loopt de dimensie van $V_u$ van 1 tot $N!$" | "tot" can be read as excluding $N!$; the English "from 1 up to $N!$" includes it (all permutations different). | "loopt de dimensie van $V_u$ van 1 tot en met $N!$" |
| 4 | 147 | minor | "één toestand levert door permutatie er vele op" | Word order: "er" belongs before the adverbial. | "één toestand levert er door permutatie vele op" |
| 5 | 149 | minor | "dus voor een producttoestand is er geen zulke opheffing" | "geen zulke" is not idiomatic Dutch. | "dus voor een producttoestand is er geen dergelijke opheffing" |
| 6 | 132 | minor | "noemen de deeltjes op pagina 160 **anyonen** (anyons)" | Main list: "het anyon", marked as the English word used in Dutch; the plural is then "anyons", and a bracket with the same word is not given. | "noemen de deeltjes op pagina 160 **anyons**" |
| 7 | 38 | minor | "een antisymmetrische toestand krijgt het teken van de permutatie" | "het teken (sign)" and "de permutatie (permutation)" have no bracket on this page (both bracketed on the Lecture 23 page; the bare noun "permutatie" is not covered by "permutatieoperator (permutation operator)"). Two brackets in one clause would be heavy, so split them. | "krijgt het teken (sign) van de permutatie, …" and in the next sentence "Een permutatie (permutation) is even of oneven naargelang …" |
| 8 | 54, 68, 86, 90, 98, 114 (and headings 50, 78, 94, 104) | note (owner, English page) | labels "S en A zijn hermitisch" and the others listed above | spotcheck: maths as plain text. The English labels and headings have the same form; not a translation fault. | Owner: decide whether the English labels should write $S$, $A$ as maths; then mirror it. |

Totals: 1 error, 6 minor (plus 1 note for the owner about the English page).

## Proposed term-list additions (Account B section)

| English | Nederlands | Note | Page |
|---|---|---|---|
| symmetrizer / antisymmetrizer | de symmetrisator / de antisymmetrisator | confirms the main-list rows (drop "?") | symmetrization-postulate |
| Young tableaux | de Youngtableaus | main list "het Youngtableau"; Dutch plural -s | symmetrization-postulate |
| up to scale | op een factor na | | symmetrization-postulate |
| any whole number (occupation number, 0 included) | elk niet-negatief geheel getal | never "natuurlijk getal" (0 ambiguous) | symmetrization-postulate |
| from 1 up to N! | van 1 tot en met N! | "tot" alone may exclude the end | symmetrization-postulate |
| mixed symmetry; totally symmetric / antisymmetric | de gemengde symmetrie; totaal symmetrisch / antisymmetrisch | | symmetrization-postulate |
| completely symmetric observable | de volledig symmetrische observabele | | symmetrization-postulate |
| integer / half-integer spin | heeltallige / halftallige spin | | symmetrization-postulate |
| composite particle; product state | het samengestelde deeltje; de producttoestand | | symmetrization-postulate |
| fermion / boson species | de fermionsoort / de bosonsoort (ze/haar) | | symmetrization-postulate |
| 7/8 as much as | 7/8 keer zoveel … als | | symmetrization-postulate |
| anyons | de anyons | main list "het anyon" (English word); no bracket | symmetrization-postulate |
| matter particles; degeneracy pressure | de materiedeeltjes; de ontaardingsdruk | | symmetrization-postulate |
| zero vector "which every subspace contains" | "die in elke deelruimte ligt" | never "die elke deelruimte bevat" (reverses) | symmetrization-postulate |

## Resolution (2026-12-04, by the translator)

1. Applied: "alleen in de nulvector (zero vector), die in elke deelruimte ligt, zoals een student antwoordt".
2. Applied in all four places (flashcard 4, Comment 7, callout, summary): "elk niet-negatief geheel getal".
3. Applied: "van 1 tot en met $N!$".
4. Applied: "één toestand levert er door permutatie vele op".
5. Applied: "geen dergelijke opheffing".
6. Applied: "noemen de deeltjes op pagina 160 **anyons**" (no bracket).
7. Applied: "krijgt het teken (sign) van de permutatie, …" and "Een permutatie (permutation) is even of oneven naargelang …".
8. Note for the owner (English labels and headings); nothing changed.

parity.py: OK. spotcheck.py: the six plain-maths labels of note 8 (same as English) and one false hit on the summary aside "(fermionen)". status: draft.
