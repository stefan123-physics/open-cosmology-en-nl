Reviewer: Opus. Pair: content/year-1/18.02/18-02-problem-set-10.mdx / content-nl/year-1/18.02/18-02-problem-set-10.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a): the outward flux for $a < 1$ ("Flux als $a < 1$:"). 1(b): the first box asks for $\vec F \cdot \hat n$ on the circle of radius $\varepsilon$ around the origin with $\hat n$ pointing away from the origin, and the second for the flux "als decimaal getal, in drie decimalen". 3(a): the largest $r$ at height $z$, then the triple integral of the distance "voordat je door het volume deelt". 3(b): the upper limit of $\rho$ for a given $\varphi$, then the average distance. 4(a): the upper limit of $\rho$ for rays close to the $z$-axis, then close to the horizontal, then the switching angle "in radialen, in drie decimalen". 4(b): the size of the attraction as a formula in $G$ and $a$. All match. The 22 listed-mistake hints say the same as in English (I read each one against its English hint). "Zo geef je antwoord" follows the earlier 18.02 sets ("Controleren", `2*a*z - z^2`, `pi`, `phi`, `eps`, `sqrt(2)`). No em dashes; the one prose decimal is in Dutch notation ("straal 0,3"); the `\text{}` words in formulas are translated ("in elk punt behalve de oorsprong", "gemiddelde van", "volume van", "dus op hoogte", "gemiddelde afstand", "vlak grensvlak", "gekromd oppervlak", "voor"). Pronouns are right almost everywhere: de bol and de halve bol "hij/zijn" ("zijn oppervlak", "zijn middelpunt", "verlaat hem"), de halfrechte "ze/haar" ("haar lengte", "houdt … haar eerst tegen"), de integraal "haar", de flux "hem", de les "haar paragraaf", het opgavenblad "zijn nummers"; exceptions in findings 9 and 15.

