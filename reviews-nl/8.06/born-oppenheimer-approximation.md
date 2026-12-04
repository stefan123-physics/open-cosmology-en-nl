Reviewer: Opus. Pair: content/year-3/8.06/born-oppenheimer-approximation.mdx / content-nl/year-3/8.06/born-oppenheimer-approximation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo string), every heading, all 21 Formula labels, the opening with its aside, "De hamiltoniaan van een molecuul", "Elektronen rond een bevroren skelet", "Een exacte ontwikkeling en een gok met één term", "Een effectieve hamiltoniaan voor de kernen", "De elektronische Berryconnectie", "Born en Oppenheimer in laagste orde", "Het waterstofmolecuulion", "Een proeffunctie uit twee atomen", "De kromme van de elektronische energie", "De afstoting van de protonen erbij" with the Plot and its caption, the worked example (problem and four steps) and the summary. Meaning, order, physics and numbers match the English; no sentence is left out or added (line 46 adds "een potentiaal" before "die afhangt van waar de kernen zijn", which only makes the antecedent clear).

Directions, signs and comparisons are kept: "veel sneller bewegen dan de kernen trillen", "Dus moet H₂⁺ een **lagere** energie hebben dan een waterstofatoom en een ver verwijderd proton, en het molecuul H₂ … een nog lagere", "$E_e$ alleen trekt de protonen naar elkaar toe, $V_{NN}$ alleen duwt ze uit elkaar", "een toestand die half zo groot is", "De echte grondtoestand voor lading $2e$ is half zo groot", "boven de echte $-4$ Ry", "de overlap moet afnemen als de protonen uit elkaar gaan, en gelijk zijn aan één bij $R = 0$", "Voor grote $x$ stijgt ze naar $-1$ Ry … maar langzaam", "Onderste kromme … Bovenste kromme", "onder de gestreepte lijn bij −1 Ry duikt", "ongeveer 24% te groot", "ongeveer 63% van de gemeten waarde", "ongeveer $1/\sqrt 2$ keer zo groot" (English "smaller by about 1/√2": right form), "Het echte ion trilt sneller … zijn put is dieper en smaller". The quiz keeps its choices in order: the right one stays right (choices 4, 1, 2, 3), the wrong ones stay wrong.

Relative clauses checked for reversal: "twee protonen die één elektron delen" (singular object, plural verb: right), "termen die variabelen van de kernen en van de elektronen mengen" (subject the terms: right in context), "de Berryconnectie, die verschijnt omdat …", "waarin de afstoting $+e^2/R$ de term met $1/x$ opheft" (subject first, the repulsion cancels: right), "de extra $0.1297$ Ry die vrijkomt als je een proton bij het atoom brengt" ("gained" by bringing: same physics). None is reversed.

The aside turned into sentences keeps its meaning: line 179 "Referentiegegevens in het NIST Chemistry WebBook laten zien … ongeveer 2,8 eV." (the English bracketed aside, recast so that "trillingsgolfgetal (vibrational wavenumber)" and "nulpuntsenergie (zero-point energy)" are not brackets inside brackets). The citations at lines 50 and 74 were recast as "; zie transcript …" so that no term bracket stands directly before a citation bracket: faithful.

Script compare (python3): the 21 tex attributes, 21 cite and 21 at values are identical and in the same order; the 248 inline formulas are the same multiset as in English; the three Plot expressions, `domain`, `range`, `samples` and `points` are unchanged; the Plot labels ("E_e", "E_e + V_NN", "H + p", "minimum") are unchanged; yLabel "energie / Ry" is translated. No `\text{}` words other than the unit `\text{Ry}`.

parity.py: `born-oppenheimer-approximation: OK`. spotcheck.py: no findings. No em dashes; "Bepaal" (no "Vind"); no "hen"; numbers in prose in Dutch notation ("2,49 Bohrstralen", "1,76 eV", "13,606 eV", "2321,7 cm⁻¹", "0,29 eV", "6,107 eV/Å²", "4,77 meV"), numbers inside $…$ unchanged.

Terms asked about:
- **"het kernskelet" / "een vast kernskelet (fixed nuclear skeleton)"** and **"bevroren skelet"**: they follow Zwiebach's own metaphor, read naturally and are used consistently (lines 48, 50, 54, 118, 181, 203). Accepted.
- **"twee rare termen"** (funny terms): correct, but colloquial, and the Lecture 19 page renders Zwiebach's "funny" as "vreemd" (finding 4).
- **"het trillingsgolfgetal (vibrational wavenumber)"**: a transparent compound for ωe in cm⁻¹, in line with "het golfgetal" in the list. Accepted.
- **"heeft de verkeerde afnamelengte"** (decays at the wrong rate): matches the Account B rule "decay length of a wavefunction: de afnamelengte", and is physically exact (the decay length should be a₀/2). Accepted.
- **"een kanoniek paar (canonical pair) vectoroperatoren"**: with "een" and a het-noun the uninflected "kanoniek" is correct; definite would be "het kanonieke paar". Accepted.
- **"een volledig stelsel (complete set)"**: correct with "een" (the same form is on an earlier 8.05 page); definite would be "het volledige stelsel", never "het volledig stelsel". Accepted.
- Settled and not flagged: "de benadering van Born en Oppenheimer", "Gaussische eenheden".
- Also accepted: "uitintegreren (integrating out)", "de overlapintegraal / de directe integraal / de uitwisselingsintegraal", "de evenwichtsafstand (equilibrium separation)", "dissociëren (dissociate)", "het veeldeeltjesprobleem (many-body problem)", "momentane eigentoestanden (instantaneous eigenstates)", "de rechthoekige put (square well)", "de proeftoestand (trial state)", "de rangorde" (hierarchy, as on the Lecture 17 page), "het werkcollege", "LCAO, een lineaire combinatie van atoomorbitalen", "de rydberg" (no bracket).
- Brackets: at the first use from the top (summary first), none in quiz choices, none inside asides, none stacked. Exceptions in findings 5 to 8.

