Reviewer: Opus. Pair: content/year-3/8.06/born-approximation.mdx / content-nl/year-3/8.06/born-approximation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), every heading, all 14 Formula labels, the opening with its aside, "Hoe de integraalvergelijking ervoor stond" with the slip bracket, "De integraalvergelijking itereren", "De reeks van Born", "De benadering van Born in eerste orde", "Waar de hoeken zitten", "Een beeld van de reeks van Born" with its three bullets, "Centrale potentialen" with the notes bracket, "De Yukawapotentiaal" with both brackets and the two limit bullets, the worked example (problem and three steps), the Plot with its labels and caption, the cosmology callout and the summary. Meaning, order, physics and numbers match the English. No sentence is left out or added.

Directions, signs and comparisons are kept. Incident/scattered: "de **invallende golfvector** … $\vec k_i = k\hat z$", "de **verstrooide golfvector** … die naar de waarnemer wijst"; "Ze is wat bij de invallende golfvector moet worden opgeteld om de verstrooide te krijgen" ($\vec K = \vec k_s - \vec k_i$: right). Forward/backward: "Voorwaartse verstrooiing … heeft $K = 0$; achterwaartse verstrooiing heeft de grootste overdracht", "De voorwaartse werkzame doorsnede is 84 keer zo groot als de achterwaartse", "sterk naar voren gericht, omdat $1/\mu$ langer is dan … $1/k$" (1.43 fm > 1 fm: right). Repulsive/attractive: "met $\beta > 0$, een afstotende potentiaal. Een aantrekkende potentiaal heeft $\beta < 0$". Larger/smaller: "ongeveer 1,07 MeV, zo'n twintigste van de energie" (1.07/20.7 = 0.052; the "x keer zo groot" rule respected, no "factor twintig kleiner"), "drie keer zo groot" (0.688/0.228 = 3.02), "neemt de werkzame doorsnede af als de energie stijgt", caption "daalt de achterwaartse waarde tot 0,00198 fm², tegen 0,0180 fm² bij $k = 0.5$ fm⁻¹". Quiz choices keep their order and status (right answers: choices 2, 3, 4, 1).

Relative clauses checked for reversal: "de **verstrooide golfvector** … die naar de waarnemer wijst", "een reeks die kan worden afgebroken", "de term weglaten die de onbekende $\psi$ nog bevat", "een **propagator**, die een golf van het ene punt naar het andere brengt", "een secundaire bron …, waarvan $G_+$ de golf naar $\vec r$ brengt" (G₊ carries the wave: right), "een elektron en een foton die verstrooien", "de Coulombpotentiaal, die geen eindige dracht heeft", "het overzichtsartikel van Tulin en Yu uit 2018, dat geen deel uitmaakt van het materiaal van MIT", summary "door de potentiaal, die als een medium werkt". None is reversed or ambiguous. "Yukawa stelde hem voor toen hij nadacht" (hem = de potentiaal, hij = Yukawa): clear.

Asides recast: line 77, the English "(notes p. 148; in the lecture, …)" after "dummy variable" becomes "gebonden variabele (dummy variable); zie aantekeningen, pagina 148 (in het college …)", so the term bracket does not stand before the citation bracket. Line 81, the English bracketed note "(The notes label the amplitude with the wave number k and the word "Born".)" is a plain sentence, so "golfgetal (wave number)" is not inside an aside. Both faithful.

Script compare (python3): the 14 tex, 14 cite and 14 at values and the two Plot expressions are identical and in the same order; the inline formulas are the same multiset as in English (no `\text{}` words on this page). `domain`, `range`, `samples` unchanged; xLabel "θ (graden)", curve label "k = 0,5 fm⁻¹" (plain text, Dutch notation).

parity.py: `born-approximation: OK`. spotcheck.py: no warnings. No em dashes; "Bepaal" (no "Vind"); "slechts" for only (line 123); "linkerlid / rechterlid" (line 89); no "hen"; numbers in prose in Dutch notation ("3,46 fm⁻¹", "0,149", "1,41 fm", "20,7 MeV", "4,14 MeV fm", "1,07 MeV", "0,228 fm²", "5,18 MeV", "0,688 fm²", "2,09 fm²", "0,167 fm²", "0,00198 fm²", "0,0180 fm²"), unchanged inside $…$. Recomputed: $E = 197.327^2/1879.1 = 20.72$ MeV; $\beta = 4.14$ MeV fm; $\beta\mu/e = 1.07$ MeV; $f(0) = -0.2/0.49 = -0.408$ fm; $K = \sqrt2$: $f = -0.0803$ fm, $|f|^2 = 0.00645$ fm²; $K = 2$: $f = -0.0445$ fm, $|f|^2 = 0.00198$ fm²; ratio 84.3; $\sigma = 4\pi \cdot 0.04/(0.49 \cdot 4.49) = 0.228$ fm², $0.688$ fm² at $k = 0.5$, $2.09$ fm² at $k \to 0$; quiz 2: $K = 2$ fm⁻¹.

