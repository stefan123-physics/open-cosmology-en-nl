Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/virial-theorem.mdx / content-nl/year-5/8.902/virial-theorem.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, all Formula labels (free-standing `\text{}` words translated: "en voor de zwaartekracht", "voor "; units and `V_\text{tot}` untouched), the two bracketed slip notes, the derivation, the galaxy estimate, the worked example on a cluster, the ideal-gas section and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way ("Ongeveer 0,2 km/s" in Dutch notation). Parity: OK. The English bracketed asides that contain a term were rightly turned into plain sentences ("De aantekeningen noemen het $G$; …", "Hier is ze geschreven als $K$ …"), and the Dutch makes the English "Its time derivative" explicit as "De tijdsafgeleide van het viriaal", which is what is meant (eq. 33 is $dG/dt$).

Terms follow the 8.902 main list and earlier pages: de viriaalstelling (virial theorem), het viriaal (virial), de stationaire toestand (steady state), de machtswet (power law), het traagheidsmoment (moment of inertia), de veranderingssnelheid (rate of change), botsingsloos (collisionless, TERMEN), de gravitatiepotentiaal, de relaxatietijd, de cluster van sterrenstelsels (decision 12), de Comacluster (as in High School Block 8), de divergentiestelling, de constante van Boltzmann, de ideale gaswet. Pronouns are right: "het viriaal … het", "de potentiaal … die", "de tijdspanne … ze", "de kinetische energie … ze", "de stelling … ze". Judgement on the translator's new terms:
- Accepted: paarkracht / paarpotentiaal (clear, regular compounds; "paarpotentiaal" is the usual Dutch for a pair potential), wandterm (wall term; parallel to the TERMEN "randterm"), Comacluster.
- "eigenkracht": see #5 (TERMEN already has "de zelfkracht" for self-force, 8.07).
- "botsend gas" (collisional gas): understandable, and the body says it better ("gas, dat wel botst"); see #6.

