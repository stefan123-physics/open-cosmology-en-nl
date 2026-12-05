Reviewer: Opus. Pair: content/year-5/8.962/8-962-problem-set-3.mdx / content-nl/year-5/8.962/8-962-problem-set-3.mdx.

I checked the set part by part against the English: frontmatter (title, summary), the four introductory paragraphs, "Zo geef je antwoord" and the conventions, every exercise statement, hint, Answer box (label, choices, unit, mistake notes), every solution step, Formula label and the Plot caption and point label. First I checked that every Dutch statement still asks exactly what its box checks: 1(a) $x(t)$; 1(b) the arrival time $t$ in `d`, `g` and the behaviour as $d$ grows towards $1/g$ (the label "Als $d$ naar $1/g$ toe groeit, dan" with each choice opening on its verb reads as one sentence and keeps every choice right or wrong as in English); 1(c) the line $t(x)$, the value of $\bar x$, and $c^2/g$ in light years (unit "lichtjaar"); 2(a) $T^{x'y'}$ and $T^{x'x'}$; 2(b) the angle in degrees ("graden"); 3(a) the reason; 3(c) $a$ and $b$; 3(d) $E^y$ and $B^z$ in this frame; 4(c) the two polar symbols; 5(a) to 5(c) the symbols, the divergence, $V_\phi$ with the index down and the two curl components; 6(a) to 6(c) the $\theta$ component, the choice, $A^\theta$, $A^\phi$ and $A^\theta(2\pi)$; 7(c) the meaning; 7(f) $\Box\,r^n$. All match.

Numbers in prose are in Dutch notation ("365,25 dagen", "123,13°"); inline and display maths are untouched except the translated stand-alone words (`\text{lichtjaar}` in the 1(c) formula, `\text{als }` in the 7(e) label), as STIJL §3 asks. Pronouns were checked: de grens / de matrix / de draairichting / de identiteit / de afgeleide / de wet / de vorm / de kromme / de breedtecirkel: ze/haar; de tensor / de horizon / de flits / de component $T^{x'y'}$ / de vector: hij/zijn; het lijnelement / het oppervlak / het Christoffelsymbool / het verschil $D$: het/zijn. The ", die …" clauses were read one by one ("de wereldlijn, die langzamer beweegt dan het licht" follows the English; "de lijn die de hyperbool nadert; die snijdt" points to the line, right); no misattached clause and no reversed comparison or cause and effect was found in the translation itself.

