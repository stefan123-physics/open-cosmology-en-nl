Reviewer: Opus. Pair: content/year-2/18.03/eulers-method.mdx / content-nl/year-2/18.03/eulers-method.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the six Formula labels, the table (decimal commas in the plain cells, maths untouched), the convexity argument, the error section, Heun and Runge–Kutta with Mattuck's bracketed slip about "four halvings", the Plot labels and caption, the pitfall and the worked example. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way; numbers in prose are in Dutch notation ("0,47", "0,28", "een factor 1,7", "2,64"). Terms: "het beginwaardeprobleem (initial value problem)", "de methode van Euler (Euler's method)", "de methode van Heun (Heun's method)", "de singulariteit (singularity)", "de kettingregel (chain rule)", "het scheiden van variabelen (separation of variables)" all match the term extract and 18.01.

The translator's new terms:
- "de gebroken lijn (broken line)": the usual Dutch for a polygonal path. Accepted.
- "verbeterde Euler (improved Euler)", "gemodificeerde Euler (modified Euler)": both used in Dutch numerical-methods courses as names of Heun's method. Accepted.
- "Runge–Kutta van de tweede/vierde orde": natural Dutch for RK2/RK4; together with "de methode van Runge en Kutta" in the summary this fits TERMEN (which lists "de methode van Runge-Kutta" as alternative). Accepted.
- "de Eulerstap": correct compound (STIJL §2, one word with the name's capital). Accepted.
- "naar oneindig gaan" for "blow up": correct and clear. Accepted.

Spot-check script: one hit, the WorkedExample title "Euler en Heun bij y′ = y" (maths as plain text). The English title "Euler and Heun on y′ = y" has the same form (see the note at the end).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Te hoog of te laag?: "bij een **concave** (concave) kromme" | minor | The bracket repeats the identical spelling; STIJL §2: no bracket when Dutch and English are the same. | "bij een **concave** kromme" |
| 2 | Betere methoden: "zet de Eulerstap naar een tijdelijk punt" | minor | Calque of "take the Euler step"; "een stap zetten naar" is walking language. | "doe een Eulerstap naar een tijdelijk punt $\tilde y_{n+1}$" |
| 3 | Betere methoden: "is het berekenen van $f$, dat in de praktijk een lange formule kan zijn: Euler berekent haar" | minor | "dat" and "haar" point to the same $f$ with different genders; "dat" reads as referring to "het berekenen". | "is het uitrekenen van $f$, die in de praktijk een lange formule kan zijn: Euler rekent haar één keer per stap uit, Heun twee keer" |
| 4 | Betere methoden: "en zij tekent de oplossingskrommen in de computervisualisaties van het vak" | minor | Stressed "zij" for a method is unnatural. | "en met deze methode worden de oplossingskrommen in de computervisualisaties van het vak getekend" |
| 5 | Quiz 2 explanation: "en Euler volgt de raaklijn en komt er dus onder uit" | minor | "onder uitkomen" is unclear (close to "onderuitkomen"). | "en Euler volgt de raaklijn, dus Euler komt eronder te liggen." |
| 6 | Een valkuil: "Vraag je om $y(2)$, dan volgt een numerieke methode" | minor | "Asked for $y(2)$" means the method is asked; "vraag je om" (you request) is a calque. | "Zoek je $y(2)$, dan volgt een numerieke methode ..." |
| 7 | leadsTo: "Lineaire differentiaalvergelijkingen van de eerste orde" | minor | The page it points to is titled "Lineaire eersteordevergelijkingen"; use the same term. | "Lineaire eersteordevergelijkingen, die je exact kunt oplossen met een integrerende factor." |

Overall: a faithful, readable translation with no meaning, maths or number errors; the worked numbers and Mattuck's slip note are rendered exactly. The new numerical-methods terms are good Dutch usage. The findings are a redundant bracket, a pronoun mismatch and a few calques.

Note on the English page (not a finding on the Dutch): the WorkedExample title "Euler and Heun on y′ = y" writes maths as plain text outside `$...$`.

## Resolution (2026-12-03, by the translator)

1. Applied: "bij een **concave** kromme" (bracket removed).
2. Applied: "doe een Eulerstap naar een tijdelijk punt $\tilde y_{n+1}$".
3. Applied: "is het uitrekenen van $f$, die in de praktijk een lange formule kan zijn: Euler rekent haar één keer per stap uit, Heun twee keer".
4. Applied: "en met deze methode worden de oplossingskrommen in de computervisualisaties van het vak getekend".
5. Applied: "en Euler volgt de raaklijn, dus Euler komt eronder te liggen."
6. Applied: "Zoek je $y(2)$, dan volgt een numerieke methode ...".
7. Applied: leadsTo "Lineaire eersteordevergelijkingen, die je exact kunt oplossen met een integrerende factor."

Note on the English page: the orchestrator fixed the English title to `Euler and Heun on $y' = y$`; the Dutch title is now "Euler en Heun bij $y' = y$" and translatedFrom is "f516728ebc42".

parity.py: OK. spotcheck.py: no hits. status: draft.
