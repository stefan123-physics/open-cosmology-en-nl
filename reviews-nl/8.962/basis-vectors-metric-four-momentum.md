Reviewer: Opus. Pair: content/year-5/8.962/basis-vectors-metric-four-momentum.mdx / content-nl/year-5/8.962/basis-vectors-metric-four-momentum.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, six flashcards, both leadsTo lines), every heading, all Formula labels (the one stand-alone `\text{}` phrase translated: "of, met $c$ weer ingevoerd,"), both Plots (labels, point labels, captions), the worked example (problem and four steps), the definition of a tensor, the cosmology Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way (choice "Null (lightlike)" becomes "Lichtachtig", with no bracket, as the rules require). Numbers in prose and in the point label "v = 0,6" use Dutch notation; numbers inside maths are untouched. Pronouns are right: "de metriek ... Ze levert", "de 4-versnelling ... Ze staat", "de coördinaatbasis ... haar vectoren", "de 4-vector ... hij is lichtachtig", "de normering ... haar afgeleide", "een functie ... elk van haar N argumenten". The English-term brackets were checked from the top (summary, then body): every subject term has one at its first use, except "componenten" (finding 1). The recast of the first recap sentence ("Volgens het transcript (pagina's 1–2) is de ruimtetijd ...") is accepted: it avoids stacking the citation directly after "representatie (representation)".

parity.py: OK. Spot-check script: three hits, all plain-text maths copied from the English (Formula labels "... in het stelsel van O" and "... met 4-snelheid u", the first Plot caption); the orchestrator handles these, so they are not findings here.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "componenten maal basisvectoren (basis vectors)" | minor | "componenten" (components) is a subject term and never gets its English bracket on this page; the Lecture 1 page brackets it. | "Een 4-vector kun je schrijven als een meetkundig object (geometric object), componenten (components) maal basisvectoren (basis vectors), door ..." |
| 2 | Introduction: "en zet het gereedschap aan het werk op de eerste fysische 4-vectoren" | minor | Calque of "puts the machinery to work on"; "aan het werk zetten op" is not idiomatic Dutch. | "en past het gereedschap toe op de eerste fysische 4-vectoren: de 4-snelheid, de 4-impuls en de 4-versnelling." |
| 3 | Terugblik: "Hughes gebruikt het gelijkteken met een punt erboven voor ..." | minor | "keeps" (he goes on using the sign introduced in Lecture 1) is lost; and the Lecture 1 page calls it "een gelijkteken met een punt erop". Use one wording in the course. | "Hughes blijft het gelijkteken met een punt erop gebruiken voor "wordt volgens $O$ voorgesteld door" en een gewoon gelijkteken voor echte gelijkheid." |
| 4 | Basisvectoren: "Dit lijkt op de regel voor componenten, maar hij werkt de andere kant op" | minor | "Dit ... hij": the pronoun has no clear antecedent and can be read as "de regel voor componenten" working the other way. | "Deze regel lijkt op die voor componenten, maar werkt de andere kant op: hij geeft de basisvectoren zonder streep uit de basisvectoren met streep." |
| 5 | Basisvectoren: "de inverse beschrijft het oorspronkelijke stelsel gezien vanuit het bewegende stelsel, en dat beweegt met dezelfde snelheid in de tegengestelde richting" | minor | "en dat beweegt" reads first as "het bewegende stelsel" (the nearest het-noun), which turns the statement round; the English means that the original frame, seen from the moving one, moves the other way. | "de inverse beschrijft het oorspronkelijke stelsel gezien vanuit het bewegende stelsel; daarvandaan gezien beweegt het oorspronkelijke stelsel met dezelfde snelheid in de tegengestelde richting." |
| 6 | Een eerste definitie van een tensor, the definition: "een functie van $N$ 4-vectoren naar lorentzinvariante getallen die lineair is in elk van haar $N$ argumenten" | minor | The relative clause follows "getallen", so "die lineair is" first attaches to the numbers; only the singular "is" and "haar" fix it. Recast so that the function is clearly linear. | "Een **tensor van type (0, N)** is een functie die $N$ 4-vectoren afbeeldt op lorentzinvariante getallen en die lineair is in elk van haar $N$ argumenten." |

## Term choices

Accepted for the 8.962 course standard (English → Dutch). Shared terms agree with the Lecture 1 page (spacetime-geometric-viewpoint): het meetkundige object (geometric object), het viertal (quartet), de dummy-index (dummy index), de vrije index (free index), de signatuur (signature), de variëteit (manifold), de representatie (representation), "wordt volgens $O$ voorgesteld door". This page has no upstairs/downstairs indices, so "boven-/benedenindices" is not tested here.