parity.py: "8-962-problem-set-3: OK". spotcheck.py: four hits. "even permutatie (even permutation)" and "geodetische vergelijking (geodesic equation)": the earlier uses are in a mistake note and in link text, where no bracket may stand, so the brackets are right. "is (twee verwisselingen)" is a false hit. The label "voor $g = 9.81$ m/s²" keeps the unit outside the maths, as AGENTS.md asks and as the English has it; not a finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 6(b), box p6b-ap, mistake note of `-sin(ph*cos(th))`: "De coördinaatcomponent is kleiner, met de lengte sin θ₀ van de basisvector als factor." | error | Wrong in both languages (the English says "smaller by the length sin θ₀"). $A^{\hat\phi} = \sin\theta_0\,A^\phi$, so the coordinate component $A^\phi = A^{\hat\phi}/\sin\theta_0$ is **larger** in size; the third note of the same box ("Deel door sin θ₀, vermenigvuldig niet") and the solution say the same. The Dutch "met … als factor" also reads as a multiplication. Fix the English first (for example "The coordinate component is larger: divide by the length sin θ₀ of the basis vector."), then the Dutch. | "Dat is de component op de eenheidsvector langs φ. De coördinaatcomponent is groter: deel door de lengte sin θ₀ van de basisvector." |
| 2 | Opgave 3(d), "Controleer de uitkomst": "het veld dwars op de beweging groeit met $\gamma$" | minor | "groeit met γ" reads as an increase by the amount γ; the field is multiplied by γ ($E^y = \gamma E_0$). | "het veld dwars op de beweging wordt een factor $\gamma$ groter" |
| 3 | Brackets at first use: "Gebeurtenissen met dezelfde $\bar t$" (Opgave 1, introduction); "een snelheid is een fractie" (conventions); "gaat de noemer naar nul" (1(b), first body use after a mistake note); "de inertiaalwaarnemer" (1(c), "Controleer de uitkomst"); "maal de eenheidsmatrix" (2(b), "Controleer de uitkomst"); "De partiële afgeleide van een vector" (4(b), "Het idee"); "Een vectorveld heeft" (5(b)); "De evenaar is dus" (6(a), first body use after a choice) | minor | Subject terms without their English bracket; the earlier Dutch 8.962 pages bracket each of them (gebeurtenis (event), vectorveld (vector field), partiële afgeleide (partial derivative), eenheidsmatrix (unit matrix), noemer (denominator), inertiaalwaarnemer (inertial observer), evenaar (equator)). | "Gebeurtenissen (events) met dezelfde $\bar t$"; "een snelheid (speed) is een fractie"; "gaat de noemer (denominator) naar nul"; "voor elke inertiaalwaarnemer (inertial observer)"; "maal de eenheidsmatrix (unit matrix)"; "De partiële afgeleide (partial derivative) van een vector"; "Een vectorveld (vector field) heeft"; "De evenaar (equator) is dus". |
| 4 | Opgave 6, Formula label "Opgave 6: Christoffelsymbolen van de eenheidsbol" | minor | The object is the surface (the sentence before says "Het oppervlak van een bol met straal 1"). TERMEN (2026-12-03 row "sphere (surface) / ball (solid)") keeps "de eenheidsbol" for the solid and writes a unit sphere as a surface "het boloppervlak met straal één" (word, not digit); the 8.962 row "de bol for both" does not cover "eenheidsbol" either. | "Opgave 6: Christoffelsymbolen van het boloppervlak met straal één" |
| 5 | Opgave 2, "Controleer de uitkomst": "Een rotatie laat het spoor …"; label "Opgave 2(a): de rotatiematrix"; Opgave 4(a), "Controleer de uitkomst": "zoals een Lorentztransformatie of een rotatie" | minor | On this page "de rotatie" is the curl (summary bracket "rotatie (curl)", all of Opgave 5). TERMEN (2026-12-03, "curl / rotation") says that on pages where curl occurs the motion is "de draaiing"; the translator already did so in 5(c) ("een starre draaiing"). | "Een draaiing laat het spoor …"; "Opgave 2(a): de draaiingsmatrix"; "zoals een Lorentztransformatie of een draaiing". |
| 6 | Opgave 1(b), choice 1 of p1b-limit "tweemaal de looptijd van licht"; "Controleer de uitkomst": "iets meer dan de looptijd $d$ van het licht" | minor | "travel time" is "de reistijd" in TERMEN (Account A, 8.033 Problem Set 2); on this site "looptijd" occurs almost only inside "omlooptijd" (period), so "reistijd" is clearer. | "tweemaal de reistijd van het licht over de afstand 1/g"; "iets meer dan de reistijd $d$ van het licht" |
| 7 | Opgave 1(c), statement: "geef voor een astronaut die $g = 9.81\ \text{m/s}^2$ voelt, de versnelling van een vallend voorwerp op aarde, de afstand $1/g$ in lichtjaren" | minor | The apposition sits between "geef" and its object, so "geef … de versnelling van een vallend voorwerp" can be read as what to give. | "Onze toevoeging: een astronaut voelt $g = 9.81\ \text{m/s}^2$, de versnelling van een vallend voorwerp op aarde. Geef voor deze astronaut de afstand $1/g$ in lichtjaren." |
| 8 | Opgave 1(a), statement "Haal daarvoor eerst $\bar t$ uit de wereldlijn"; Step title "Haal de eigentijd weg" | minor | "remove" a parameter from equations is "elimineren"; "uit … halen" / "weghalen" is colloquial and vague. | "Elimineer daarvoor eerst $\bar t$ uit de wereldlijn"; Step "Elimineer de eigentijd" |
| 9 | Opgave 1(b), mistake note of `d/(1 - g*d)`: "daar is de astronaut nauwelijks bewogen" | minor | "bewegen" takes "hebben". | "daar heeft de astronaut nauwelijks bewogen" |
| 10 | Opgave 2(a), Step "De matrix": "Uit $x' = …$ en $y' = …$ heeft de matrix van de les, …, de elementen" | minor | "Uit … heeft …" does not connect; Dutch needs a verb of following. | "Uit $x' = …$ en $y' = …$ volgen de elementen van de matrix van de les, $L^{\alpha'}{}_{\alpha} = …$ (transcript van college 5, pagina 23):" |
| 11 | Opgave 3(c), "Controleer de uitkomst": "De numerieke test van onderdeel (b) paste ook $a$ en $b$ aan" | minor | "aanpassen" means "adjust"; "fitted" here means determined by a fit. | "De numerieke test van onderdeel (b) bepaalde ook $a$ en $b$ met een fit, voor een willekeurig veld en een willekeurige waarnemer, en gaf 1 en 1." |
| 12 | Opgave 5(a), mistake notes of `r*sin(th)^2` and `sin(th)*cos(th)`: "de term … van de haakjes" | minor | Calque of "of the bracket"; a term stands "tussen de haakjes". | "alleen de term −∂_r g_φφ tussen de haakjes blijft over"; "alleen de term −∂_θ g_φφ tussen de haakjes blijft over" |
| 13 | Opgave 6(a), mistake note of `cos(th)/sin(th)`: "Het vermenigvuldigt U^θ U^φ, en dat is hier nul, en het hoort bij de φ-component." | minor | Two "en" clauses in a row; "dat" can be read as the multiplication. | "Het vermenigvuldigt U^θ U^φ, dat hier nul is, en het hoort bij de φ-component." |
| 14 | Opgave 6(c), "Controleer de uitkomst": "de basisvectoren die één keer rond draaien" | minor | Separable compound verb is one word. | "de basisvectoren die één keer ronddraaien" |
| 15 | Opgave 7(b), hint: "De metriek en de inverse metriek vermenigvuldigen tot iets wat overal hetzelfde is." | minor | "vermenigvuldigen tot" is a calque of "multiply to". | "Het product van de metriek en de inverse metriek is overal hetzelfde." |
| 16 | Opgave 7(c), statement: "Zeg daarna in woorden wat deze identiteit zegt." | minor | "zeg … zegt"; "states" is "uitdrukt". | "Zeg daarna in woorden wat deze identiteit uitdrukt." |
| 17 | Opgave 7(e), Step "De twee Christoffeltermen": "met het feesttrucje vormt hij samen met de eerste term precies zoals in onderdeel (d):" | minor | "vormt samen met" needs an object (forms what?); the English "combines with". | "met het feesttrucje neem je hem samen met de eerste term, precies zoals in onderdeel (d):" |
| 18 | Opgave 7(e), "Controleer de uitkomst": "Hughes maakt hetzelfde punt in college 9" | minor | Calque of "makes the same point". | "Hughes wijst in college 9 op hetzelfde (transcript, pagina's 12–13): …" |