The translator's choices:
- "de massieve halve bol" (hij/zijn): good; it matches "de bol" (hij) of TERMEN.md, and "halve bol (hemisphere)" is the form of divergence-theorem and stokes-theorem.
- "het vlakke grensvlak" / "het gekromde oppervlak": good. "grensvlak" keeps the flat face apart from "het vlak $z = a$" in the same sentences, and "gekromd oppervlak" is the usual word.
- "de pool": good, bracketed at its first body use.
- "de Zuidpool" / "de Noordpool" with capitals: accepted, because spherical-coordinates writes them so. Strictly, Dutch spelling gives the poles of a mathematical ball small letters (capitals are for the Earth's poles as regions); if the owner wants that, both pages change together.
- "de eenheidsmassa": good.
- "de plak" for the horizontal slice next to "de verticale doorsnede": good; the vertical slice is a cross-section through the axis, and "plak" fits a horizontal disc.
- "(solid ball; MIT zegt "solid sphere")": good; it keeps the English note and gives both English terms.
- "het leerboek van het vak": as decided, used the same way in every 18.02 set.

Spot-check script: line 227 "de vergelijking … van zijn oppervlak": correct, "zijn" belongs to "de bol" (hij), not to "de vergelijking". Lines 297 and 305 (plain $r$ and $z$ in the Step titles): the known English issue, fixed in both languages afterwards.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 4(a), third hint: "de cirkel waar het vlakke grensvlak het gekromde oppervlak raakt" | error | "raken" means being tangent (TERMEN.md 2026-12-02: never "raken" for "meet"). The flat face and the curved surface are not tangent at the rim: the sphere is vertical there and the face is horizontal, so they meet at a right angle. A reader can take the wrong picture from this. | "de cirkel waar het vlakke grensvlak en het gekromde oppervlak samenkomen" |
| 2 | Intro, third paragraph: "gebruiken de drievoudige integralen van het college daarvoor" | minor | "daarvoor" can be read as "for that purpose" as well as "before it". | "gebruiken de drievoudige integralen van het college ervoor" (or "van het vorige college") |
| 3 | Zo geef je antwoord: "Hoeken zijn in radialen." | minor | Missing English bracket; Sets 4, 7 and 8 write "radialen (radians)" (Set 2 has "Hoeken meet je in radialen (radians)", which also avoids the "zijn in" calque). | "Hoeken meet je in radialen (radians)." |
| 4 | Opgave 1, statement: "De grafiek met een schuifregelaar (slider) … neemt hier haar plaats in." | minor | "haar" naturally reads as the graph's own place, not the applet's. | "… neemt hier de plaats van die applet in." |
| 5 | Opgave 1(a), second hint: "over het gebied erbinnen" | minor | "gebied" (region) is a subject term and never gets its English bracket on this page. | "over het gebied (region) erbinnen" |
| 6 | Opgave 1(b), Stap "De stelling van Green op het gebied met een gat": "Laat $R$ het gebied … zijn." and "de buitenste kromme telt tegen de klok in" | minor | "Laat … zijn" calques "Let … be" (flagged in the 18.01 set reviews); "telt tegen de klok in" calques "counts counterclockwise". | "Noem $R$ het gebied binnen $C$ en buiten $C_\varepsilon$." and "de buitenste kromme doorloop je tegen de klok in (counterclockwise) en de binnenste met de klok mee (clockwise)" |
| 7 | Opgave 1(b), Stap "Controleer het resultaat", last paragraph: "de dip wordt diep en smal … is de dip een piek geworden" | minor | "dip" is colloquial; a teacher would say "het dal" next to "de piek". | "het dal wordt diep en smal … is het dal een piek geworden" |
| 8 | Opgave 3(a), second mistake hint of the second box: "De integraal over θ moet nog." | minor | Clipped and colloquial for "is still to be done". | "De integraal over θ moet nog gebeuren." |
| 9 | Opgave 3(a), Stap "Controleer het resultaat": "Elk punt van de bol ligt tussen $0$ en $2a$ van de pool" | minor | Calque; "ligt tussen 0 en 2a van" needs "op een afstand". | "Elk punt van de bol ligt op een afstand tussen $0$ en $2a$ van de pool" |
| 10 | Opgave 3(b), statement: "met de bol geplaatst als eerder" | minor | Calque of "placed as before"; "als eerder" should be "zoals eerder". | "met de bol op dezelfde plaats als in onderdeel (a)" |
| 11 | Opgave 3(b), third hint: "Substitueer na de integraal over $\rho$ $u = \cos\varphi$." | minor | Two formulas side by side ("$\rho$ $u = …$") read as one. | "Na de integraal over $\rho$ substitueer je $u = \cos\varphi$." |
| 12 | Opgave 3(b), first mistake hint of the first box: "een hele middellijn"; and the last section: "tot een middellijn (diameter)" | minor | The bracket stands at the last use, not the first; "boloppervlak" in the hint before it ("ρ = a is een boloppervlak") never gets "(sphere)", while spherical-coordinates brackets it. | First box hints: "ρ = a is een boloppervlak (sphere) …" and "… langs een hele middellijn (diameter) …"; drop the bracket in the last section. |
| 13 | Opgave 4, statement: "Het gereedschap is de formule uit de Notes" and "als het lichaam symmetrisch is rond de $z$-as" | minor | "Het gereedschap" calques "The tool"; "symmetrisch rond" is vague (spherical-coordinates writes "de $z$-as een symmetrieas"). | "Het hulpmiddel is de formule uit de Notes … als de $z$-as een symmetrieas van het lichaam is." |
| 14 | Opgave 4(a), third answer label: "Hoek $\varphi$ waarbij de halfrechten overgaan:" | minor | "overgaan" without "in elkaar" or "in de andere soort" hangs. | "Hoek $\varphi$ waarbij de ene soort halfrechten overgaat in de andere:" |
| 15 | Opgave 4(a), Stap "Controleer het resultaat": "de bovengrens de kleinste van de twee uitdrukkingen" | minor | Two are compared: comparative (as in the 18.01 Set 1 review). | "… de kleinere van de twee uitdrukkingen." |
| 16 | Opgave 4(b), statement: "Geef haar grootte als formule in $G$ en $a$. In welke richting wijst ze?" | minor | After "Bereken de integraal voor de aantrekking", "haar" and "ze" can point to the integral, which has no direction. | "Geef de grootte van de aantrekking als formule in $G$ en $a$. In welke richting wijst ze?" |
| 17 | Opgave 4(b), second mistake hint: "de helft met de massa in zijn pool ligt er dichter bij" | minor | "zijn" after "de helft" reads as the whole ball's pole; "de helft" takes "haar", or avoid the pronoun. | "de helft waarvan de massa in de pool ligt, is dichter bij die massa." |
| 18 | Opgave 4(b), Uitwerking, "Het idee": "er blijven twee korte integralen over $\varphi$ over" | minor | "over … over" in one clause is clumsy. | "er blijven twee korte integralen naar $\varphi$ over" |
| 19 | Opgave 4(b), Stap "Controleer het resultaat": "trekt een bol … aan een eenheidsmassa op zijn oppervlak met $\tfrac43\pi G a$" | minor | "trekt aan … met" plus a value is unidiomatic; the English means pulls with a force of that size. | "trekt een bol … een eenheidsmassa op zijn oppervlak aan met een kracht $\tfrac43\pi G a = 4.189\,G a$" |

Note on the English page (not a finding on the Dutch): besides the known plain-text maths in two Step titles and three Plot captions, I found none in titles, labels or captions.

Overall: a careful, faithful translation. Every statement asks exactly what its answer box checks, and the mistake hints keep their meaning. The one error is the hint that says the flat face and the curved surface "raken" each other, which turns "meet" into "are tangent". The minor findings are a few missing or misplaced English brackets (gebied, radialen, boloppervlak, middellijn), some calques ("Laat … zijn", "geplaatst als eerder", "het gereedschap") and three unclear pronouns (findings 4, 16, 17). The translator's term choices are all sound.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (error): "de cirkel waar het vlakke grensvlak en het gekromde oppervlak samenkomen". |
| 2 | Applied: "van het vorige college". |
| 3 | Applied: "Hoeken meet je in radialen (radians)." |
| 4 | Applied: "neemt hier de plaats van die applet in." |
| 5 | Applied: "over het gebied (region) erbinnen". |
| 6 | Applied: "Noem $R$ het gebied …" and "de buitenste kromme doorloop je tegen de klok in". |
| 7 | Applied: "het dal" (twice). |
| 8 | Applied: "moet nog gebeuren." |
| 9 | Applied: "ligt op een afstand tussen $0$ en $2a$ van de pool". |
| 10 | Applied: "met de bol op dezelfde plaats als in onderdeel (a)". |
| 11 | Applied: "Na de integraal over $\rho$ substitueer je $u = \cos\varphi$." |
| 12 | Applied: "boloppervlak (sphere)" and "middellijn (diameter)" in the first-box hints of 3(b); bracket dropped in the last section. |
| 13 | Applied: "Het hulpmiddel …" and "als de $z$-as een symmetrieas van het lichaam is". |
| 14 | Applied: "Hoek $\varphi$ waarbij de ene soort halfrechten overgaat in de andere:". |
| 15 | Applied: "de kleinere van de twee". |
| 16 | Applied: "Geef de grootte van de aantrekking als formule in $G$ en $a$." |
| 17 | Applied: "de helft waarvan de massa in de pool ligt, is dichter bij die massa". |
| 18 | Applied: "twee korte integralen naar $\varphi$ over". |
| 19 | Applied: "… een eenheidsmassa op zijn oppervlak aan met een kracht $\tfrac43\pi G a = 4.189\,G a$". |

Zuidpool/Noordpool kept with capitals, as on spherical-coordinates (orchestrator).

English page changed (orchestrator's instruction): content/year-1/18.02/18-02-problem-set-10.mdx now writes the Step titles "Inner integral, over $r$" and "Middle integral, over $z$", and in the Plot captions "centre $(1, 0)$" (two captions), "radius $0.3$" and "close to $1$"; the Dutch twin has the same maths. calcs/18.02/18-02-problem-set-10.yaml: the `shown` string "radius 0.3" became "radius $0.3$". translatedFrom updated to "249c6d28f8a1". check-content: 0 error(s), 0 warning(s); calc tests (-k problem-set-10): 860 passed.

parity.py: OK. spotcheck.py: 1 hit, line 227 "zijn oppervlak" (false: "zijn" is de bol). status: draft.

Orchestrator, 2026-12-03: fix pass and English plain-maths changes checked (git diff, parity.py); `status: reviewed`.