| English | Dutch | Note |
|---|---|---|
| 4-vector / 4-velocity / 4-momentum / 4-acceleration | de 4-vector / de 4-snelheid / de 4-impuls / de 4-versnelling | digit where the English has the digit (Account A); bracket spelled out "(four-velocity)" etc. The main list's "viersnelheid", "vierimpuls", "vierversnelling" only where the English spells "four-". |
| 3-momentum / 3-acceleration / 3-velocity / 3-space | de 3-impuls (three-momentum) / de 3-versnelling / de 3-snelheid / de 3-ruimte | bracket spelled out so parity counts no extra digit |
| basis vector | de basisvector | |
| inverse Lorentz matrix | de inverse Lorentzmatrix | |
| barred / unbarred (indices, basis vectors) | met streep / zonder streep | as in Lecture 1 ("omdat hij een streep heeft"); never "gestreept" (that is "dashed") |
| line up the indices | laat de indices kloppen | bold, with "(line up the indices)" at first use |
| the identity (the product of Λ's) | de eenheidsmatrix (identity) | matrix sense; "de identiteit" stays for an operator |
| invariant interval | het invariante interval | |
| scalar product (also for "dot product" of 4-vectors) | het scalair product; plural de scalaire producten | main list form |
| timelike / spacelike / null / lightlike | tijdachtig / ruimteachtig / lichtachtig / lichtachtig | decision 14 and the 8.033 pages; "null or lightlike" becomes the single word "lichtachtig", bracket "(null)" at first use |
| metric / metric tensor | de metriek / de metrische tensor | "de metrische tensor" also in 8.07 |
| flat (geometry) | vlak | |
| Cartesian-like coordinates | coördinaten van cartesisch type | "cartesisch", not "cartesiaans" |
| curvilinear coordinates | de kromlijnige coördinaten | |
| coordinate basis / orthonormal basis | de coördinaatbasis / de orthonormale basis | main list |
| hatted vectors | de vectoren met een dakje | |
| differential / coordinate differential | de differentiaal / de coördinaatdifferentiaal | |
| proper time / world line | de eigentijd / de wereldlijn | "eigen" explained in place of "proper" next to *Eigenzeit*: a good adaptation |
| rest mass / relativistic mass | de rustmassa / de relativistische massa | |
| normalisation | de normering | bracket in the Formula label (its first use) is fine |
| conservation of energy and momentum | het behoud van energie en het behoud van impuls | |
| interaction (of particles) | de wisselwerking | |
| centre-of-momentum frame | het massamiddelpuntsstelsel | Account A decision 2026-12-04; replaces the main list's "impulsmiddelpuntstelsel ?" |
| threshold energy | de drempelenergie | as in Ferreras |
| inertial observer | de inertiaalwaarnemer | main list form. The Lecture 1 page writes "inertiale waarnemer(s)": that page should change to "inertiaalwaarnemer(s)" so the course has one form |
| launch frame | het lanceerstelsel | |
| "Check by boosting" (step title) | "Controle met een Lorentztransformatie" | accepted: it matches the problem statement ("daarna met een Lorentztransformatie") and avoids the jargon word *boost* in a title |
| tensor of type (0, N) / (0, 2) tensor | de tensor van type (0, N) / de (0, 2)-tensor | |
| linear map | de lineaire afbeelding | |
| one-form | de één-vorm, plural één-vormen | where the English spells "one-form" (orchestrator's change accepted); "1-vorm" only where the English has "1-form" |
| dotted equals sign | het gelijkteken met een punt erop | as Lecture 1 (finding 3) |
| `\text{or, with } c \text{ restored,}` | `\text{of, met } c \text{ weer ingevoerd,}` | stand-alone words in `\text{}` translated (STIJL §3) |
| comoving observers | de meebewegende waarnemers | as in 8.286 |

Overall: a faithful, accurate translation in natural graduate-level Dutch with no meaning, physics or number errors. The six findings are small: one missing bracket, one calque, and four sentences whose pronoun or relative clause can be read the wrong way at first. The term choices are sound and can serve as the 8.962 standard, with one harmonisation needed on the Lecture 1 page ("inertiaalwaarnemer").

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: summary "componenten (components) maal basisvectoren (basis vectors)". |
| 2 | Applied: "en past het gereedschap toe op de eerste fysische 4-vectoren". |
| 3 | Applied: "Hughes blijft het gelijkteken met een punt erop gebruiken voor …". |
| 4 | Applied: "Deze regel lijkt op die voor componenten, maar werkt de andere kant op: hij geeft …". |
| 5 | Applied: "… gezien vanuit het bewegende stelsel; daarvandaan gezien beweegt het oorspronkelijke stelsel met dezelfde snelheid in de tegengestelde richting." |
| 6 | Applied: "Een **tensor van type (0, N)** is een functie die $N$ 4-vectoren afbeeldt op lorentzinvariante getallen en die lineair is in elk van haar $N$ argumenten." |
| Orchestrator | "één-vorm" (3 places, replacing "1-vorm") kept. |

parity.py: OK. spotcheck.py: three hits, all plain-text maths copied from the English (Formula labels "… in het stelsel van O" and "… met 4-snelheid u", the first Plot caption), left for the orchestrator. status: draft.