Overall: a faithful and careful translation of a long, technical set. Every statement still asks what its box checks, the choices keep their logic, and the physics is right throughout, with one exception that the Dutch takes over from the English: the mistake note in 6(b) says the coordinate component is smaller, while it is larger (fix the English and the Dutch). The other findings are a missing "een factor" in 3(d), missing basic-term brackets, "rotatie" for a rotation on a page where it is the curl, "eenheidsbol" for a surface, and some calques.

Note for the orchestrator (English page): finding 1 is an error in the English page too (content/year-5/8.962/8-962-problem-set-3.mdx, box p6b-ap, first mistake note). No maths written as plain text was found in the English titles, labels or captions.

## Term choices and the translator's uncertain points

| English | Dutch | Judgement |
|---|---|---|
| 1(c) aside on names, outer brackets dropped | three sentences without brackets, ending "De opmerking over namen is van ons." | Good. Brackets around it would put the term brackets inside a bracketed aside; the last sentence keeps it marked as our remark. |
| particle horizon; Rindler horizon; event horizon | de deeltjeshorizon; de Rindlerhorizon (decision 1); de waarnemingshorizon (decision 11) | good |
| unit sphere (Problem 6 label) | de eenheidsbol | change: finding 4 |
| isotropic stress (inside Hughes's aside) | een isotrope spanning, no bracket | Good: no bracket may stand inside an aside, and the term does not come back on the page. |
| 1(b) choice box | label "Als $d$ naar $1/g$ toe groeit, dan", each choice opening on its verb | Good: natural Dutch word order after "dan", and each choice is still true or false as in English. |
| wedge product | het wigproduct | Good: avoids "uitproduct" / "uitwendig product", which TERMEN keeps for the cross product. Add to TERMEN. |
| Hodge dual; the dual | de Hodge-duale; de duale | Good (hyphen with a name before a nominalised adjective). Add to TERMEN. |
| box (□) | de box | Good: follows the English word; the main list's "de d'alembertiaan" is for "d'Alembertian", which this page does not use. |
| rigid rotation | de starre draaiing | Good, by TERMEN's "curl / rotation" row; the same row asks for "draaiing" in Opgaven 2 and 4 (finding 5). |
| light travel time | de looptijd van het licht | change to "de reistijd van het licht" (finding 6) |
| shear stress | de schuifspanning | good (8.902 row) |
| party trick | het feesttrucje | good (TERMEN) |
| one-form | de één-vorm | good (owner, 2026-12-04) |
| circle of latitude; great circle | de breedtecirkel; de grootcirkel | good (main list) |
| sign convention | de tekenafspraak | good |
| causally disconnected | causaal losgekoppeld | good |
| pure number | een onbenoemd getal | good |
| primed / unprimed indices | indices met / zonder accent | good |
| hint sheet | het hintblad | good |
| curved coordinates (7(e)) | kromlijnige coördinaten | good (8.962 row "curvilinear coordinates") |

## Resolution (2026-12-05, by the translator)

| # | What changed |
|---|---|
| 1 | Applied (error). English fixed first (box p6b-ap, first mistake note: "The coordinate component is larger: divide by the length sin θ₀ of the basis vector.", listed under "Later fix (2026-12-05, Account B)" in reviews/8.962/8-962-problem-set-3.md); Dutch now "De coördinaatcomponent is groter: deel door de lengte sin θ₀ van de basisvector." translatedFrom retaken: "e5dda1d63d78". |
| 2 | Applied: "het veld dwars op de beweging wordt een factor $\gamma$ groter". |
| 3 | Applied: gebeurtenissen (events), snelheid (speed), noemer (denominator), inertiaalwaarnemer (inertial observer), eenheidsmatrix (unit matrix), partiële afgeleide (partial derivative), vectorveld (vector field), evenaar (equator). |
| 4 | Applied: label "Opgave 6: Christoffelsymbolen van het boloppervlak met straal één". |
| 5 | Applied: "Een draaiing laat het spoor …"; label "Opgave 2(a): de draaiingsmatrix"; "zoals een Lorentztransformatie of een draaiing". "rotatie" now stands only for the curl. |
| 6 | Applied: "de reistijd van het licht" in the choice and in "Controleer de uitkomst". |
| 7 | Applied: "Onze toevoeging: een astronaut voelt $g = 9.81\ \text{m/s}^2$, de versnelling van een vallend voorwerp op aarde. Geef voor deze astronaut de afstand $1/g$ in lichtjaren." |
| 8 | Applied: "Elimineer daarvoor eerst $\bar t$ uit de wereldlijn"; Step "Elimineer de eigentijd". |
| 9 | Applied: "daar heeft de astronaut nauwelijks bewogen". |
| 10 | Applied: "Uit … volgen de elementen van de matrix van de les, … (transcript van college 5, pagina 23):". |
| 11 | Applied: "bepaalde ook $a$ en $b$ met een fit, voor een willekeurig veld en een willekeurige waarnemer, en gaf 1 en 1." |
| 12 | Applied in both notes: "tussen de haakjes". |
| 13 | Applied: "Het vermenigvuldigt U^θ U^φ, dat hier nul is, en het hoort bij de φ-component." |
| 14 | Applied: "ronddraaien". |
| 15 | Applied: "Het product van de metriek en de inverse metriek is overal hetzelfde." |
| 16 | Applied: "wat deze identiteit uitdrukt". |
| 17 | Applied: "met het feesttrucje neem je hem samen met de eerste term, precies zoals in onderdeel (d):". |
| 18 | Applied: "Hughes wijst in college 9 op hetzelfde (transcript, pagina's 12–13): …". |

Only reader text changed; all Answer attributes unchanged. parity.py: OK. spotcheck.py: 5 hits, none a finding (even permutatie and evenaar: earlier uses in a mistake note and a choice; geodetische vergelijking: earlier use in link text; "is (twee verwisselingen)": false hit; m/s² label: unit outside maths, as in English). status: draft.
