Reviewer: Opus. Pair: content/year-1/8.02/electric-potential.mdx / content-nl/year-1/8.02/electric-potential.mdx.

What I checked: frontmatter (title, summary, three quiz questions with choices and explanations, flashcards, leadsTo), every section, the worked example, the cosmology callout and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth. The physics wording is right: field lines "van hoge naar lage potentiaal", a positive charge "verliest potentiële energie als ze langs het veld beweegt", $U_{12}$ "positief voor gelijknamige ladingen", the sign of the energy sum deciding "eeuwig door" or "ineenstorting". Numbers in prose are untouched digits in inline maths or units (no prose decimals to convert). No em dashes, no abbreviations; "de Aarde" with a capital. Brackets at first use in running text, counted from the top: elektrische potentiaal, zwaartekracht, arbeid, lijnintegraal, conservatief, potentiële energie, referentiepunt, gravitatiepotentiaal, omgekeerde-kwadratenwet, elektronvolt, homogeen, veldlijnen, puntlading, partiële afgeleide, gradiënt, niveauoppervlakken, equipotentiaalvlakken, topografische kaart, hoogtelijnen, kinetische energie, gravitatie-energie: all at the first use. Pronouns: "de arbeid ... Ze hangt", "de lading ... haar", "de ring ... zijn veld", "de kaart ... haar hoogtelijnen", "de som ... is ze negatief", "de configuratie ... terwijl ze ontstaat": all right. No stand-alone English in `\text{}` (`W_{\text{ext}}` is a subscript label). spotcheck.py: one hit, "(c) Een elektron versneld door 100 V" (plain V in a title): the English title has the same plain unit, and V is a unit, not maths, so no finding.

The translator's own terms on this page:
- "iets van buitenaf (zoals jij)" for "an external agent such as you": the meaning is right and the subscript "ext" stays readable, but "iets" sits oddly next to "jij". "iemand of iets van buitenaf" fixes that (finding 1).
- "de Coulombkracht": right (decision 1); give it its bracket (finding 2).
- "de niveauoppervlakken" (level surfaces): correct; "de niveauvlakken" is the more usual Dutch form, but either is fine if 18.02 uses the same.
- "de equipotentiaalvlakken" / "de equipotentiaallijnen": as TERMEN.md (equipotential).
- "topografische kaart", "hoogtelijnen", "het potentiaallandschap", "heuvels"/"kuilen": right and natural.
- "gelijknamige ladingen": the correct Dutch term for like charges; it needs its bracket (finding 3).
- "de gravitatie-energie" for $-GMm/r$: right by decision 25.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Zwaartekracht: arbeid en potentiële energie, "De arbeid die het veld *zelf* verricht en de arbeid die iets van buitenaf (zoals jij) moet verrichten" (also "De elektrische potentiaal", "de arbeid die iets van buitenaf (zoals jij)") | minor | "iets" for an agent that can be "jij" reads oddly; "external agent" is a subject term with no English bracket at its first use. | "de arbeid die iemand of iets van buitenaf (external agent), zoals jij, moet verrichten"; at the second place "de arbeid die iemand of iets van buitenaf (zoals jij) moet verrichten" |
| 2 | De elektrische potentiaal: "De Coulombkracht volgt ook een omgekeerde-kwadratenwet" | minor | First use of the subject term "Coulomb force" on the page, without the English bracket (STIJL §2). | "De Coulombkracht (Coulomb force) volgt ook een omgekeerde-kwadratenwet" |
| 3 | De energie van een configuratie: "Ze is positief voor gelijknamige ladingen" | minor | First use of the subject term "like charges", without the English bracket. | "Ze is positief voor gelijknamige ladingen (like charges)" |
| 4 | De energie van een configuratie: "Een derde lading voelt allebei" | minor | "voelen" needs an object; "voelt allebei" is incomplete Dutch. | "Een derde lading voelt de potentiaal van allebei" |
| 5 | Zwaartekracht: arbeid en potentiële energie, "een eigenschap van één punt in plaats van een paar" | minor | "een paar" also reads as "a few"; the English means a pair of bodies. | "een eigenschap van één punt in plaats van een paar voorwerpen" |
| 6 | De elektrische potentiaal: "de energie die een elektron krijgt als het 1 V doorloopt" | minor | "1 V doorlopen" is clipped; the worked example on the same page says "een spanning van 100 V". | "de energie die een elektron krijgt als het een spanning van 1 V doorloopt" |
| 7 | De elektrische potentiaal, second paragraph: "**Een homogeen veld.** Als je een afstand $d$ langs een homogeen (uniform) veld" | minor | The bracket stands at the second "homogeen" of the paragraph; the first is the bold lead-in. | "**Een homogeen (uniform) veld.** Als je een afstand $d$ langs een homogeen veld $E_0$ aflegt" |
| 8 | Opening paragraph: "Het tweede uur introduceert de **elektrische potentiaal**" | minor | An hour that introduces something is a calque of English. | "In het tweede uur komt de **elektrische potentiaal** (electric potential) aan bod, en zoals zo vaak begint het bij de zwaartekracht (gravity)" |

Overall: a faithful, physically correct translation with no errors. The findings are three missing brackets (external agent, Coulombkracht, gelijknamige ladingen, one of them combined with the odd "iets ... zoals jij"), one bracket that sits at the second use of "homogeen" instead of the first, and some wording ("voelt allebei", "een paar", "1 V doorloopt", "het tweede uur introduceert").

## Resolution (2026-12-02, by the translator)

All 8 findings applied:
1. Now reads "de arbeid die iemand of iets van buitenaf (external agent), zoals jij, moet verrichten". The second place now reads "iemand of iets van buitenaf (zoals jij)".
2. Now reads "De Coulombkracht (Coulomb force) volgt ook een omgekeerde-kwadratenwet".
3. Now reads "Ze is positief voor gelijknamige ladingen (like charges), want dan kost het arbeid tegen de afstoting in, en negatief voor tegengestelde". I rewrote the English aside "(work against repulsion)" as a clause, so that two brackets do not stand side by side.
4. Now reads "Een derde lading voelt de potentiaal van allebei".
5. Now reads "in plaats van een paar voorwerpen".
6. Now reads "als het een spanning van 1 V doorloopt".
7. The bracket moved to the lead-in: "**Een homogeen (uniform) veld.** Als je een afstand $d$ langs een homogeen veld $E_0$ aflegt".
8. Now reads "In het tweede uur komt de **elektrische potentiaal** (electric potential) aan bod, en zoals zo vaak begint het bij de zwaartekracht (gravity)".

parity.py: OK. spotcheck.py: one hit, "(c) Een elektron versneld door 100 V". "V" there is a unit, as in the English title, so I left it (as the review says).

Orchestrator check (2026-12-02): every finding checked by grep in the page after the fix pass; parity.py OK.
