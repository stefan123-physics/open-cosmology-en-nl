Reviewer: Opus. Pair: content/year-2/8.03/electromagnetic-waves.mdx / content-nl/year-2/8.03/electromagnetic-waves.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, both leadsTo lines), every heading, the fourteen Formula labels, Maxwell's equations and the four laws, the maths of divergence and curl, the curl-of-a-curl derivation, the history paragraph with its bracket on Lee's values and Huygens, the video, the plane wave and its B, the general plane wave, the perfect conductor and the standing wave, the energy densities and the Poynting vector, the microwave oven, the cosmology Callout, the worked example and the summary. Meaning, order and maths match the English (parity.py OK); quiz choices keep their order and stay right or wrong in the same way. Terms agree with the reviewed 8.02 pages and TERMEN: "de inductiewet van Faraday", "de wet van Ampère", "de wet van Gauss", "de verschuivingsstroom (displacement current)", "de Poyntingvector", "de ideale geleider" (TERMEN `perfect-conductor`), "het elektrisch/magnetisch veld", "de laplaciaan" (as in 18.02), "de divergentiestelling", "dispersieloos", "de vlakke golf", "de kosmische achtergrondstraling", "de magnetron". The English label `$\vec B$ from $\vec E$ for a travelling wave` has valid TeX (`plain-maths.mts` on the English page: 0 plain-text formulas, 0 TeX errors), and the Dutch label copies it.

Points the orchestrator asked about:
- "de toevoeging van Maxwell (Maxwell's addition)": faithful and clear; used consistently (also "Zonder de toevoeging van Maxwell"). Accepted.
- "Rotatie van een rotatie": correct for "Curl of a curl" (de rotatie, as in 18.02). Accepted.
- "de energiestroomdichtheid (energy flux)": correct, since the page defines it as energy per unit time per unit area (W/m²); 8.02 says the same thing as "de energiestroom per oppervlakte-eenheid". Accepted; should go into the term list for energy flux in this sense.
- "een kwart trillingstijd uit fase": consistent with 8.02 standing-waves and 8.03 Problem Set 2, and with the 8.03 rule (trillingstijd for a physical period). Accepted.
- "biljoen" for trillion: right (10¹², STIJL §4).
- "net als de dirigent (conductor) bij een concert": good solution; the bracket shows the pun, and "ideale geleider (perfect conductor)" stands two sentences earlier, so the reader can see it. Accepted.
- The Poynting aside moved to the end of the citation bracket: acceptable. It avoids a second bracket right after the term bracket "(Poynting vector)", and nothing is lost; only its wording needs a touch (finding 6).

spotcheck.py hit: "bracket 'golflengte (wavelength)' is not at the first use": correct, see finding 1.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Een ideale geleider, "(Niet in het college: gemiddeld over een halve golflengte zijn ... elk gemiddeld ½" | minor | First use of "golflengte" (the bracket stands later, in Step (c)); also "gemiddeld ... gemiddeld" twice. | "(Niet in het college: over een halve golflengte (wavelength) is het gemiddelde van $\sin^2kz$ en van $\cos^2kz$ elk ½, dus ...)"; in Step (c) "De golflengte is" without bracket. |
| 2 | De wiskunde, "als een determinant (determinant)"; "**In vacuüm** (vacuum)" | minor | Brackets where Dutch and English are the same word (decision: no bracket then). | "als een determinant met ..."; "**In vacuüm** is er geen lading ..." |
| 3 | Een ideale geleider, "Eén invallende golf geeft daar" | minor | First use of "invallende golf" without the English term (the Lesson 10 review asked for it too). | "Eén invallende golf (incident wave) geeft daar" |
| 4 | Flashcard 3 back "de energie gaat tussen hen heen en weer"; Samenvatting bullet 3 "gaat de energie tussen hen heen en weer" | minor | "hen" is for people; E and B are things. | "de energie gaat ertussen heen en weer"; "gaat de energie ertussen heen en weer" |
| 5 | Quiz 4 question "voor de staande golf voor een ideale geleider"; flashcard 3 front "Staande golf voor een ideale geleider" | minor | "voor" reads as "for"; "in front of" needs the accent, and "voor ... voor" is awkward. | "niet voor de staande golf vóór een ideale geleider?"; "Staande golf vóór een ideale geleider" |
| 6 | Een ideale geleider, "Lee zegt hem eerst zonder de $1/c$ in $B$" | minor | "zegt hem" is a calque of "says it". | "Lee spreekt hem eerst uit zonder de $1/c$ in $B$; de aantekeningen geven hem volledig" |
| 7 | De golfvergelijking voor licht, video paragraph, "doordat het materiaal een deel van zijn licht naar de camera verstrooit" | minor | "zijn" can point at "het materiaal" or "de puls"; the English means the pulse's light. | "doordat het materiaal een deel van het licht van de puls naar de camera verstrooit" |
| 8 | Frontmatter summary, "Zonder de verschuivingsstroomterm van Maxwell zou er geen zulke golf zijn." | minor | "geen zulke golf" is unidiomatic. | "Zonder de verschuivingsstroomterm van Maxwell zou zo'n golf niet bestaan." |

Overall: a faithful and well-written translation; the derivation of the wave equation, the plane wave and its B, the reflected wave at the conductor, the quarter-period phase shift, the energy densities and the Poynting vector are all correctly rendered, and the EM terms match the reviewed 8.02 pages. The findings are language only: two misplaced or superfluous brackets, one missing bracket, two pronouns, one ambiguous preposition and two calques. English page: no maths as plain text in titles, labels or captions.

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Partly applied (orchestrator decision: never a term bracket inside a bracketed aside): the bracket "golflengte (wavelength)" stays at its first use outside the aside, in Step (c). The repeated "gemiddeld" is removed: "over een halve golflengte is het gemiddelde van $\sin^2kz$ en van $\cos^2kz$ elk ½". |
| 2 | Applied: "als een determinant met ..." and "**In vacuüm** is er ..." without brackets. |
| 3 | Applied: "Eén invallende golf (incident wave) geeft daar". |
| 4 | Applied: "de energie gaat ertussen heen en weer" (flashcard 3) and "gaat de energie ertussen heen en weer" (Samenvatting). |
| 5 | Applied: "vóór een ideale geleider" in quiz 4 and the flashcard 3 front. |
| 6 | Applied: "Lee spreekt hem eerst uit zonder de $1/c$ in $B$; de aantekeningen geven hem volledig". |
| 7 | Applied: "een deel van het licht van de puls naar de camera verstrooit". |
| 8 | Applied: "Zonder de verschuivingsstroomterm van Maxwell zou zo'n golf niet bestaan." |

The English label fix (`$\vec B$ from $\vec E$ for a travelling wave`) and translatedFrom "f0bedfabd270" are kept. parity.py: OK. spotcheck.py: one hit, "golflengte (wavelength)" not at the first use, left as the orchestrator decided (finding 1). status: draft.