| # | Line | Kind | Dutch text | Problem | Suggested Dutch |
|---|---|---|---|---|---|
| 1 | 46 | minor | "Je zou kunnen dromen deze hamiltoniaan in een computer te stoppen" | "dromen" with an infinitive clause needs "ervan". | "Je zou ervan kunnen dromen deze hamiltoniaan in een computer te stoppen" |
| 2 | 54 | minor | "om een botsing met het label van de elektronen te vermijden" | "botsing" is a calque of "clash" (of notation); in Dutch a "botsing" is a collision. | "om verwarring met het label van de elektronen te vermijden" |
| 3 | 80 | minor | "$H_e$ neemt geen afgeleiden naar de plaatsen van de kernen" | Calque of "takes no derivatives". | "$H_e$ bevat geen afgeleiden naar de plaatsen van de kernen" |
| 4 | 100 | minor | "plus twee rare termen, zoals Zwiebach ze noemt" | Colloquial; the Lecture 19 page (line 109) renders Zwiebach's "funny" as "vreemd". Keep the two pages alike. | "plus twee vreemde termen, zoals Zwiebach ze noemt" |
| 5 | 56, 60 | minor | heading "Een exacte ontwikkeling en een gok met één term"; label "Een exacte ontwikkeling" | First use of "ontwikkeling" (expansion) is in a heading; its bracket belongs in the first label or prose use after it, and there is none on the page. | label: "Een exacte ontwikkeling (expansion)" |
| 6 | 106, 108 | minor | "De benadering in laagste orde, die men meestal bedoelt …"; label "Born en Oppenheimer in laagste orde (lowest order)" | After the heading, the first use is the prose of line 106, not the label: the bracket stands one use too late. | line 106 "De benadering in laagste orde (lowest order), die men meestal bedoelt …"; label "Born en Oppenheimer in laagste orde" |
| 7 | 36, 179 | minor | "elektronische energieën, trillingsenergieën en rotatie-energieën verhouden zich als …"; "dus zijn trillingsquantum is ongeveer 0,29 eV" | Subject terms at their first use without the English bracket (the Lecture 17 page brackets "Trillingsenergieën (vibrational energies)" and "Rotatie-energieën (rotational energies)"). | "elektronische energieën, trillingsenergieën (vibrational energies) en rotatie-energieën (rotational energies) verhouden zich als …"; "dus zijn trillingsquantum (vibrational quantum) is ongeveer 0,29 eV" |
| 8 | 181 | minor | "het volgende college begint met verstrooiing" | First use of "verstrooiing" in the body (the leadsTo text is shown after it), without its bracket. | "het volgende college begint met verstrooiing (scattering)" |

Totals: 0 errors, 8 minor.

Term-list additions proposed (TERMEN "Additions (Account B, 2026-12-04)"): fixed nuclear skeleton / frozen skeleton = het vaste kernskelet / het bevroren skelet; integrate out = uitintegreren; canonical pair = het kanonieke paar ("een kanoniek paar"); complete set = het volledige stelsel ("een volledig stelsel"; never "het volledig stelsel"); overlap / direct / exchange integral = de overlapintegraal / de directe integraal / de uitwisselingsintegraal; equilibrium separation = de evenwichtsafstand; dissociate = dissociëren; many-body problem = het veeldeeltjesprobleem; vibrational wavenumber / vibrational quantum = het trillingsgolfgetal / het trillingsquantum; square well = de rechthoekige put; "funny" (Zwiebach's word for odd terms) = vreemd; "clash" (of notation) = verwarring, never "botsing".

## Resolution (2026-12-04, by the translator)

1. Applied: "Je zou ervan kunnen dromen deze hamiltoniaan in een computer te stoppen".
2. Applied: "om verwarring met het label van de elektronen te vermijden".
3. Applied: "$H_e$ bevat geen afgeleiden naar de plaatsen van de kernen".
4. Applied: "plus twee vreemde termen, zoals Zwiebach ze noemt".
5. Applied: label "Een exacte ontwikkeling (expansion)".
6. Applied: "De benadering in laagste orde (lowest order), die men meestal bedoelt …"; the label is now "Born en Oppenheimer in laagste orde", without a bracket.
7. Applied: "trillingsenergieën (vibrational energies) en rotatie-energieën (rotational energies)"; "zijn trillingsquantum (vibrational quantum)".
8. Applied: "het volgende college begint met verstrooiing (scattering); zie transcript L18.3, pagina 6." The citation was recast so that the term bracket does not stand right before a citation bracket.

parity.py: OK. spotcheck.py: no hits. status: draft.
