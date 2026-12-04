Reviewer: Opus. Pair: content/year-4/8.07/separation-of-variables-spherical.mdx / content-nl/year-4/8.07/separation-of-variables-spherical.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, both leadsTo lines), every heading, all 20 Formula labels (including the five that now carry maths in dollars: "Na vermenigvuldigen met $r^2/(RF)$", "als machtreeks in $\hat n$", "De componenten van $\hat n$", "met $x_i$ in plaats van $\hat n_i$", the two "graad $\ell$" labels; all match the English), the worked example (problem and four steps), the plot labels and caption (maths in dollars as in the English), the cosmology Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 8.07 pages: "de spoorloze symmetrische tensor", "spoorloos", "het spoor", "contraheren", "de Kroneckerdelta", "de scheidingsconstante", "de eenduidigheidsstelling", "de laplaciaan", "de bolfuncties" and "het impulsmoment" (as in 8.04), "de azimutale symmetrie", "de Legendrepolynomen", "de dipool", "de quadrupool". "De potentiaal" is masculine throughout ("bereken hem", "moet hij ver weg nul worden"); "de temperatuur ... haar", "de reeks ... haar coëfficiënten", "de behandeling ... Ze" are right. `\text{}` words: none on this page. Numbers in prose are in Dutch notation ("0,22 nC"); "10 - 2.5 = 7.5" stays inside maths, as settled.

Tool runs: parity.py OK; plain-maths.mts 0 plain-text formulas, 0 TeX errors; spotcheck.py one hit, the caption's "60 V" etc. read as plain maths: a false alarm (V is the unit volt, and the English has the same).

The translator's questions:
1. No bracket for "potentiaal", because its first use is in an aside: the rule is right (no bracket inside an aside), but the bracket should then go at the next use outside it, "de laplaciaan (Laplacian) van de potentiaal (potential)" (finding 1). The second page of this batch and 8.07 Set 3 do bracket it.
2. "het hoekvermogensspectrum" for "angular power spectrum": accepted; it is the usual Dutch compound and matches "het vermogensspectrum (power spectrum)" on earlier pages.
3. "de hoeklaplaciaan" for the angular Laplacian: accepted in the two labels; the prose explains it as "het hoekdeel van de laplaciaan", so the reader knows what it is. Add it to TERMEN.
4. "drie gewone vergelijkingen" without bracket: a finding (3). In Dutch "gewone vergelijkingen" reads as plain equations; the English means ordinary differential equations, and the Dutch Cartesian page translates the same phrase as "drie gewone differentiaalvergelijkingen".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Het radiale deel en het hoekdeel scheiden", "In bolcoördinaten is de laplaciaan (Laplacian) van de potentiaal" | minor | "potentiaal" never gets its English bracket: its first use is in the aside (no bracket allowed there), so it belongs at this next use. | "... is de laplaciaan (Laplacian) van de potentiaal (potential) volgens de aantekeningen (pagina 1)" |
| 2 | Body and worked example, "Een dunne bolschil met straal" | minor | "bolschil" has no bracket at its first use in the body (earlier Dutch pages: "bolschil (spherical shell)"). | "Een dunne bolschil (spherical shell) met straal $a = 10$ cm ..." |
| 3 | Intro, "Voor een doos maakt het scheiden van variabelen ... drie gewone vergelijkingen" | minor | "gewone vergelijkingen" reads as ordinary (plain) equations; meant are ordinary differential equations, as the Dutch Cartesian page says. | "... drie gewone differentiaalvergelijkingen." |
| 4 | Frontmatter summary, "omdat het spoor nul is; omdat hij gelijk is aan" | minor | Two "omdat" clauses in a row read clumsily. | "... waarvan de laplaciaan nul is omdat het spoor nul is; aangezien hij gelijk is aan r^ℓ maal zijn waarde op de bol, ..." |
| 5 | "Het radiale deel en het hoekdeel scheiden", "Elke afgeleide naar een hoek heeft een factor $1/r^2$, die de $r^2$ wegdeelt" | minor | Reversed and stiff: the English says the $r^2$ cancels the factor. | "... heeft een factor $1/r^2$, die tegen de $r^2$ wegvalt, dus ..." |
| 6 | Same section, "en samen zijn ze overal nul" | minor | Can be read as "both are zero"; the English says their sum is zero. | "en hun som is overal nul, dus elk is een constante" |
| 7 | "De aanpak van Guth", "omdat dat volgens hem beter laat begrijpen wat de bolfuncties zijn" | minor | Calque-like ("laat begrijpen"). | "omdat je zo volgens hem beter begrijpt wat de bolfuncties zijn" |
| 8 | "Functies van de richting als machtreeks", "de term met $\ell$ factoren $\hat n$ ... wordt de bolfuncties $Y_{\ell m}$"; also flashcard 2 back, "De term ... wordt de bolfuncties van graad $\ell$" | minor | Singular "de term ... wordt" with a plural complement reads oddly in Dutch. | "... levert de bolfuncties $Y_{\ell m}(\theta, \phi)$ op"; flashcard: "De term met $\ell$ factoren $\hat n$ levert de bolfuncties van graad $\ell$ op." |
| 9 | "De eigenwaarden", "Vergelijk nu met de bolvorm van de laplaciaan" | minor | "bolvorm" means the shape of a sphere; meant is the Laplacian written in spherical coordinates. | "Vergelijk nu met de laplaciaan in bolcoördinaten" |
| 10 | "De radiale oplossingen", "De radiale oplossingen worden geciteerd in collegeaantekeningen 7" | minor | "geciteerd" (quoted, as from a text) is a calque of "quoted" for a result that is stated. | "De radiale oplossingen staan zonder afleiding in collegeaantekeningen 7 (vergelijking (7.2))" or "worden genoemd in" |
| 11 | Flashcard 2 back "met elke coëfficiënttensor" and summary "Elke coëfficiënttensor", against quiz 3 "de coëfficiëntenmatrix" | minor | Two compound forms on one page. | "coëfficiëntentensor", like "coëfficiëntenmatrix" |

