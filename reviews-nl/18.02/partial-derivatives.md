Reviewer: Opus. Pair: content/year-1/18.02/partial-derivatives.mdx / content-nl/year-1/18.02/partial-derivatives.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, two leadsTo lines), every heading, the three Formula labels, both Plots (curve and point labels, captions), the worked example, the cosmology Callout and the summary. Meaning, order and maths match the English. The quiz choices keep the English order and stay right or wrong in the same way. The terms follow TERMEN.md: "de hoogtelijnenkaart (contour plot)" (main list "contour map", and TERMEN.md's "de hoogtelijnen" for contour lines), "de niveaulijn (level curve)", "de partiële afgeleide (partial derivative)", "de gradiënt (gradient)", "de grafiek (graph)", "het zadelpunt (saddle point)", "de helling (slope)", "de raaklijn (tangent line)", "de kosmische achtergrondstraling (cosmic microwave background)", "de parabool met de opening naar beneden" (TERMEN.md 2026-12-02), "Analyse (calculus)". Pronouns are right: "haar grafiek", "haar niveaulijnen" (de functie), "Om haar met de hand te tekenen … snijd je haar door", "is ze een lijn" (de grafiek), "ze tekent" (de kaart), "haar raaklijn" (de kromme, de doorsnede), "Ze is de helling" (de partiële afgeleide). The Plot label "doorsnede y = 0,5" has a decimal comma, right for display text outside TeX.

Spot-check script: two hits, both not translation findings. Line 79, the label "Partiële afgeleide naar x", and line 107, the Step title "(b) Verander alleen x", have plain-text maths, but so do the English "Partial derivative in x" and "(b) Change only x". When the English is fixed, both Dutch texts should follow ("Partiële afgeleide naar $x$", "(b) Verander alleen $x$").

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "bestudeert **functies van meer variabelen** (functions of several variables) en hun afgeleiden" | minor | First use of "afgeleide" (derivative) on the page, no bracket; the 18.01 pages bracket it. | "… en hun afgeleiden (derivatives)" |
| 2 | Partiële afgeleiden, first paragraph: "de limiet van $\Delta f/\Delta x$" | minor | First use of "limiet" (limit), no bracket. | "de limiet (limit) van $\Delta f/\Delta x$" |
| 3 | Partiële afgeleiden: "**Meetkundig** snijdt het vastzetten van $y = y_0$ de grafiek door … De doorsnede is een kromme" | minor | The sentence is heavy (inversion after a bold adverb, nominalised "het vastzetten"), and "kromme" (curve) has no bracket at its first use. | "**Meetkundig:** als je $y = y_0$ vastzet, snijd je de grafiek door met een verticaal vlak evenwijdig aan het $xz$-vlak. De doorsnede is een kromme (curve), en …" |
| 4 | De grafiek: "snijd je haar door met coördinaatvlakken (coordinate planes) (pagina 1; aantekeningen, pagina 1)" | minor | Two bracket pairs in a row (flagged before in parametric-equations). | "Om haar met de hand te tekenen, snijd je haar door met coördinaatvlakken (coordinate planes), pagina 1; aantekeningen, pagina 1." or move the reference to the end of the next sentence |
| 5 | De grafiek, last paragraph: "een parabool met de opening naar boven in het $yz$-vlak en een met de opening naar beneden" | minor | "een" here means "one"; without the accents it reads as the article. | "… en één met de opening naar beneden in het $xz$-vlak" |
| 6 | Hoogtelijnenkaarten, second bullet: "het niveau $1$ is het ene punt in de oorsprong" | minor | "het ene punt" is unidiomatic for "the single point". | "het niveau $1$ is alleen het punt in de oorsprong" |
| 7 | Veranderingen aflezen: "Als je op de kaart van oost naar west beweegt, verandert $x$; van noord naar zuid verandert $y$." | minor | The English "east–west" means along that direction either way; "van oost naar west" names one direction only (and moving that way decreases $x$). | "Als je op de kaart in oost-westrichting beweegt, verandert $x$; in noord-zuidrichting verandert $y$." |
| 8 | Functies van twee variabelen, end: "maar de gereedschappen, zoals de partiële afgeleiden … werken in elk aantal hetzelfde" | minor | "gereedschappen" is not the usual word for mathematical tools, and "in elk aantal" lacks its noun. | "maar de hulpmiddelen, zoals de partiële afgeleiden (partial derivatives) en de gradiënt (gradient), werken hetzelfde bij elk aantal variabelen" |
| 9 | Functies van twee variabelen: "$\sqrt y$ vraagt $y \ge 0$, $1/(x + y)$ vraagt $x + y \ne 0$" | minor | "vraagt" for "needs" is weak. | "$\sqrt y$ vereist $y \ge 0$, $1/(x + y)$ vereist $x + y \ne 0$" |
| 10 | Partiële afgeleiden: "met $x$ vast en $y$ veranderend" | minor | Participle construction calques the English. | "met $x$ vast terwijl $y$ verandert" |
| 11 | Partiële afgeleiden: "**Om te berekenen** behandel je $y$ als een constante" | minor | "berekenen" needs an object. | "**Om ze te berekenen** behandel je $y$ als een constante" |
| 12 | Uitgewerkt voorbeeld, step (c): "en als $y$ toeneemt, stijgt ze ook" | minor | "ze" can be read as referring to $y$, the nearest subject. | "en als $y$ toeneemt, stijgt $f$ ook" |
| 13 | Callout: "het spectrum staat op de pagina [het spectrum van de CMB]" | minor | The abbreviation "CMB" (English) appears without being introduced on the Dutch page; the English reader can expand it, the Dutch reader cannot. | First sentence: "De temperatuur van de kosmische achtergrondstraling (cosmic microwave background, CMB) hangt af …" |

Overall: a faithful translation with no meaning, maths or number errors; the contour-map terms are used consistently ("hoogtelijnenkaart", "niveaulijn", "doorsnede") and the pronouns are right. The findings are style: three missing English brackets (afgeleide, limiet, kromme), one double bracket, an unintroduced "CMB", a direction nuance in "van oost naar west", and a handful of stiff phrasings ("het ene punt", "gereedschappen", "Om te berekenen", "y veranderend").

## Resolution (2026-12-02, by the reviewer, because the translator's session had ended)

All thirteen findings applied:
1. "en hun afgeleiden (derivatives; transcript, pagina 1)". Merged with the page reference so that there are no two brackets in a row.
2. "de limiet (limit) van $\Delta f/\Delta x$".
3. "**Meetkundig:** als je $y = y_0$ vastzet, snijd je de grafiek door met een verticaal vlak evenwijdig aan het $xz$-vlak. De doorsnede is een kromme (curve), en …".
4. "coördinaatvlakken (coordinate planes; pagina 1; aantekeningen, pagina 1)".
5. "en één met de opening naar beneden in het $xz$-vlak".
6. "het niveau $1$ is alleen het punt in de oorsprong".
7. "Als je op de kaart in oost-westrichting beweegt, verandert $x$; in noord-zuidrichting verandert $y$."
8. "maar de hulpmiddelen, zoals … werken hetzelfde bij elk aantal variabelen".
9. "$\sqrt y$ vereist $y \ge 0$, $1/(x + y)$ vereist $x + y \ne 0$".
10. "met $x$ vast terwijl $y$ verandert".
11. "**Om ze te berekenen** behandel je …".
12. Applied in a changed form: "en als $y$ toeneemt, stijgt de functie ook". The suggested "stijgt $f$ ook" added an inline formula that the English sentence does not have ("raises it too"), so parity.py failed.
13. "De temperatuur van de kosmische achtergrondstraling (cosmic microwave background, CMB) hangt af …".

Not changed: the label "Partiële afgeleide naar x" and the Step title "(b) Verander alleen x". Their plain-text maths matches the English ("Partial derivative in x", "(b) Change only x"), and they should follow when the English is fixed.

parity.py: OK. spotcheck.py: two hits, the label and the Step title above.
