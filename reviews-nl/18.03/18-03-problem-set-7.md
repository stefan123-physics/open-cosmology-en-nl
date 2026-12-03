Reviewer: Claude Opus 5.5. Pair: content/year-2/18.03/18-03-problem-set-7.mdx / content-nl/year-2/18.03/18-03-problem-set-7.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 26(a) asks for $\mathcal{L}(f(at))$ in terms of $F$ (choice) and, in our own box, the case $n = 3$; 26(b) for the region in $(t, \tau)$; 26(c) for $F(s)$ "voor $s \ne 0$" and the set of $s$ where the integral converges; 27(a) for $w(t)$ "voor $t > 0$" and $v(t)$ "voor $t > 0$ en $b \ne 0$"; 27(b)(i) for $x(t)$ with $b \ne 0$ and with $b = 0$; 27(b)(ii) for $w * t$ at $t = 2$ with $a = 2$, $b = 1$ to three significant figures; 27(b)(iii) for $A$, $B$, $C$; 28(a), 28(b) and the optional 28 for $w(t)$ "voor $t > 0$". All match the English, with the same conditions and precision. The choices of p26-a, p26-b-region and p26-c-region keep their truth values ("elk complex getal s" right; "s met een reëel deel groter dan 0, en geen andere s" and the rest wrong). Every mistake hint says what the English one says (slopes, limits, third derivatives at $t = 0$, sign checks). parity.py: OK.

The terms I was asked to judge:
- "de eenheidsstootrespons (unit impulse response)", "de eenheidsstaprespons (unit step response)", "de eenheidshellingrespons, unit ramp response": keep the compounds. They are the terms of Problem Set 6 (reviewed, accepted there), they are clear, and they work as names in Formula labels ("Eenheidsstootrespons", "Eenheidshellingrespons") where a phrase like "de respons op de eenheidsstoot" would be long and would collide with the short forms "stootrespons", "staprespons", "hellingrespons" the page also uses. The intro still explains them descriptively ("de respons op de eenheidsstap $u(t)$ is de eenheidsstaprespons"), which is enough. "Eenheidshellingrespons" is long but regular, and it appears only twice.
- "een eenheidstik" ("a unit kick", 28 optional, last check): good. It follows the decision "de tik" for a kick and stays apart from "de eenheidsstoot" (unit impulse). Problem Set 6 used "eenheidsstoot" for "unit kick", which its review let stand; both are correct, "eenheidstik" is the closer match to the English here. Keep.
- "de afdekconstante" (cover-up constant): good, transparent, built on "de afdekmethode (cover-up method)" of the lessons laplace-transform-introduction and laplace-transform-of-derivatives, and the method is bracketed earlier on the page. Keep.
- "het convergentiegebied (region of convergence)": correct, standard Dutch for the Laplace transform. The bracket form "(haar convergentiegebied, region of convergence)" mirrors the English "(its region of convergence)" without nested brackets; acceptable.
- "noemen de rest "not pretty" (niet mooi)": acceptable as a quotation of MIT's words, but it reverses the site's bracket convention (Dutch first, English in brackets). Finding 11.
- "Opgave 28 zoals afgedrukt (mag je overslaan)": good, natural for the reader and the same phrase as the summary ("één opgave die je mag overslaan") and the intro. Keep; only the sentence in 28(b) that refers to it has an awkward word order (finding 10).
- "de Laplace-getransformeerde", "de hellingfunctie (ramp)", "de tik", "de rustvoorwaarden", "de breuksplitsing (partial fractions)", "de eenheidsblokfunctie (unit box)", "de overdrachtsfunctie (transfer function)", "de exponentiële verschuivingsformule (exponential shift formula)", "gestreept": as decided and as in the reviewed lessons; except the title, which says "een helling" (finding 1).