The translation is accurate and complete: every argument, sign and number matches the English, the physics wording is correct, and the settled 8.07 terms are used consistently. The findings are two missing brackets, one ambiguous "gewone vergelijkingen" and a few stiff phrasings; none changes the meaning.

English page, plain maths outside dollars (note for the orchestrator, not a finding on the Dutch): none in Formula labels, captions or Step/WorkedExample/Callout titles. The plot curve labels ("on the axis", "on the equator") are words only.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "de laplaciaan (Laplacian) van de potentiaal (potential) volgens de aantekeningen (pagina 1)". |
| 2 | Applied: "Een dunne bolschil (spherical shell) met straal". |
| 3 | Applied: "drie gewone differentiaalvergelijkingen". |
| 4 | Applied: "aangezien hij gelijk is aan" in the summary. |
| 5 | Applied: "die tegen de $r^2$ wegvalt". |
| 6 | Applied: "en hun som is overal nul". |
| 7 | Applied: "omdat je zo volgens hem beter begrijpt wat de bolfuncties zijn". |
| 8 | Applied in the prose ("levert de bolfuncties $Y_{\ell m}(\theta, \phi)$ op") and in flashcard 2 ("levert de bolfuncties van graad $\ell$ op"). |
| 9 | Applied: "Vergelijk nu met de laplaciaan in bolcoördinaten". |
| 10 | Applied: "worden genoemd in collegeaantekeningen 7". |
| 11 | Applied: "coëfficiëntentensor" in flashcard 2 and the summary, matching "coëfficiëntenmatrix" in quiz 3 (the English uses "tensor" and "matrix" there). |

parity.py: OK. spotcheck.py: two expected hits. The "potentiaal (potential)" bracket sits after the aside, by decision. The caption's "60 V" is the unit volt, not maths. status: draft.
