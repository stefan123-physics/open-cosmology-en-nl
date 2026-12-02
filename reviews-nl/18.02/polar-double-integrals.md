Reviewer: Opus. Pair: content/year-1/18.02/polar-double-integrals.mdx / content-nl/year-1/18.02/polar-double-integrals.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the nine Formula labels, the free-standing `\text{}` words ("Oppervlakte", "rotatie-energie", "afstand tot de as": all Dutch; `I_0`, `I_x` untouched), the worked example (problem and three steps), the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep the English order and stay right or wrong in the same way. Terms follow TERMEN.md: "de poolcoördinaten (polar coordinates)", "de halfrechte (ray)", "de variabelentransformaties (changes of variables)", "het massamiddelpunt (centre of mass)", "het traagheidsmoment (moment of inertia)", "de hoeksnelheid (angular velocity)", "de steekproef (sample)", "de middellijn (diameter)", "de schuine zijde (hypotenuse)", "de verdubbelingsformules (double-angle formulas)", "de collegeaantekeningen". Pronouns are right: "kost ze twee regels" (de integraal), "al haar waarden" (de functie), "neem je haar homogeen" (de dichtheid), "haar middelpunt / haar rand" (de schijf, feminine in Van Dale).

The translator's doubts:
- "heeft baansnelheid $r\omega$" for "has speed $r\omega$": right. Decision 8 allows "de snelheid" here, but "de baansnelheid" is the usual Dutch word for $v = \omega r$ in circular motion and is never signed. No finding.
- "het punt waar je alle massa geconcentreerd kunt denken als je de plaat verschuift" for "for pushing it around": right. "Verschuiven" (translation, no rotation) is exactly what "pushing it around" means here, and reads better than a literal "rondduwen". No finding.
- "of de hoek over $[0, 2\pi]$ of over $[-\pi, \pi]$ loopt": natural and correct. No finding.

Spot-check script: one hit, "gemiddelde (weighted average)" not at the first use of "gemiddelde". Not a finding: the bracket belongs to the new term "gewogen gemiddelde"; "gemiddelde waarde (average value)" was bracketed at its own first use.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Het oppervlakte-element: "laat je $\theta$ lopen over de richtingen die het gebied raken"; Traagheidsmoment, rim example: "elke richting met $-\pi/2 \le \theta \le \pi/2$ raakt de schijf"; Samenvatting, first bullet: "de richtingen die het gebied raken" | error | In a maths text "raken" means "to be tangent to". English "meet" means the rays pass through the region; a reader can take the Dutch as "the directions tangent to the region", which is a different (wrong) set of angles. | "de richtingen die het gebied snijden" (or "die door het gebied gaan"); "elke richting met … gaat door de schijf"; summary likewise |
| 2 | Intro: "de toepassingen van dubbele integralen (double integrals) (transcript, pagina 1)" | minor | Two bracket pairs in a row (flagged before in the 18.02 reviews). | "dubbele integralen (double integrals; transcript, pagina 1)" |
| 3 | Het oppervlakte-element: "als het gebied of de integrand (integrand) er eenvoudiger in wordt. Soms moet je kiezen:" | minor | "(integrand)" repeats the identical Dutch word (STIJL §2: no bracket when Dutch and English are the same). "Soms moet je kiezen" does not render "There can be a trade-off" (what you gain in the region you may lose in the integrand), it suggests a free choice. | "als het gebied of de integrand er eenvoudiger in wordt. Daar staat soms iets tegenover:" |
| 4 | Oppervlakte en massa: "(Als je aan volumes denkt, is de eerste een plaat met hoogte 1 boven $R$" | minor | "slab" as "plaat" clashes with "de vlakke plaat (flat plate)" of the same paragraph, the object whose mass is computed. | "is de eerste het volume van een blok met hoogte 1 boven $R$" |
| 5 | Oppervlakte en massa: "Lichamen in de ruimte vragen drievoudige integralen" | minor | "vragen" lacks "om" ("need"). | "Voor lichamen in de ruimte heb je drievoudige integralen (triple integrals) nodig, een paar weken later" |
| 6 | Gemiddelde waarden: "bij een homogene dichtheid is het weer het gewone gemiddelde"; "Zonder informatie over de dichtheid neem je haar homogeen" | minor | An object is "homogeen"; a density is "constant". "neem je haar homogeen" is also a calque of "take it uniform". | "bij een constante dichtheid is het weer het gewone gemiddelde"; "neem je aan dat ze constant is, zelfs $\delta = 1$" |
| 7 | Traagheidsmoment: "meet hoe moeilijk het is het om een as **aan het draaien** te brengen" | minor | "het is het om" stumbles (two "het" in a row, then "om" as a preposition). | "meet hoe moeilijk het is een voorwerp om een as **aan het draaien** te brengen" |
| 8 | Traagheidsmoment: "Tot de $x$-as is dat $\|y\|$" | minor | Elliptic and unclear ("About the $x$-axis it is $\|y\|$"): the subject "de afstand" is missing. | "Voor de $x$-as is die afstand $\|y\|$" |
| 9 | Worked example title "Een zwaartepunt en een niet-homogene schijf" and Step "(a) Het zwaartepunt" | minor | "centroid" is a subject term with no English bracket, and the reader is not told why the page switches from "massamiddelpunt" to "zwaartepunt". | Step title: "(a) Het zwaartepunt (centroid)" |
| 10 | Quiz 3, explanation: "Elk stukje draagt zijn massa bij maal het kwadraat van zijn afstand tot de as" | minor | The separable verb is split around only part of its object: "draagt zijn massa bij" reads as a complete clause, and "maal het kwadraat" then hangs. | "Elk stukje draagt zijn massa maal het kwadraat van zijn afstand tot de as bij" |
| 11 | Callout: "De kosmologie gebruikt voortdurend gemiddelden van deze soort" | minor | Stiff for "averages of this kind". | "De kosmologie gebruikt voortdurend dit soort gemiddelden" |

