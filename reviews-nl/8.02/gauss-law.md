Reviewer: Opus. Pair: content/year-1/8.02/gauss-law.mdx / content-nl/year-1/8.02/gauss-law.mdx.

What I checked: frontmatter (title, summary, three quiz questions with choices and explanations, flashcards, leadsTo), every section, the four steps, the table, the plot labels and caption, the worked example, the callout and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth. Physics wording is right: "de oppervlakte" for an area and "het oppervlak" for a surface throughout ("een plat oppervlak met oppervlakte $A$", "de oppervlakte van de bol is $4\pi r^2$"); $d\vec A$ "naar buiten" with flux "positief waar het veld naar buiten gaat"; "het veld verspringt met $\sigma/\varepsilon_0$ als je de schil doorkruist"; the plane field "aan beide kanten van het vlak af gericht (voor $\sigma > 0$)". Numbers in prose are untouched; no em dashes; no abbreviations. Brackets at first use in running text, counted from the top: wet van Gauss, vergelijkingen van Maxwell, divergentiestelling, veldlijnen, gesloten oppervlak, eenheidsnormaalvector, homogeen, puntlading, nettolading, ruimtehoek, steradialen, wet van Coulomb, omgekeerde-kwadratenwet, Gaussoppervlak, bolsymmetrie, bolschil, cilindersymmetrie, vlakke symmetrie, pillendoosje, eindvlakken, plaat (slab), schilstelling van Newton: all at the first use; only "Gaussbol" lacks one (finding 2). Pronouns: "de bol ... hij ... zijn lading", "de Gaussbol ... sluit hij", "de wet ... ze berust", "die massa ... alsof ze", "het resultaat ... zijn oudere vorm", "een uitdijende bol ... zijn rand": all right. No stand-alone English in `\text{}` (`q_{\text{in}}` is a subscript label). spotcheck.py: no hits. The plain-text maths in the plot caption is left out, as instructed.

The translator's own terms on this page:
- "de eenheidsnormaalvector", "steradialen" (correct plural of "steradiaal"), "de bolschil", "de massieve bol", "coaxiaal" / "concentrisch", "bolsymmetrie" / "cilindersymmetrie" / "vlakke symmetrie", "de eindvlakken", "de plaat (slab)", "de groepsopgaven": all right and natural.
- "de Gaussbol": fine, formed like "het Gaussoppervlak" (decision 1); needs its bracket.
- "het pillendoosje" (pillbox): an acceptable literal rendering, and the quotation marks in the table help; Dutch texts also say "het doosje" or "het cilindertje", so no change needed.
- "de homogeen geladen bol": this conflicts with the term extract of 2026-12-02 ("uniformly charged: gelijkmatig geladen; 'homogeen' only for a field"), and the page itself is mixed (quiz 2 has "gelijkmatig geladen, dunne bolschil", the worked example "gelijkmatig verdeeld"). See finding 1.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter) "een homogeen geladen bol heeft binnenin"; flashcard "Veld van een homogeen geladen bol"; Bolsymmetrie "**Een homogeen geladen bol.**"; Formula label "Veld van een homogeen geladen bol"; Plot label "homogene bol"; caption "Veld van een homogeen geladen bol"; Potentiaal uit het veld "Voor de homogeen geladen bol"; Formula label "Potentiaal binnen een homogeen geladen bol" | minor | Term: the binding extract says "gelijkmatig geladen" for uniformly charged, "homogeen" only for a field; quiz 2 on the same page already uses "gelijkmatig geladen". (The callout's "een homogene bol van materie", a ball of uniform density, is normal Dutch and may stay, or become "een bol met gelijkmatig verdeelde materie" for full consistency.) | "een gelijkmatig geladen bol" in every listed place; plot label "gelijkmatig geladen bol" |
| 2 | Bolsymmetrie: "dus neem een concentrische Gaussbol met straal $r$" | minor | First use of the subject term "Gaussian sphere" in the body, without the English bracket. | "dus neem een concentrische Gaussbol (Gaussian sphere) met straal $r$" |
| 3 | De wet van Gauss gebruiken, step 4: "en los $E$ op" | minor | "solve for $E$" is "oplossen naar $E$" in Dutch; "los $E$ op" is a calque. | "stel die gelijk aan $q_{\text{in}}/\varepsilon_0$ en los de vergelijking op naar $E$." |
| 4 | Cilindersymmetrie en vlakke symmetrie: "en de zijkant geeft $E \cdot 2\pi r\ell$" | minor | The curved side of a cylinder is "de mantel" in Dutch mathematics and physics; "de zijkant" is everyday language. | "en de mantel geeft $E \cdot 2\pi r\ell = \lambda\ell/\varepsilon_0$" |
| 5 | Callout: "de aantrekking op straal $r$ hangt alleen af van" | minor | "op straal $r$" is a calque of "at radius $r$". | "de aantrekking op afstand $r$ van het middelpunt hangt alleen af van de massa binnen $r$" |
| 6 | Waarom elk oppervlak?: "dus elke ruimtehoek draagt dezelfde flux" | minor | "draagt" (carries) is a calque; flux goes through a solid angle. | "dus door elke ruimtehoek gaat dezelfde flux" |
| 7 | Opening: "Sessie 5 is één lange blik op de **wet van Gauss**" | minor | "one long look at" rendered word for word. | "Sessie 5 gaat helemaal over de **wet van Gauss** (Gauss's law)" |

Overall: a faithful and physically correct translation with no errors; the surface/area distinction and the signs of the flux are handled well. The main point is the term "homogeen geladen bol", which the binding extract replaces by "gelijkmatig geladen" and which the page already mixes with that form; the rest is one missing bracket (Gaussbol) and a few calques ("los $E$ op", "op straal $r$", "draagt dezelfde flux", "één lange blik").

## Resolution (2026-12-02, by the translator)

All 7 findings applied:
1. "homogeen geladen bol" is now "gelijkmatig geladen bol" in all 7 places (summary, flashcard, lead-in, both Formula labels, caption, "Potentiaal uit het veld"). The Plot label is now "gelijkmatig geladen bol". The callout's "een homogene bol van materie" (uniform density of matter) stays, as the review allows.
2. Now reads "concentrische Gaussbol (Gaussian sphere)".
3. Step 4 now reads "stel die gelijk aan $q_{\text{in}}/\varepsilon_0$ en los de vergelijking op naar $E$."
4. "de zijkant" is now "de mantel".
5. Now reads "de aantrekking op afstand $r$ van het middelpunt hangt alleen af van de massa binnen $r$".
6. Now reads "dus door elke ruimtehoek gaat dezelfde flux".
7. Now reads "Sessie 5 gaat helemaal over de **wet van Gauss** (Gauss's law)".

I kept the orchestrator's changes: translatedFrom "fc5b9b30505f", and the caption with its maths in $…$. parity.py: OK. spotcheck.py: no hits.

Orchestrator check (2026-12-02): every finding checked by grep in the page after the fix pass; parity.py OK.
