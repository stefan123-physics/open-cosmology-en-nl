Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/orthogonal-matrices-gram-schmidt.mdx / content-nl/year-2/18.06/orthogonal-matrices-gram-schmidt.mdx.

Points I was asked to judge:
- "normeren (normalizing)" / "genormeerd" (in `\text{}` of the first formula) / "normeert" (summary bullet): correct Dutch for normalising a vector, consistent with TERMEN "de genormeerde oplossingen" and "de normeringsconstante". The bracket is at the first prose use (the formula's `\text{genormeerd}` cannot carry one).
- "de overloop (overflow) / de onderloop (underflow)": acceptable. Many Dutch numerical texts keep "overflow" and "underflow", but "overloop" is an established Dutch computing word and the brackets make both clear; add the pair to TERMEN.md so later pages agree.
- "de methode van Gram-Schmidt": as TERMEN.md lists it (main list, `gram-schmidt`); consistent in title, headings, quiz, flashcards and summary. (It differs from STIJL's two-name form used for "de eliminatie van Gauss en Jordan", but the listed term is binding.)
- "het foutdeel $e$" (error part): good, and it matches "de fout" of the two previous lessons.
- "(orthogonal matrix; Strang zou liever …)": a term bracket merged with a bracketed aside, which the 18.06 rules do not allow (finding 1).
- Brackets checked from the top: orthogonaliteit, orthonormaal, loodrecht, numerieke lineaire algebra, overloop, onderloop, inproducten, orthogonale matrix, permutatiematrix, getransponeerde, rotatie, orthonormale basis, onafhankelijk, projectie, kolomruimte, symmetrisch, normaalvergelijkingen, driehoeksmatrix, eliminatie, normeren, bovendriehoeksmatrix: all at first body use.
- Spot check: "Normaalvergelijkingen met Q", "(a) A en B", "(a) C" mirror English labels and titles just changed to `$…$`; not findings.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Orthonormal vectors: "heet ze een **orthogonale matrix** (orthogonal matrix; Strang zou liever "orthonormale matrix" zeggen, maar de afspraak ligt vast, pagina's 3–4), en dan (pagina 4)" | minor | A term bracket merged with an aside (18.06 rule: no term bracket inside a bracketed aside; only a term-and-page bracket may combine). | "Alleen als ze vierkant is, heet ze een **orthogonale matrix** (orthogonal matrix). Strang zou liever "orthonormale matrix" zeggen, maar die afspraak ligt vast (pagina's 3–4). Dan geldt (pagina 4)" |
| 2 | Same section: "Dan verzamelt $Q^TQ$ alle inproducten (dot products), en geeft ze het best mogelijke antwoord" | minor | "ze" can be read as the dot products (plural) instead of the matrix $Q^TQ$. | "Dan verzamelt $Q^TQ$ alle inproducten (dot products), en dat geeft het best mogelijke antwoord" |
| 3 | Examples: "De matrix van het type rotatie (rotation; pagina 5)" | minor | "van het type rotatie" is stiff; a compound reads naturally. | "De matrix van het rotatietype (rotation; pagina 5)" |
| 4 | Gram-Schmidt: "Haal voor $B$ van $b$ zijn projectie op $A$ af" | minor | The rest of the page and the summary say "aftrekken"; "afhalen" is informal and less exact for subtracting a vector. | "Trek voor $B$ van $b$ zijn projectie op $A$ af" |

Overall: an accurate and readable translation with no meaning, maths or number errors; the bracketed additions (Hadamard sizes "not from the lecture", the completed $R$, the transcript spellings "Adhemar" and "Graham") say exactly what the English says, and "sizes" is rightly "ordes" (TERMEN "van orde n"). The findings are one merged term-and-aside bracket, one ambiguous "ze", and two small wording points.

Note on the English page: none left; the plain labels and titles the spot check names were already changed to `$…$` in English.

## Resolution (2026-12-04, by the translator)

1. Applied: the term bracket and the aside are split: "heet ze een **orthogonale matrix** (orthogonal matrix). Strang zou liever "orthonormale matrix" zeggen, maar die afspraak ligt vast (pagina's 3–4). Dan geldt (pagina 4)".
2. Applied: "en dat geeft het best mogelijke antwoord".
3. Applied: "De matrix van het rotatietype (rotation; pagina 5)".
4. Applied: "Trek voor $B$ van $b$ zijn projectie op $A$ af".

Orchestrator's change: "Normaalvergelijkingen met $Q$", Step titles "(a) $A$ en $B$" and "(a) $C$". translatedFrom refreshed (6bf23e2d2238).

parity.py: OK. spotcheck.py: no hits. status: draft.
