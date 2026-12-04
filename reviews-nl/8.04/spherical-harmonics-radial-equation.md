Reviewer: Opus. Pair: content/year-2/8.04/spherical-harmonics-radial-equation.mdx / content-nl/year-2/8.04/spherical-harmonics-radial-equation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the twelve Formula labels (the orchestrator's "Toegestane waarden van $m$" and "Normering van $u$" match the English; `\text{as }` became `\text{als }`), the Plot (axis words, curve label "alleen V", caption), the two run-in paragraphs on normalization and the origin, the cosmology Callout, the worked example (problem and four steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and Dutch 8.05: "de bolfuncties (spherical harmonics)", "de gemeenschappelijke eigentoestanden (joint eigenstates)", "de ruimtehoek (solid angle)", "de centrifugaalbarrière (angular momentum barrier)" (TERMEN, 8.05 Set 11), "de Coulombpotentiaal (Coulomb potential)", "de kosmische achtergrondstraling (cosmic microwave background)", "de ontkoppeling (decoupling)", "het tweedeeltjesprobleem (two-body problem)", "de normeringsconstante (normalizing constant)", "de effectieve potentiaal", "hermitische operatoren". Pronouns are right: "de bolfunctie ... haar eigenwaarde", "de potentiaal ... houdt hij", "het waterstofatoom ... Zijn bindingsenergie", "de tweede (oplossing) ... ze".

The translator's open questions:
- The intro aside split in two (the MIT-material bracket closes after the script ℓ; the calendar sentences follow outside the bracket, so "tweedeeltjesprobleem", "waterstofatoom" and "centrale potentiaal" can carry their brackets): accepted. No sentence is lost or changed, and the alternative would leave three first uses unbracketed.
- "geassocieerde Legendrefuncties" never bracketed: see #1.
- "(decoupling)" right after the link text: accepted (orchestrator rule: the bracket goes right after the link).
- `\text{als }`: right (STIJL §3).
- "de halfrechte": see #2.

spotcheck.py: no hits. parity.py: OK. No em dashes, no TAB characters.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Geassocieerde Legendrefuncties, Formula label "Geassocieerde Legendrefuncties" | minor | The term occurs only in the heading, this label and a Step title, so it never gets its English bracket. Account B's bracket rules (TERMEN, Additions Account B 2026-12-04, last paragraph) say: "when the first use is a heading, the bracket goes in the next label". | label="Geassocieerde Legendrefuncties (associated Legendre functions)" |
| 2 | Normering: "op de halfrechte $r > 0$" | minor | TERMEN (8.05 Set 11) has "half line" = "de halve lijn"; "de halfrechte" is the term for a ray (polar coordinates). The other 8.04 pages (square-wells, phase-shifts-time-delay, Sets 5 and 7) say "de halve lijn (half line)". The bracket is also missing. | "op de halve lijn (half-line) $r > 0$" |
| 3 | Normering: "en moet zijn gedrag bij $r = 0$ nog worden bepaald" | minor | "zijn" refers to $u$, just called "een ... golffunctie" (de-word); "zijn" reads oddly. | "en moet het gedrag ervan bij $r = 0$ nog worden bepaald" |
| 4 | Bij de oorsprong, last paragraph: "in feite staat er een wand bij $r = 0$" | minor | "effectively" is "in effect", not "in fact"; TERMEN (Account B): "in effect" = "praktisch", never "in feite". | "praktisch staat er een wand bij $r = 0$" (or "er staat als het ware een wand bij $r = 0$") |
| 5 | Bolfuncties: "de factor ervoor maakt elk ervan genormeerd" | minor | Stiff calque of "makes each one normalized". | "de factor ervoor normeert elke bolfunctie" |
| 6 | Quiz 2, choice 2: "Omdat altijd $m = 0$" | minor | No verb; not a Dutch sentence. | "Omdat altijd $m = 0$ geldt" |
| 7 | Uitgewerkt voorbeeld, Problem (a): "Bepaal met de formule met afgeleiden" | minor | Two "met" in a row; clumsy. | "Bepaal met de afgeleidenformule $P_1^1$ en $P_2^1$ als functies van $\theta$." |

Overall: a faithful and clear translation with no meaning, maths or number errors; the derivation reads well and the terms follow Dutch 8.05. The findings are small: one bracket missing on a heading-only term, "halfrechte" instead of the term list's "halve lijn", "in feite" for "effectively", and three wording points.

## Resolution (2026-12-04, by the translator)

1. Applied: the label is now "Geassocieerde Legendrefuncties (associated Legendre functions)" (orchestrator decision).
2. Applied: "op de halve lijn (half-line) $r > 0$" (orchestrator decision).
3. Applied: "en moet het gedrag ervan bij $r = 0$ nog worden bepaald".
4. Applied: "praktisch staat er een wand bij $r = 0$".
5. Applied: "de factor ervoor normeert elke bolfunctie".
6. Applied: "Omdat altijd $m = 0$ geldt".
7. Applied: "Bepaal met de afgeleidenformule $P_1^1$ en $P_2^1$ …".

Kept the orchestrator's labels with maths in dollars. translatedFrom refreshed (98d1de357e64). parity.py: OK. No TAB or control characters. status: draft.
