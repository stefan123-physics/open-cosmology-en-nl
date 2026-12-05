Reviewer: Opus. Pair: content/year-4/8.09/small-oscillations-simultaneous-diagonalization.mdx / content-nl/year-4/8.09/small-oscillations-simultaneous-diagonalization.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, leadsTo), the intro, the five sections, all fourteen Formula labels, the worked example (problem and four steps), the Plot labels and caption, and the Summary. `python -I -X utf8 docs/nl/tools/spotcheck.py` reports no hits. Numbers in prose use the decimal comma ("1,41 keer"), decimals inside maths keep the point, "kleine uitslagen" and "de factor tussen haakjes" follow the binding rules, and the "(rather than a saddle point or a maximum)" aside is turned into commas so the bracket "(saddle point)" does not sit inside a bracket. The summary's maths notation is not compared (the English summary may be changing).

The translator's new terms:
- "het gegeneraliseerde eigenwaardeprobleem (generalised eigenvalue problem)": accepted; the standard Dutch for 18.06's "eigenwaardeprobleem" with the adjective.
- "de proefoplossing (trial solution)": accepted; TERMEN already has it (8.033 Problem Set 8, potentials-gauges-retarded-solutions) and 8.03/18.03 pages use it.
- "de trillingsvorm (mode shape)": accepted. TERMEN's 8.03 row (coupled-pendulums-beats) has "de vorm (van de eigentrilling)", which is a paraphrase rather than a term; "trillingsvorm" is a natural compound (as in "eigentrillingsvorm") and is used consistently here. Record it as the 8.09 term with a note pointing to the 8.03 row.
- "de eigenfrequenties (normal mode frequencies)": accepted; matches the sibling page normal-coordinates-co2-molecule. "eigenfrequentie" is also TERMEN's "natural frequency"; for the frequency of a normal mode it is the usual Dutch word, so there is no clash in meaning.
- "de kinetische matrix (kinetic matrix)" / "de potentiaalmatrix": accepted; same as the sibling page. The bracket for "kinetische matrix" stands at its first prose use (headings and labels before it take no bracket); "potentiaalmatrix" appears only in a quiz choice, as "potential matrix" does in English.
- "het gewicht (weight)" for the weight of the inner product: accepted. It is the mathematical weight (as the 8.962 row for a tensor density's weight), not decision 24's force, and every use ("met $\hat T$ als gewicht", "het gewogen product", "gewogen lengte") makes that clear.
- "de uitwijkingen (displacements)": accepted. TERMEN's main list has "de verplaatsing" for displacement in general, but the 8.03 row "displacement of an oscillator: de uitwijking" applies here (ηᵢ is the displacement from equilibrium).
- "de orthogonaliteitsrelatie (orthogonality relation)": accepted; 18.03 fourier-series-introduction uses it.
- "genormeerd (normalised)", "de normering": accepted (TERMEN orthogonal-matrices-gram-schmidt row).
- "eenheidsmatrix": it needs a bracket. The word appears in the heading "Als de kinetische matrix een veelvoud is van de eenheidsmatrix", in a Formula label (inside a bracket) and in a quiz choice, never in prose, so it never gets "(unit matrix)". As in earlier reviews (a term met only in a heading is named once in the section's prose), add it to the first sentence after the heading (finding 1). Note that the English here says "unit matrix", while the 18.06 pages bracket "eenheidsmatrix (identity matrix)": follow this page's English word.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Als de kinetische matrix een veelvoud is van de eenheidsmatrix", first sentence "De aantekeningen nemen eerst het eenvoudigste geval, …" | minor | "eenheidsmatrix" (unit matrix) never gets its English bracket: it is used only in the heading, a Formula label and a quiz choice. | "De aantekeningen nemen eerst het eenvoudigste geval, een veelvoud van de eenheidsmatrix (unit matrix): $T_{ij} = m\,\delta_{ij}$, bijvoorbeeld deeltjes met gelijke massa $m$ in cartesische coördinaten." |
| 2 | Flashcard 5 back "in de langzame eigentrilling bewegen de hoeken in de pas, …" | minor | TERMEN (8.03 row): "in step" is "in fase", never "in de pas". | "in de langzame eigentrilling bewegen de hoeken in fase, $(1, \\sqrt 2)$, in de snelle tegengesteld, $(1, -\\sqrt 2)$." |
| 3 | Section "Als de kinetische matrix een veelvoud …", "… met complexe constanten $C_\alpha$ die door de beginvoorwaarden (initial conditions) vastliggen; …" | minor | "set by" as "vastliggen door" is stiff; the 8.962 review row asks for "wordt bepaald door", never "ligt vast door". | "… met complexe constanten $C_\alpha$ die door de beginvoorwaarden (initial conditions) bepaald worden; …" |
| 4 | Intro, "… werkt het hoofdstuk met een willekeurige set gegeneraliseerde coördinaten …" | minor | "set" is an anglicism in running Dutch prose. | "… werkt het hoofdstuk met een willekeurig stel gegeneraliseerde coördinaten $q_1, \ldots, q_n$." |
| 5 | Intro, last sentence "(De bron is de getypte collegeaantekeningen van het vak, …" | minor | Singular verb with a plural predicate; the sibling 8.09 page writes "De bron zijn de getypte aantekeningen". | "(De bron zijn de getypte collegeaantekeningen van het vak, zonder video's; …" |
| 6 | Section "One frequency …" end, "Een afspraak voor de boekhouding in de rest van het hoofdstuk: …" | minor | Calque of "a bookkeeping rule"; reads oddly in Dutch. | "Een notatieafspraak voor de rest van het hoofdstuk: …" |
| 7 | Section "Als de kinetische matrix niet diagonaal is", last paragraph "Alles wat bekend is over reële symmetrische matrices gaat mee over, …" | minor | "gaat mee over" is not idiomatic for "carries over". | "Alles wat bekend is over reële symmetrische matrices geldt dan ook hier, als je "orthogonaal" leest als "orthogonaal met $\hat T$ als gewicht"." |
| 8 | Plot point labels "langzame trilling" / "snelle trilling" | minor | The body calls them "de langzame eigentrilling" / "de snelle eigentrilling" ("slow mode", "fast mode"); the labels drop "eigen-". Change only if the longer labels pass the label-layout check. | "langzame eigentrilling" / "snelle eigentrilling" |

Overall: a faithful and careful translation with no meaning, physics or number errors; every quiz choice stays right or wrong as in English, the proof steps (Hermitian conjugate, subtracting, the positive-definite argument and the bracketed note on the notes' "λ > 0" slip) are rendered exactly, and the worked example matches line by line. The new terms are sound and consistent with the sibling normal-coordinates page; the findings are one missing bracket (eenheidsmatrix), one binding term ("in fase") and a few stiff phrasings.

Note on the English page: no maths written as plain text in its titles, Formula labels, Step titles or caption (the caption already uses $…$; Plot curve and point labels are exempt).

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "De aantekeningen nemen eerst het eenvoudigste geval, een veelvoud van de eenheidsmatrix (unit matrix): $T_{ij} = m\,\delta_{ij}$, bijvoorbeeld deeltjes met gelijke massa $m$ in cartesische coördinaten." |
| 2 | Applied: flashcard 5 "bewegen de hoeken in fase". |
| 3 | Applied: "die door de beginvoorwaarden (initial conditions) bepaald worden". |
| 4 | Applied: "met een willekeurig stel gegeneraliseerde coördinaten". |
| 5 | Applied: "(De bron zijn de getypte collegeaantekeningen van het vak, ...". |
| 6 | Applied: "Een notatieafspraak voor de rest van het hoofdstuk: ...". |
| 7 | Applied: "Alles wat bekend is over reële symmetrische matrices geldt dan ook hier, als je ...". |
| 8 | Not applied: the orchestrator asked to keep the Plot point labels short ("langzame trilling" / "snelle trilling") so they fit on a phone. |

The English summary has no $…$ maths and is unchanged (nl:hash still prints 119af5acdd8a), so the Dutch summary and translatedFrom stay as they are.

parity.py: OK. spotcheck.py: no hits. status: draft.