Terms asked about:
- **"de benadering van Born in eerste orde / in tweede orde"** (first / second Born approximation): consistent with the settled "de benadering van Born" and with "in eerste orde" of the Account B list; natural Dutch, used the same way all through (title, quiz, flashcards, summary). Accepted.
- **"de golfgetaloverdracht (wave-number transfer)"**: a regular compound; Dutch texts often speak of "de impulsoverdracht", but the English contrasts the wave-number transfer with the momentum transfer ($\hbar K$), and the page needs both. Accepted.
- **"de Bornamplitude (Born amplitude)"** and **"het Bornregime (Born regime)"**: decision 1 (one word with the name's capital; the "van" form is for laws, approximations treated as methods and the like). Accepted.
- **"een gebonden variabele (dummy variable)"**: the main-list row "dummy variable" has "de integratievariabele ?" with "de gebonden variabele" as an alternative; here "integratievariabele" stands in the same sentence ("Het accent op de integratievariabele mag weg, want het is een gebonden variabele"), so the alternative avoids a tautology, and line 113 "De integratievariabele is gebonden" matches it. Accepted.
- **"de potentiaalbult"** (potential bump): consistent with "de bult" (Account B list). Accepted.
- **"die geen eindige dracht heeft"** for "with no range" / "which has no range" (quiz 4, line 140): right. Literal "geen dracht" would read as zero range, the opposite of the Coulomb potential's infinite range; "geen eindige dracht" says what is meant and matches "de eindige dracht" of the list. Accepted.
- Also accepted: "de reeks van Born (Born series)", "de uitgaande Greenfunctie (outgoing Green's function)", "de benadering voor hoge energie (high-energy approximation)", "de vrije hamiltoniaan (free Hamiltonian)", "de storing (perturbation)", "de secundaire bron (secondary source)", "de propagator", "het medium", "de Feynmandiagrammen (Feynman diagrams)", "de veldentheorie (field theory)", "de gelijkbenige driehoek (isosceles triangle)", "de gereduceerde Comptongolflengte (reduced Compton wavelength)", "de dracht (range)", "zelfwisselwerkende donkere materie (self-interacting dark matter)", "de krachtdrager (force carrier)", "de koppeling (coupling)", "de ruimtehoek (solid angle)", "Coulombverstrooiing (Coulomb scattering)", "de Fourier-getransformeerde (Fourier transform)" for the result and "de Fouriertransformatie" for the operation (main list), "de uitdrukking tussen haakjes" (lines 43 and 77: eqs. (7.3.23) and (7.3.29) have `\left( … \right)`, so the rule allows it).
- Brackets: at the first use from the top (summary first); none in quiz choices; none inside asides ("verstrooiingshoek" at line 115 stands inside a bracketed aside, so no bracket there is right); none stacked; one per Formula label (line 111). The brackets for "massa", "lading" and the like do not apply here. Exceptions in finding 1.

| # | Line | Kind | Dutch text | Problem | Suggested Dutch |
|---|---|---|---|---|---|
| 1 | 39, 105 | minor | "maar de fase heeft de volgende term nodig"; "waarin bijvoorbeeld een elektron en een foton die verstrooien" | Basic terms without their bracket on this page: "fase (phase)" and "foton (photon)" are bracketed at first use on the other 8.06 pages (3 and 2 times). | "maar de fase (phase) heeft de volgende term nodig"; "een elektron en een foton (photon) die verstrooien" |
| 2 | 142 | minor | "in totaal ongeveer drie en een half college" | Spelling: the number is written as one word, "drieënhalf". | "in totaal ongeveer drieënhalf college" |
| 3 | 71 | minor | "Dat werkt als de vrije hamiltoniaan (free Hamiltonian) groot is vergeleken met de storing (perturbation)" | "dominates" is rendered a little weakly and differently from quiz 3, which has "overheerst" for the same idea. Optional. | "Dat werkt als de vrije hamiltoniaan (free Hamiltonian) overheerst over de storing (perturbation)" or keep as is |

Totals: 0 errors, 3 minor.

## Proposed term-list additions (Account B section)

| English | Nederlands | Note | Page |
|---|---|---|---|
| Born series; first / second Born approximation | de reeks van Born; de benadering van Born in eerste / tweede orde | | born-approximation |
| wave-number transfer; momentum transfer | de golfgetaloverdracht; de impulsoverdracht | | born-approximation |
| Born amplitude; Born regime | de Bornamplitude; het Bornregime | decision 1 | born-approximation |
| dummy variable (beside "integration variable") | de gebonden variabele | main list "de integratievariabele ?"; the alternative where both stand together | born-approximation |
| potential bump; high-energy approximation | de potentiaalbult; de benadering voor hoge energie | | born-approximation |
| incident / scattered wave vector; secondary source; propagator; medium | de invallende / verstrooide golfvector; de secundaire bron; de propagator; het medium | | born-approximation |
| Feynman diagrams; field theory | de Feynmandiagrammen; de veldentheorie | | born-approximation |
| forward / backward scattering; Coulomb scattering | de voorwaartse / achterwaartse verstrooiing; de Coulombverstrooiing | | born-approximation |
| (Coulomb potential) with no range | die geen eindige dracht heeft | never "geen dracht" (reads as zero range) | born-approximation |
| reduced Compton wavelength; pion | de gereduceerde Comptongolflengte; het pion (de pionen) | | born-approximation |
| self-interacting dark matter; force carrier; coupling | de zelfwisselwerkende donkere materie; de krachtdrager; de koppeling | | born-approximation |

## Resolution (2026-12-04, by the translator)

1. Applied: "maar de fase (phase) heeft de volgende term nodig"; "een elektron en een foton (photon) die verstrooien".
2. Applied: "in totaal ongeveer drieënhalf college".
3. Applied (optional): "Dat werkt als de vrije hamiltoniaan (free Hamiltonian) overheerst over de storing (perturbation)".

parity.py: OK. spotcheck.py: no hits. status: draft.
