Reviewer: Opus. Pair: content/year-3/8.05/time-evolution-heisenberg-picture.mdx / content-nl/year-3/8.05/time-evolution-heisenberg-picture.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels, the three cases for $U$, the time-ordered exponential, the Heisenberg picture with its list of properties, the Heisenberg equation of motion, the oscillator, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "van rechts met $U$", "de integrand bij de bovengrens", "elke $\dot R$ schuift naar links", "de latere hamiltoniaan staat altijd links", "een opdracht die deze reeks betekent, geen operator", "Operatoren werken zo, van beide kanten, op operatoren", "dezelfde functie van verschillende argumenten is gelijk", "Alleen de kinetische term commuteert niet met $\hat x_H$". Pronouns are right (de operator, de toestand: hij/zijn; de evolutievergelijking: haar geadjungeerde; de tijdgeordende exponentiële functie: ze). The leadsTo is a plain string. parity.py: OK. spotcheck.py reports no hits.

Points the translator asked about:
- "legt hem op unieke wijze vast": "op unieke wijze" is fine and matches eigenvalues-inner-products and the 18.03 rule (uniqueness "de uniciteit", never "eenduidigheid"). The problem is "hem": its nearest masculine antecedent is "de operator op het begintijdstip" itself, so the sentence reads "the operator determines the operator". See finding 1.
- "equation of motion" bracket: in the body the term appears only in the heading "De Heisenbergbewegingsvergelijking", the Formula label, the Step title "(a) Bewegingsvergelijkingen" and the Formula label "Bewegingsvergelijkingen van de oscillator"; no prose sentence uses it. The Dutch 8.05 Lesson 6 page has a precedent for a bracket in a Formula label ("Dimensiestelling (rank–nullity)"). Put it in the label of the Heisenberg equation (finding 4); no bracket in the heading.
- "de Poissonhaakjes" is the plural of TERMEN's "het Poissonhaakje", so it follows the list; keep it.
- "de Heisenberghamiltoniaan" (and "Schrödingerhamiltoniaan", "Heisenbergoperator", "Heisenbergbeeld"): correct under decision 1 (one word, the name's capital); fine without an English bracket, as the parts are bracketed in the summary.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De vergelijking voor U: "Het is een stelsel vergelijkingen ..., dus de operator op het begintijdstip legt hem op unieke wijze vast" | minor | "hem" can only refer to "de operator" (het stelsel would be "het"), so the operator seems to determine itself; the English "it" is the solution $U(t, t_0)$. | "..., dus de operator op het begintijdstip legt de oplossing op unieke wijze vast" |
| 2 | Geval 1: "bereken je de afgeleide van de exponentiële functie alsof $H$ een getal is, en die levert $-iH/\hbar$ op" | minor | Says the derivative is $-iH/\hbar$; the English "brings down" means a factor $-iH/\hbar$ appears in front of the exponential. | "..., alsof $H$ een getal is, en daarbij komt er een factor $-iH/\hbar$ voor te staan" |
| 3 | Het Heisenbergbeeld, third bullet: "commuteert $U$ met ze en is $H_H = H_S$" | minor | "met ze" for things is colloquial; written Dutch uses the pronominal adverb. | "commuteert $U$ ermee en is $H_H = H_S$" |
| 4 | De Heisenbergbewegingsvergelijking, Formula label "Heisenbergbewegingsvergelijking" | minor | "equation of motion" never gets its English bracket on the page (no prose use in the body; headings and the quiz are not the place). | label="Heisenbergbewegingsvergelijking (Heisenberg equation of motion)", as the Lesson 6 label "Dimensiestelling (rank–nullity)" |
| 5 | Same section: "en de $U$'s maken van alles Heisenbergoperatoren" | minor | "van alles" also means "all sorts of things", so the clause reads "the U's make all sorts of Heisenberg operators". | "en de $U$'s maken van alle operatoren Heisenbergoperatoren" |
| 6 | Same section: "Verwachtingswaarden nemen in de toestanden op tijdstip 0 geeft ..." | minor | An infinitive phrase as subject is heavy and reads as a calque. | "Neem je verwachtingswaarden in de toestanden op tijdstip 0, dan krijg je $i\hbar\,\frac{d}{dt}\langle A\rangle = \langle[A, H]\rangle$, ..." |
| 7 | Uitgewerkt voorbeeld, Opgave: "en vind de totale hoek waarover de spin om $z$ draait" | minor | "vind" for "find" is a calque in a problem statement. | "en bepaal de totale hoek waarover de spin om $z$ draait" |

Note for the English page (plain-text maths): the summary writes its formulas as plain text (iħ dU/dt = H U, A_H(t) = U†A_S U, [x_H, p_H] = iħ ...), and the heading "The equation for U" has a plain U; the Dutch copies both, as it should.

Overall: an accurate translation with no meaning, physics, maths or number errors; the three cases for $U$, the Heisenberg operator and its equation of motion and the oscillator solution are all correctly put, and the terms match TERMEN and the reviewed 8.05 pages. The findings are small: an ambiguous "hem", a loose "levert ... op" for "brings down", the missing bracket for "equation of motion", and three phrasing points.

## Resolution (2026-12-04, by the translator)

1. Applied: "legt de oplossing op unieke wijze vast".
2. Applied: "en daarbij komt er een factor $-iH/\hbar$ voor te staan".
3. Applied: "commuteert $U$ ermee".
4. Applied: Formula label "Heisenbergbewegingsvergelijking (Heisenberg equation of motion)".
5. Applied: "maken van alle operatoren Heisenbergoperatoren".
6. Applied: "Neem je verwachtingswaarden in de toestanden op tijdstip 0, dan krijg je ...".
7. Applied: "en bepaal de totale hoek".

parity.py: OK. spotcheck.py: no hits. status: draft.
