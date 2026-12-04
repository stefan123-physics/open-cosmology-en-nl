Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/graphs-networks-incidence-matrices.mdx / content-nl/year-2/18.06/graphs-networks-incidence-matrices.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the eight Formula labels (the free-standing `\text{loops}`, `\text{edges}`, `\text{nodes}` correctly became "lussen", "kanten", "knopen"), the incidence matrix, potentials and grounding, Kirchhoff's current law and loop currents, trees, Euler's formula, the framework $A^TCAx = f$, the worked example and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. The English aside after "Euler's formula holds for every connected graph" became its own bracketed sentence after the main clause, so the term bracket "(connected graph)" does not sit inside an aside: right, and nothing is lost. The closing note on $E$, $F$ and the minus sign is complete. Pronouns: "de kant ... ze aankomt", "de knoop ... zijn potentiaal, zijn kolom" (de knoop is masculine, so "zijn" is fine), "$A^T$ ... haar nulruimte", "de stroomwet ... haar oplossingen", "$A^TA$ ... Ze is altijd symmetrisch"; all right. spotcheck.py: no hits.

Points I was asked to judge:
- "de samenhangende graaf (connected graph)": the standard Dutch graph-theory term; good, and bracketed at its first prose use.
- "de geleidingswaarden (conductances)": understandable and not wrong, but not the usual school word: Dutch physics (Binas, VWO) calls $G = 1/R$ "de geleidbaarheid" (unit siemens). TERMEN already gives "de geleidbaarheid" to conductivity, so a choice is needed for the list (see the report); no finding on the page until the list decides.
- "de stroombron (current source)": correct and standard.
- "ijl (sparse)": correct; "een ijle matrix" is the usual Dutch numerical-mathematics term (TERMEN main list), bracketed at first use.
- Graph and Kirchhoff terms against 8.02: 8.02 uses "de lus (loop)" for a circuit loop (17 times) and "het knooppunt (junction)" for a circuit junction; this page uses "de lus" too, and "de knoop" for a graph node, which is the graph-theory word and fits "knopen en kanten". "de kant" (TERMEN, decided for 18.06), "de boom (tree)", "de stroomwet van Kirchhoff (Kirchhoff's current law)" (TERMEN main list), "de wet van Ohm" all match. In pure graph theory "een lus" can mean an edge from a node to itself (a cycle is "een kring" or "een cykel"), but for this electrical reading and for consistency with 8.02 "lus" is the better choice. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | First prose uses without their bracket: "haar nulruimte heeft dimensie" (De linkernulruimte), "De rijruimte van $A$ heeft dimensie 3", "de pivotkolommen zijn 1, 2 en 4", "het rechterlid wordt dan het aantal stukken" (Euler), "een behoudswet", "een onbepaalde integraal" | minor | Subject terms with no English bracket anywhere on the page (STIJL §2). | "haar nulruimte (nullspace)", "De rijruimte (row space) van $A$", "de pivotkolommen (pivot columns)", "het rechterlid (right-hand side)", "een behoudswet (conservation law)", "een onbepaalde integraal (indefinite integral)" |
| 2 | Summary: "rij k heeft −1 bij de knoop die kant k verlaat en +1 bij de knoop waar ze binnenkomt" | minor | "de knoop die kant k verlaat" can be read with "de knoop" as subject (the node that leaves edge k). | "rij k heeft −1 bij de knoop waar kant k vertrekt en +1 bij de knoop waar ze aankomt" (as in the body) |
| 3 | "Kant 1, 2 en 3 vormen een **lus**"; "dus **kant 1, 2 en 4** geven"; summary "(hier kant 1, 2 en 4)" | minor | A singular noun with three numbers and a plural verb reads awkwardly. | "De kanten 1, 2 en 3 vormen een **lus**"; "dus **de kanten 1, 2 en 4** geven"; "(hier de kanten 1, 2 en 4)" |
| 4 | Euler: "punten, lijnen en oppervlakken, met dimensie 0, 1 en 2" | minor | "oppervlakken" are surfaces; the 2-dimensional pieces of a plane graph are its faces, "vlakken" in Dutch (Euler: hoekpunten, ribben, vlakken). | "punten, lijnen en vlakken, met dimensie 0, 1 en 2" |
| 5 | Intro: "scheikundigen bijvoorbeeld herleiden met rijbewerkingen matrices die reacties beschrijven" | minor | Word order: the object comes after a long adverbial and the subject is split from its verb. | "scheikundigen passen bijvoorbeeld rijbewerkingen toe op matrices die reacties beschrijven" |
| 6 | Intro: "Dit college neemt het belangrijkste model van de toegepaste wiskunde" | minor | "neemt" calques "takes". | "Dit college behandelt het belangrijkste model van de toegepaste wiskunde" |
| 7 | De nulruimte: "of zoals een onbepaalde integraal een $+C$ meedraagt" | minor | "meedraagt" calques "carries". | "of zoals een onbepaalde integraal (indefinite integral) een $+C$ bevat" |
| 8 | Basic equation: "De drie stappen combineren (pagina's 22–23):" | minor | Intransitive "combineren" calques "combine". | "Samen geven de drie stappen (pagina's 22–23):" |
| 9 | Worked example (a): "met stroom $y = (1, 1, 1, 1)$ helemaal rond" | minor | Clipped calque of "all the way round". | "met een stroom $y = (1, 1, 1, 1)$ die de hele lus rondgaat" |

Overall: an accurate translation with no meaning, physics or maths errors; the electrical model (potentials, grounding, Ohm, Kirchhoff, current sources) is rendered correctly, and the quiz and flashcards say what the English says. The terms fit 8.02 and TERMEN. The findings are missing brackets for six subject terms, an ambiguous relative clause in the summary, "oppervlakken" for faces, and a few calques.

Note on the English page: no maths as plain text in its titles, labels or captions.

## Resolution (2026-12-04, by the translator)

1. Applied: brackets added at first use: "nulruimte (nullspace)", "rijruimte (row space)", "pivotkolommen (pivot columns)", "rechterlid (right-hand side)", "behoudswet (conservation law)", "onbepaalde integraal (indefinite integral)".
2. Applied: summary "bij de knoop waar kant k vertrekt en +1 bij de knoop waar ze aankomt".
3. Applied: "De kanten 1, 2 en 3", "de kanten 1, 2 en 4" (body and summary).
4. Applied: "punten, lijnen en vlakken".
5. Applied: "scheikundigen passen bijvoorbeeld rijbewerkingen toe op matrices die reacties beschrijven".
6. Applied: "Dit college behandelt".
7. Applied: "een onbepaalde integraal (indefinite integral) een $+C$ bevat".
8. Applied: "Samen geven de drie stappen (pagina's 22–23):".
9. Applied: "met een stroom $y = (1, 1, 1, 1)$ die de hele lus rondgaat".
"de geleidingswaarden (conductances)" kept, as the orchestrator asked (the owner decides the term later). The English page did not change; translatedFrom stays "77a840908327".

parity.py: OK. spotcheck.py: no hits. status: draft.
