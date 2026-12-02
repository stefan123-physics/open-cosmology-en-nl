Reviewer: Opus. Pair: content/year-1/8.02/magnetic-dipoles.mdx / content-nl/year-1/8.02/magnetic-dipoles.mdx.

What I checked: frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, two leadsTo lines), the opening, every section, the Formula labels, the worked example with its four steps, and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth ("aangetrokken"; "een krachtmoment ... en geen resulterende kracht"; "$0.2$ A m²"). Physics wording is right: "even grote, tegengestelde krachten $IaB$", "de krachten grijpen aan op tegenover elkaar liggende zijden", "verplaatst zich niet als geheel", "De kracht is min de verandering van de energie met de plaats", "wordt naar het **sterkere** veld getrokken", "met de zuidpool van de dipool op het noordelijk halfrond, zodat die de noordpolen van kompasnaalden aantrekt" (the magnetic-fields fix carried over), "(naast elkaar stoten evenwijdige dipolen elkaar af)". Maths untouched; "0,5 A", "0,2 T" in prose; "met de eenheid A m²" follows the term extract ("is in volt" → "heeft de eenheid volt"); no em dashes, no abbreviations.

The translator's choices: "de oppervlaktevector (area vector)" is the standard Dutch term and is used consistently in summary, body and flashcard: good. "homogeen (uniform)" at the first body use, "inhomogeen" in heading, summary and flashcard, as in electric-dipoles. "de diamagnetische stof" for "a diamagnet" (leadsTo) is natural Dutch and matches ampere-law. "het impulsmoment (angular momentum)", "de arbeid (work)", "de resulterende kracht (net force)" (decision 18), "de spoel (coil)", "windingen (turns)", "de kompasnaald (compass needle)", "uit het papier / het papier in" are right. The right-hand rule in the flashcard follows the term extract ("buig de vingers van je rechterhand ..., dan wijst je duim ..."). Pronouns: the translator avoids a pronoun for de naald ("trekt de naald in de richting van het veld") and de spoel ("het magnetisch moment van de spoel", "om de spoel ... te draaien"), which is clean; "de stroomlus ... Wat voelt hij?", "een kleine magneet met zijn moment", "de oppervlaktevector ... zijn", "Ze is het laagst" (de energie) are right. "(labiel)" is the correct Dutch school word for an unstable equilibrium.

spotcheck.py: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Krachtmoment op een stroomlus, second paragraph: "loodrecht op de lus en met zijn zin volgens de rechterhandregel" | minor | "de zin" of a vector is Belgian or old-fashioned usage; in the Netherlands it is "de richting" or "de oriëntatie" (no other Dutch page uses "zin"). | "loodrecht op de lus en met zijn richting volgens de rechterhandregel (right-hand rule; vingers langs de stroom)" |
| 2 | Energie, "Ze is het laagst, ... (stabiel), en het hoogst, ... (labiel; pagina 9)" | minor | First use on the page of stable / unstable without the English bracket; electric-dipoles brackets the same words ("stabiel evenwicht, stable equilibrium"). | "... als $\vec\mu$ langs $\vec B$ wijst (stabiel, stable), en het hoogst, $+\mu B$, als de dipool er tegenin wijst (labiel, unstable; pagina 9)." |
| 3 | Kracht in een inhomogeen veld, "Het verschil is dat hun velden **niet homogeen** (non-uniform) zijn." | minor | The bracket sits on "niet homogeen", while the page's term (heading, summary, flashcard) and electric-dipoles' bracketed term is "inhomogeen". Bracketing the term itself is clearer. | "Het verschil is dat hun velden **inhomogeen** (non-uniform) zijn." |
| 4 | Het veld van een dipool, "Op de as geeft dit de afname als $1/z^3$ van het veld van een ring." | minor | "de afname als $1/z^3$ van het veld" is a calque with awkward word order (cf. "toeneemt als sin θ", magnetic-fields finding 6). | "Op de as geeft dit de $1/z^3$-afname van het veld van een ring." |
| 5 | Krachtmoment op een stroomlus, third paragraph: "Een naald die uit die richting wordt gestoten, slingert heen en weer" | minor | "uit die richting gestoten" is a literal "knocked out of line"; Dutch says a needle is pushed out of its position. | "Een naald die uit die stand wordt geduwd, slingert heen en weer om de richting van het veld." |

Overall: a faithful and physically correct translation with no errors. The key terms ("de oppervlaktevector", "homogeen / inhomogeen", "de diamagnetische stof", "het impulsmoment", "labiel") are right and agree with TERMEN.md, electric-dipoles and magnetic-fields, and the pronoun avoidance for de naald and de spoel reads naturally. The findings are small: "zin" for the sense of a vector, the missing English brackets for stabiel / labiel, the bracket on "niet homogeen" instead of "inhomogeen", and two literal phrasings.

## Resolution (2026-12-02, by the translator)

All 5 findings applied:
1. Now reads "loodrecht op de lus en met zijn richting volgens de rechterhandregel (right-hand rule; vingers langs de stroom)".
2. Now reads "(stabiel, stable)" and "(labiel, unstable; pagina 9)".
3. Now reads "Het verschil is dat hun velden **inhomogeen** (non-uniform) zijn."
4. Now reads "Op de as geeft dit de $1/z^3$-afname van het veld van een ring."
5. Now reads "Een naald die uit die stand wordt geduwd, slingert heen en weer om de richting van het veld."

parity.py: OK. spotcheck.py: no hits. Status stays draft.
