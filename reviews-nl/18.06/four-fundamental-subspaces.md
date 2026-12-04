Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/four-fundamental-subspaces.mdx / content-nl/year-2/18.06/four-fundamental-subspaces.mdx.

Every sentence is there, in order, with the same meaning; the dimensions, bases, the Gauss–Jordan bookkeeping with $E$ and the matrix-space section are all correct. The quiz choices keep their order; the joke choice "Ze was in de eerdere colleges links blijven liggen" keeps the English pun on "left" very nicely. Terms follow TERMEN (de kolomruimte, de nulruimte, de rijruimte, de linkernulruimte, de eliminatie van Gauss en Jordan, de rijbewerking, de bovendriehoeksmatrix, de doorsnede) and the reviewed Lecture 11 page ("kleinewereldgrafen" in leadsTo matches matrix-spaces-rank-one). "de rijrang is gelijk aan de kolomrang" is good. Formula words ("en", "liggen in", "basis") are translated correctly. The spot check reported no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | College 9 verbeterd: "De rijen zeggen iets over de kolommen, en dit college maakt dat precies" | minor | "maakt dat precies" calques "makes precise". | "en dit college maakt dat nauwkeurig" or "en dit college werkt dat precies uit" |
| 2 | Hun dimensies: "In $\mathrm{R}^n$ tellen de dimensies op, $r + (n - r) = n$" | minor | "tellen … op" without "tot" reads as "add the dimensions"; the point is that they add up to $n$. | "In $\mathrm{R}^n$ zijn de dimensies samen $n$: $r + (n - r) = n$" |
| 3 | Hun dimensies: "uiteenvallen in $r$ pivotvariabelen en $n - r$ vrije variabelen (free variables; pagina 10)" | minor | First use of "pivotvariabelen" on the page has no English bracket, while its partner has one. | "in $r$ pivotvariabelen (pivot variables) en $n - r$ vrije variabelen (free variables; pagina 10)" |
| 4 | Bases, Rijruimte: "en trek 2 keer haar af van rij 1" | minor | Unusual word order; the pronoun comes before the adverbial. | "en trek haar 2 keer af van rij 1" |
| 5 | Linkernulruimte: "Strang laat dit zien aan het voorbeeld" | minor | "op/aan het voorbeeld" calques "on the example". | "Strang laat dit zien aan de hand van het voorbeeld" |

Overall: a clean, accurate translation with no meaning, maths or number errors and good Dutch throughout; the findings are small calques and one missing first-use bracket.

Note on the English page: no maths as plain text in titles, labels or captions.

## Resolution (2026-12-04, by the translator)

1. Applied: "en dit college werkt dat precies uit".
2. Applied in another wording: "In $\mathrm{R}^n$ is de som van de dimensies $r + (n - r) = n$, …". The suggested "zijn de dimensies samen $n$:" adds an inline $n$ that the English lacks, which parity.py rejects (no added maths).
3. Applied: "in $r$ pivotvariabelen (pivot variables) en $n - r$ vrije variabelen (free variables; pagina 10)".
4. Applied: "en trek haar 2 keer af van rij 1".
5. Applied: "Strang laat dit zien aan de hand van het voorbeeld".

Earlier in this run: orchestrator's term ruling "rijbewerking" (summary, flashcard, prose, label "Het voorbeeld herleid met rijbewerkingen", Step title, Samenvatting); "met $I$ als $m \times m$-matrix"; labels "$E$ voor het voorbeeld" and "… houd $E$ bij" follow the English fix; translatedFrom 538a40a69fd5.

parity.py: OK. spotcheck.py: no hits. status: draft.