Spot check: the one hit (line 281, "de afgeleide van de staprespons de stootrespons zijn") is not a pronoun; no finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | title: "… en daarmee de respons op een stoot, een stap en een helling" | minor | "een helling" alone is a slope; ramp is "de hellingfunctie" (decision), as in the summary and 27(b)(i). | "… en daarmee de respons op een stoot, een stap en een hellingfunctie" |
| 2 | 26(a) Uitwerking "Controleer het resultaat": "en haar Laplace-getransformeerde is in $s$ $a$ keer zo breed uitgerekt" | minor | Two formulas side by side ("in $s$ $a$ keer") are hard to read and to hear; Problem Set 5 settled on "oprekken" for stretching. | "en haar Laplace-getransformeerde is langs de $s$-as $a$ keer zo breed opgerekt" |
| 3 | 27 statement: "De operator (operator) $aD + bI$" | minor | No bracket when Dutch and English are the same word (decision). | "De operator $aD + bI$" |
| 4 | 27(a) statement: "los de Laplace-getransformeerde op"; 27(b)(iii) statement: "los $X(s)$ op" | minor | "solve for X" is "oplossen naar X"; "X oplossen" says you solve X itself. | "los de vergelijking op naar de Laplace-getransformeerde"; "los op naar $X(s)$" |
| 5 | 27 statement, bracket after the rule: "en diens Laplace-getransformeerde $x(0^+)$ heft de $-x(0^+)$ … op" | minor | "diens" is stiff, old-fashioned Dutch. | "waarvan de Laplace-getransformeerde $x(0^+)$ de $-x(0^+)$ uit de regel van de les opheft." |
| 6 | 27(b)(ii) Answer label: "(in drie significante cijfers)" | minor | The usual phrase is "op" (Problem Set 5: "op 2 rad/s nauwkeurig"). | "(op drie significante cijfers)" |
| 7 | 27(b)(iii) Uitwerking "Terug naar het tijdsdomein": "dezelfde functie als in onderdelen (b)(i) en (b)(ii)" | minor | Article missing. | "dezelfde functie als in de onderdelen (b)(i) en (b)(ii)" |
| 8 | 28(a) first mistake hint: "voordat je het kwadraat afsplitst, en houd hem vast" | minor | "vasthouden" is holding something physically; "keep it" means don't drop it. | "…, en laat hem niet vallen" or "…, en vergeet hem daarna niet" |
| 9 | Missing English brackets at first use: 26(c) Uitwerking "de oneigenlijke integraal"; 27(a) mistake hint "de pool van 1/(as + b)"; 27(b)(ii) "een primitieve"; 28 optional hint "de vier vierdemachtswortels"; 26(b) link "variabelentransformatie" | minor | Subject terms without their English term at first use (STIJL §2). | "de oneigenlijke integraal (improper integral)"; "de pool (pole)" (in the hint, as plain text); "een primitieve (antiderivative)"; "de vier vierdemachtswortels (fourth roots)"; "[variabelentransformatie (change of variables)]" |
| 10 | 28(b) statement: "De operator zoals hij is afgedrukt, is de opgave die je mag overslaan na deze, met een uitwerking van onszelf." | minor | "na deze" trails behind the relative clause and reads as if you may skip it after this one. | "De operator zoals hij is afgedrukt, komt in de opgave na deze, die je mag overslaan, met een uitwerking van onszelf." |
| 11 | 28 optional statement: "noemen de rest "not pretty" (niet mooi)" | minor | Dutch reader text with English first; the site's convention is Dutch first, English in brackets. | "noemen de rest "niet mooi" (not pretty)" |

Overall: a faithful and accurate translation with no meaning, maths or number errors; every statement, choice and mistake hint asks and says what the English does, with the same conditions ($t > 0$, $b \ne 0$, $s \ne 0$) and precision. The requested terms are good: the "eenheids…respons" compounds match Problem Set 6 and work as names, "eenheidstik", "afdekconstante" and "convergentiegebied" are right, and "(mag je overslaan)" is natural. The findings are style: "helling" for ramp in the title, two "oplossen naar" slips, a few missing English brackets, and some stiff or awkward phrases.

Note on the English page (maths as plain text, not a finding on the Dutch): Exercise title "The operator D⁴ + I"; Formula labels "Fourth roots of −1" and "Unit impulse response of D⁴ + I"; the caption of the last plot ("D⁴ + I", "D⁴ − I", "t³/6"); the choices of p26-a ("a·F(as)", "F(s/a)", …) and p26-b-region ("0 < τ < t", …) are plain text too, which may be intended for choices. The Dutch mirrors all of them.

## Resolution (2026-12-03, by the translator)

- 1: applied: title "… een stap en een hellingfunctie" (orchestrator decision).
- 2: applied: "langs de $s$-as $a$ keer zo breed opgerekt".
- 3: applied: "De operator $aD + bI$", no bracket.
- 4: applied: "los de vergelijking op naar de Laplace-getransformeerde" (27(a)) and "los op naar $X(s)$" (27(b)(iii)).
- 5: applied: "waarvan de Laplace-getransformeerde $x(0^+)$ de $-x(0^+)$ uit de regel van de les opheft."
- 6: applied: "(op drie significante cijfers)".
- 7: applied: "in de onderdelen (b)(i) en (b)(ii)".
- 8: applied with the second suggestion: "en vergeet hem daarna niet".
- 9: applied: "(improper integral)", "de pool (pole)" in the hint, "(fourth roots)", "[variabelentransformatie (change of variables)]". "(antiderivative)" went to the first use of "primitieve" from the top, the 26(c) mistake hint ("de primitieve (antiderivative) van e^(−st)"), not to 27(b)(ii).
- 10: applied as suggested.
- 11: applied: "niet mooi" (not pretty) (orchestrator decision).
- Kept by orchestrator decision: the eenheids…respons compounds and "een eenheidstik".
- English and Dutch together: maths put in dollars in the Exercise title "The operator $D^4 + I$", the Formula labels "Fourth roots of $-1$" and "Unit impulse response of $D^4 + I$", and the last Plot caption ($D^4 + I$, $D^4 - I$, $t^3/6$). No calcs `shown` string copied that caption. translatedFrom refreshed to "44c5a6045b3c".

Nothing an answer box checks was changed.

parity.py: OK. spotcheck.py: one hit (line 281), which the review judged fine. plain-maths.mts: 0 plain-text formulas, 0 TeX errors on both pages. status: draft.
