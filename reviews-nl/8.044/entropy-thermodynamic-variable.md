Reviewer: Opus. Pair: content/year-3/8.044/entropy-thermodynamic-variable.mdx / content-nl/year-3/8.044/entropy-thermodynamic-variable.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the nine Formula labels, the Plot (yLabel "per lid", curve labels, caption), the combined laws, "S gebruiken", counting, the two-level system with the one-member probabilities, interstitial atoms, the microcanonical scheme, the worked example (problem and four steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way (quiz 2 "Precies $Ne^{-\epsilon/kT}$" keeps the "exactly" that makes it wrong). The formulas contain no stand-alone `\text{}` words. Prose numbers are in Dutch notation (caption "0,44", "0,42ε"); numbers inside maths are untouched, as they should be. Pronouns are right: "de entropie ... S(E) ... Waar ze stijgt", "de warmtecapaciteit ... die zich gedraagt", "het microkanonieke [ensemble] ... zijn plaats", "het systeem ... zijn temperatuur", "één lid ... haal het weg".

The translator's choices:
- "het lid / de leden (members)" for the N members of the two-level system: accepted. The English deliberately says "members" (not particles or molecules); "lid" keeps that neutral sense, reads naturally in "per lid" and "Eén lid", and has its bracket at first use.
- "de vacature" (quiz 4 explanation) for a lattice vacancy: accepted. It is the established Dutch solid-state term (also "roostervacature"); it has no bracket anywhere on the page, see #5.
- "couverts" for place settings: accepted, a good choice. "Het couvert" is exactly a place laid at a table, and "de stoelen voor drie couverts kiezen" keeps the slide's point (choose the chairs, not who sits where).
- "de voorleesfunctie" for read-aloud: accepted, the same word as on the other Dutch pages that mention read-aloud.
- "de randvoorwaarden (constraints)": not accepted, see #1 (binding orchestrator choice: "de beperkingen (constraints)"; microcanonical-ensemble, the previous reviewed page, already uses it).
- "gegeneraliseerde kracht", "het werkpaard (workhorse)", "het warmtebad", "tussenroosterplaatsen", "interstitiële atomen", "verhoudingen van volumes in de faseruimte", "heter": TERMEN.md terms or natural; accepted.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "geschreven als functie van de randvoorwaarden (constraints)"; De gecombineerde eerste en tweede hoofdwet: "De randvoorwaarden waarmee $\Omega$ wordt geteld" | minor | Binding 8.044 choice: constraint is "de beperking (constraint)"; "de randvoorwaarde" is reserved for boundary condition, and a student reads "boundary conditions" here. The previous page (microcanonical-ensemble) uses "beperkingen (constraints)". Two occurrences, both must change. | "geschreven als functie van de beperkingen (constraints)"; "De beperkingen waarmee $\Omega$ wordt geteld, de energie en de extensieve variabelen ..." |
| 2 | Step (c): "in contact met een systeem bij zo'n temperatuur staat het energie af" | minor | "zo'n temperatuur" can be read as the negative temperature just named ("Zo'n systeem"), which reverses the point. The English "in contact with one" means a system at a positive temperature. | "in contact met een systeem met een positieve temperatuur staat het energie af." |
| 3 | Twee resultaten: "als je $S(E, \{x_i\})$ kent, of gelijkwaardig $\Omega$" | minor | "of gelijkwaardig" is a calque of "or equivalently"; Dutch needs a clause. | "als je $S(E, \{x_i\})$ kent, of, wat op hetzelfde neerkomt, $\Omega$, ..." |
| 4 | Eén lid: "Als je $E$ kent, had je ook terug kunnen rekenen naar $p(1)$" | minor | Mixed tense (present "kent" with past conditional "had ... kunnen"). | "Uit $E$ had je ook kunnen terugrekenen naar $p(1)$ (dia 17)." or "Als je $E$ al kende, had je ..." |
| 5 | Quiz 4 explanation: "laat een vacature achter" | minor | Subject term with no English bracket anywhere on the page (it does not occur in the body). | "laat een vacature (vacancy) achter" |
| 6 | Twee resultaten: "Een geïsoleerd systeem (isolated system) ($dE = 0$ ..."; Het tweeniveausysteem: "in zijn grondtoestand (ground state) (energie $0$)"; Intro: "zijn notitie over interstitiële atomen (interstitial atoms);" inside a bracket | minor | Two brackets in a row, or a bracket inside a bracket, read awkwardly and are hard to follow with read-aloud. | "Een geïsoleerd systeem (isolated system), met $dE = 0$ en elke $dx_i = 0$, kan ..."; "in zijn grondtoestand (ground state), met energie $0$, of in een aangeslagen toestand (excited state), met energie $\epsilon$"; intro: "zijn notitie over interstitiële atomen, interstitial atoms;" or move the bracket to the section "Interstitiële atomen". |

Note on the English page (not a finding on the Dutch): the Plot caption has maths as plain text outside `$…$` ("kT ≈ 0.42ε"); the Dutch mirrors it ("kT ≈ 0,42ε").

The translation is complete, faithful and correct in its physics, including the signs and limits of the two-level system and the negative-temperature step. The one finding that matters is "randvoorwaarden" for constraints (#1, two places), which contradicts the binding course term; #2 removes an ambiguity that could make a student read the energy flow backwards. The rest are idiom and bracket points.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "de beperkingen (constraints)" in the intro and "De beperkingen waarmee …" (orchestrator decision; "randvoorwaarden" no longer on the page). |
| 2 | Applied: "in contact met een systeem met een positieve temperatuur staat het energie af." |
| 3 | Applied: "of, wat op hetzelfde neerkomt, $\Omega$". |
| 4 | Applied: "Uit $E$ had je ook kunnen terugrekenen naar $p(1)$ (dia 17)." |
| 5 | Applied: "laat een vacature (vacancy) achter" (quiz 4). |
| 6 | Applied: "Een geïsoleerd systeem (isolated system), met $dE = 0$ …"; "in zijn grondtoestand (ground state), met energie $0$, of in een aangeslagen toestand (excited state), met energie $\epsilon$"; the intro's aside about MIT's material is now a plain sentence instead of one in brackets, so "interstitiële atomen (interstitial atoms)" is no longer a bracket inside a bracket. Following the orchestrator's rule on stacked brackets, I also changed three more places: "De niveaus liggen vast (dia 10), dus … er stroomt alleen warmte (heat)."; "Dia 8a geeft twee feiten uit de combinatoriek (combinatorics)."; and the slide-11 note is now its own sentence, "De dia schrijft de faculteiten (factorials) …". |

parity.py: OK. spotcheck.py: no hits. status: draft.