Spot-check script: one hit, fine: "de index van de som moet j zijn, en de eigenkracht …" is a list of two clauses, no pronoun problem.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Paarkrachten, "… kun je de indices van het deel boven de diagonaal zo hernoemen dat het eruitziet als het deel eronder (vergelijkingen 38–39), en de twee vallen samen:" | error | "vallen samen" means "coincide, are identical"; the English "the two combine" means they are added into one sum (eq. 40, with $\vec r_k - \vec r_j$). The two halves are not equal to each other. | "…, en de twee laten zich samennemen:" (or "en je kunt de twee samenvoegen:", matching the label "De twee helften samenvoegen") |
| 2 | Intro, last sentence, "(Daarna beginnen de aantekeningen aan paragraaf 2.B over relaxatietijden (relaxation times), die de volgende pagina behandelt.)" | minor | A term bracket inside a bracketed aside (Account B rule: no bracket inside an aside); and "die de volgende pagina behandelt" can be read both ways ("which treats the next page"), since "paragraaf" and "pagina" are both de-words. | Drop the outer brackets and recast: "Daarna beginnen de aantekeningen aan paragraaf 2.B over relaxatietijden (relaxation times); die komen op de volgende pagina aan bod." |
| 3 | Het tijdgemiddelde, "Middel over een lange tijdspanne $\tau$, geschreven met punthaken (…)" | minor | The participle "geschreven met punthaken" attaches to $\tau$, so it says the time span is written with angle brackets; it is the average that is. | "Neem het gemiddelde over een lange tijdspanne $\tau$ en schrijf het met punthaken (de aantekeningen gebruiken voor deze tijdspanne een kalligrafische T; hier heeft ze een andere naam gekregen om verwarring met de kinetische energie te vermijden):" |
| 4 | Het tijdgemiddelde, "… dus de middelste term verdwijnt als je over een lange genoeg tijd middelt:" and "Er gingen drie aannamen in:" | minor | "een lange genoeg tijd" is ungrammatical (Dutch: "een voldoende lange tijd" or "lang genoeg"); "Er gingen drie aannamen in" is a calque of "Three assumptions went in". | "… dus de middelste term verdwijnt als je over een voldoende lange tijd middelt:" and "De afleiding berust op drie aannamen:" |
| 5 | Paarkrachten, slip note, "de verdwijnende eigenkracht … de eigenkracht is de term met j = k" | minor | TERMEN (8.07 additions, electrostatic-energy-self-energy) already fixes self-force as "de zelfkracht"; use the same word. | "[De aantekeningen schrijven de som over i, en de verdwijnende zelfkracht met een herhaalde index i; de index van de som moet j zijn, en de zelfkracht is de term met j = k.]" |
| 6 | Summary (frontmatter), "… van sterren en donkere materie (dark matter), met wat botsend gas, …" and Samenvatting bullet 1 "plus botsend gas" | minor | "botsend gas" reads as gas that is crashing into something; the body's "gas, dat wel botst" says it clearly. | Summary: "…, met wat gas dat wel botst, bijeengehouden door zijn eigen zwaartekracht." Samenvatting: "…, plus gas dat wel botst, in zijn eigen gravitatiepotentiaal." |
| 7 | Machtswetpotentialen, "dus (vergelijking 45, waarin de aantekeningen de kracht per vergissing als een letter I afdrukken)" | minor | "per vergissing" is Flemish usage; standard Dutch is "bij vergissing" (same phrase on galaxy-observations). | "dus (vergelijking 45, waarin de aantekeningen de kracht bij vergissing als een letter I afdrukken)" |
| 8 | Body, basic terms without a bracket at their first use: "krachten" (Het viriaal, "De tijdsafgeleide van het viriaal bevat de krachten …") and "druk" (De ideale gaswet, first in the label "Krachtterm uit de druk"; first prose use "$d\vec F = -P\,d\vec A$" has no word, so the label) | minor | STIJL §2: every subject term, also basic ones, gets its English bracket at first use on the page. | "bevat de krachten (forces) $\vec F_i = \dot{\vec p}_i$ en …"; label "Krachtterm uit de druk (pressure)" |
| 9 | Quiz 2, question, "Welke is GEEN van de aannamen achter de viriaalstelling zoals die in de aantekeningen wordt afgeleid?" | minor | "Welke is GEEN van de aannamen" is stiff word order. | "Welke van deze is GEEN aanname achter de viriaalstelling zoals die in de aantekeningen wordt afgeleid?" |

Note on the English page (not a finding on the Dutch): plain-text maths outside `$…$` in the summary ("2T + U = 0", "10¹¹ solar masses").

Overall: a careful translation with correct maths, pronouns and terms; the quiz and the numbers match. One meaning error (#1, "vallen samen" for "combine"), and otherwise small fixes to an aside, two calques and two term choices.

## Resolution (2026-12-04, by the translator)

1. Applied: "…, en je kunt de twee samenvoegen:".
2. Applied: "Daarna beginnen de aantekeningen aan paragraaf 2.B over relaxatietijden (relaxation times); die komen op de volgende pagina aan bod." (outer brackets dropped).
3. Applied: "Neem het gemiddelde over een lange tijdspanne $\tau$ en schrijf het met punthaken (…):".
4. Applied: "over een voldoende lange tijd middelt" and "De afleiding berust op drie aannamen:".
5. Applied: "de zelfkracht" (twice) in the slip note.
6. Applied: "met wat gas dat wel botst" in the summary, and "plus gas dat wel botst" in the Samenvatting.
7. Applied: "bij vergissing".
8. Applied: "de krachten (forces)" and the label "Krachtterm uit de druk (pressure)".
9. Applied: "Welke van deze is GEEN aanname achter de viriaalstelling …".

parity.py: OK. spotcheck.py: 1 hit, a false positive ("de index van de som moet j zijn, en de zelfkracht …"). status: draft.
