Reviewer: Opus. Pair: content/year-2/18.03/predator-prey-volterra.mdx / content-nl/year-2/18.03/predator-prey-volterra.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards), every heading, the six Formula labels, the Plot labels and caption, the worked example and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way. parity.py: OK; spotcheck.py: no hits. The English labels "Eliminating $t$" and "Linearization at $(1, 1)$", Step title "(b) Eliminate $t$" and the caption ($u e^{-u}$, $1/e$, $u = 1$, $h(x, y) = x e^{-x} \cdot y e^{-y}$, $(1, 1)$) are correct TeX and mean the same as before; the Dutch copies them unchanged.

Points the orchestrator asked about:
- "het roofdier-prooimodel" (and "Roofdier-prooistelsel"): correct Dutch, hyphen right for the coordinated compound.
- "de behouden grootheid": the usual term, consistent with earlier pages (31 uses).
- "het spoor-determinantdiagram": consistent with the earlier 18.03 pages; "diagram" for "picture" is right.
- "met tempo $k$", "het vistempo $k = 1$": accepted under this run's rule; $k$ is a fraction removed per unit time, a 1/time constant, and it matches "het jachttempo".
- "sharx" and "yumfish" kept in English, in quotes: right; they are the lecturer's puns, names as in the decision on names in problems.
- "in mijn einde is mijn begin": the established Dutch rendering of Eliot's line (and of Mary Stuart's motto); good.
- "hoogtelijnen" for contour curves: consistent with 18.02 and the term extract.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "Vissen met tempo k verschuift"; heading "Vissen: het principe van Volterra"; "Vissen **verlaagt** ..."; Step "(c) Vissen"; summary bullet 4 | minor | On a page full of "voedselvissen", the verb noun "Vissen" is first read as the plural "fish". The Formula label already says "Met visvangst". | "De visvangst met tempo k verschuift ...", heading "Visvangst: het principe van Volterra", "Visvangst **verlaagt het aantal haaien** ...", Step "(c) Visvangst", bullet "Visvangst met tempo $k$ verschuift ..." |
| 2 | Quiz 3, "Als je beide soorten bevist met tempo $k$" | minor | "bevissen" takes a water as object ("een meer bevissen"), not a species. | "Als je op beide soorten vist met tempo $k$, ..." |
| 3 | Opening paragraph, "drie dingen ... die je over niet-lineaire stelsels moet weten" | minor | "worth knowing" is weaker than "moet weten". | "drie dingen ... die het weten waard zijn over niet-lineaire stelsels" |
| 4 | Een probleem: een grensgeval, heading and body | minor | "grensgeval (borderline case)" never gets its bracket; earlier pages write "grensgevallen (borderline cases)". | In the body, first use: "liggen de centra op één enkele lijn, een grensgeval (borderline case): de grens tussen ..." or add the bracket at the heading's first body use. |
| 5 | Het interessante punt, "Om schrijfwerk te sparen, neem" | minor | "sparen" is to save up; saving effort is "besparen"; inversion after the clause. | "Om schrijfwerk te besparen, neem je $a = b = c = d = 1$:" |
| 6 | After the Plot, "de vissen groeien op die van hen" | minor | Stiff. | "de vissen groeien op de hunne" |
| 7 | After the Plot, "Veel haaien eten de vissen op" | minor | "eat the fish down" means they reduce them, not eat them all. | "Veel haaien dunnen de vissen uit" |
| 8 | Visvangst section, "zoals het college haar vertelt ... Het doodde ook de vissen ... en net als het oogsten van beide verschoof het het evenwicht" | minor | "een toepassing vertellen" is odd; "het het" stumbles; "beide" needs its noun. | "zoals het college het vertelt (pagina 5): ... Het DDT doodde ook de vissen, die op de larven jagen, en net als het oogsten van beide soorten verschoof dat het evenwicht naar meer muggen en minder vissen" |
| 9 | Caption, "de behouden grootheid van Volterra" | minor | First use on the page; the bracket comes only in the worked example. | "de behouden grootheid (conserved quantity) van Volterra", and drop the later bracket |

Overall: a faithful translation with no meaning, physics, maths or number errors; the critical-point analysis, the borderline-case argument and Volterra's principle all read correctly. The findings are the ambiguous verb noun "Vissen", a misused "bevissen", two late or missing brackets and some style points.

Note on the English page: the point label "max 1/e", the curve label "u e^(−u)" and the yLabel are plain text; the yLabel must stay plain (axis labels are drawn by the plotting library), and point and curve labels on a Plot are drawn the same way, so I do not count them as findings; the orchestrator may want to check whether Plot point labels accept `$...$`.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (orchestrator decision "de visvangst" for the noun): summary "De visvangst met tempo k verschuift ...", heading "Visvangst: het principe van Volterra", "Visvangst **verlaagt het aantal haaien** ...", Step "(c) Visvangst", summary bullet "Visvangst met tempo $k$ verschuift ...". |
| 2 | Applied (orchestrator decision "op een soort vissen"): "Als je op beide soorten vist met tempo $k$, ...". |
| 3 | Applied: "drie dingen laat zien die het weten waard zijn over niet-lineaire stelsels". |
| 4 | Applied (orchestrator decision "het grensgeval"): "liggen de centra op één enkele lijn, een grensgeval (borderline case): de grens tussen ...". |
| 5 | Applied: "Om schrijfwerk te besparen, neem je $a = b = c = d = 1$:". |
| 6 | Applied: "de vissen groeien op de hunne". |
| 7 | Applied: "Veel haaien dunnen de vissen uit". |
| 8 | Applied: "zoals het college het vertelt (pagina 5)", "Het DDT doodde ook de vissen, ... en net als het oogsten van beide soorten verschoof dat het evenwicht ...". |
| 9 | Applied: "de behouden grootheid (conserved quantity) van Volterra" in the caption; I removed the bracket from the worked example. |

The Plot curve and point labels are unchanged, as the orchestrator decided. I kept the English label fixes and translatedFrom "e7130cbe9bfd". parity.py: OK. spotcheck.py: no hits. status: draft.