Overall: a faithful translation with correct maths and numbers; the polar area element, the centre-of-mass discussion and the two moment-of-inertia examples read clearly, and the translator's three doubtful phrasings are all good choices. One wording error: "raken" (tangent) for rays that "meet" the region, in three places. The rest is style: a repeated "(integrand)", "slab" as "plaat" next to the plate itself, "homogene dichtheid", missing "om", and a few stiff sentences.

## Resolution (2026-12-02, by the translator)

1. Applied (error), in all three places: "de richtingen die het gebied snijden" (section on the area element and the first summary bullet) and "elke richting met $-\pi/2 \le \theta \le \pi/2$ gaat door de schijf". No "raken" is left on the page.
2. Applied: "dubbele integralen (double integrals; transcript, pagina 1)".
3. Applied: "(integrand)" removed; "Daar staat soms iets tegenover:".
4. Applied: "is de eerste het volume van een blok met hoogte 1 boven $R$".
5. Applied: "Voor lichamen in de ruimte heb je drievoudige integralen (triple integrals) nodig, een paar weken later".
6. Applied: "bij een constante dichtheid is het weer het gewone gemiddelde"; "neem je aan dat ze constant is, zelfs $\delta = 1$".
7. Applied: "meet hoe moeilijk het is een voorwerp om een as **aan het draaien** te brengen".
8. Applied: "Voor de $x$-as is die afstand $|y|$".
9. Applied: Step title "(a) Het zwaartepunt (centroid)".
10. Applied: "Elk stukje draagt zijn massa maal het kwadraat van zijn afstand tot de as bij".
11. Applied: "De kosmologie gebruikt voortdurend dit soort gemiddelden".

parity.py: OK (with the frontmatter `\text{}` masking; the flashcard keeps "afstand tot de as"). spotcheck.py: one hit, "gemiddelde (weighted average)", judged not a finding in the review (bracket of the term "gewogen gemiddelde"). status: draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
