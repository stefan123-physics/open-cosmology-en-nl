Reviewer: Opus. Pair: content/year-3/8.044/functions-of-a-random-variable.mdx / content-nl/year-3/8.044/functions-of-a-random-variable.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the seven Formula labels, the Plot caption, the three slide examples, the cosmology Callout, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. Stand-alone `\text{}` words are translated (`\text{prob}` to `\text{kans}`, `\int_{\text{region}}` to `\int_{\text{gebied}}` in flashcard 1; the latter is an integration domain written as a word, not a symbol label, so translating it is right). Numbers in prose are in Dutch notation ("0,24", "2,7 K"); numbers inside maths are untouched. Pronouns are right: "de methode ... haar", "de integraal ... haar grenzen", "de kansdichtheid ... ze", "de oscillator ... hij", "de achtergrondstraling ... haar spectrum ... zijn piek".

New 8.044 terms, judged against what a Dutch physics student knows:
- "de stochastische variabele (random variable)": the standard term in Dutch probability courses (alongside "de stochast"); good.
- "de kansdichtheid (probability density)": standard; good.
- "de cumulatieve verdeling (cumulative distribution)": understood by every student; Dutch textbooks more often say "de (cumulatieve) verdelingsfunctie", which TERMEN.md lists as the alternative. Acceptable.
- "de variantie (variance)", "de standaardafwijking (standard deviation)": standard; good.
- "Gaussisch, de Gaussische verdeling": as the orchestrator's term choice and earlier pages ("de Gaussische puls"); a Dutch student also knows "de normale verdeling", but "Gaussisch" is what physicists say. Good.
- "de variabelentransformatie (change of variables)": standard; good.
- "de omkeerpunten (turning points)", "de eenheidsschijf (unit disk)", "de poolhoek", "het azimut", "desorberend": good.
- "uniform verdeeld": standard Dutch for uniformly distributed; good.

Spot-check script: one hit, line 31 ("de snelheid van een atoom ... zijn kinetische energie"): "zijn" refers to "het atoom", so it is right. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 2, explanation: "gelijk verdeelde waarden van $E$ geven waarden van $I$ ..." | error | English "equally spaced values of $E$" (a grid of values) became "gelijk verdeelde waarden", which in a probability text reads as "uniformly distributed values" ("gelijkverdeling" is a Dutch name for the uniform distribution). That contradicts the Gaussian field of the same question. | "op gelijke afstanden liggende waarden van $E$ geven waarden van $I$ die zich bij kleine $I$ ophopen, en kleine velden zijn waarschijnlijk." |
| 2 | De voorbeelden van de dia's, desorbing atom: "Een atoom dat een oppervlak verlaat, heeft een onafhankelijke snelheid, poolhoek (polar angle) en azimut (azimuth)" | minor | "een onafhankelijke snelheid, poolhoek en azimut" reads as if only the speed is independent, or independent of something unnamed; the English means the three are independent of each other. | "Bij een atoom dat een oppervlak verlaat, zijn de grootte van de snelheid, de poolhoek (polar angle) en het azimut (azimuth) onafhankelijk, met ..." |
| 3 | Formula label "Normale snelheid van een desorberend atoom" | minor | "normale snelheid" reads as "ordinary speed" in Dutch; the English means the velocity along the normal. | "Snelheid langs de normaal van een desorberend atoom" |
| 4 | De voorbeelden van de dia's: "Bij lange golflengten valt ze af als $(\lambda/\lambda_0)^{-3}$" | minor | "afvallen als" is a calque of "falls as" ("afvallen" means to drop out or lose weight). | "Bij lange golflengten neemt ze af als $(\lambda/\lambda_0)^{-3}$, bij korte als ..." |
| 5 | Summary (frontmatter), caption, formula label "Positie van een oscillator met toevallige fase" | minor | "positie" for "position"; the term extract (High School pilot) has "de plaats". "Positie" is common at university, but the list is binding. | "de plaats van een oscillator met onbekende fase"; label "Plaats van een oscillator met toevallige fase"; caption "De kansdichtheid van de plaats van een oscillator ..." |
| 6 | De methode: "de grenzen en de integrand (integrand)" | minor | Bracket with the identical English word; STIJL §2 says no bracket when the words are the same. | "de grenzen en de integrand van de variabele afhangen" |
| 7 | Summary (frontmatter): "Als x toevallig is" | minor | "toevallig" for "random" is everyday Dutch ("by chance"); in this course "random" is "stochastisch". | "Als x een stochastische variabele is, dan is elke functie f(x) dat ook, ..." |

The translation is faithful and reads well at third-year level; the new probability terms are the standard Dutch ones and are used consistently. The one meaning slip is in a quiz explanation (#1), where "gelijk verdeeld" brings in the uniform distribution; the other points are wording and consistency.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (error): "op gelijke afstanden liggende waarden van $E$" in quiz 2's explanation. |
| 2 | Applied: "Bij een atoom dat een oppervlak verlaat, zijn de grootte van de snelheid, de poolhoek (polar angle) en het azimut (azimuth) onafhankelijk, met ...". |
| 3 | Applied: label "Snelheid langs de normaal van een desorberend atoom". |
| 4 | Applied: "neemt ze af als". |
| 5 | Applied: "plaats" in the summary, the Formula label and the Plot caption. |
| 6 | Applied: bracket "(integrand)" removed. |
| 7 | Applied: "Als x een stochastische variabele is, ...". |

New binding rule (mean = "het gemiddelde"): already so on this page; no change needed.

parity.py: OK. spotcheck.py: 1 hit, a false positive ("zijn kinetische energie" refers to "het atoom"). status: draft.
