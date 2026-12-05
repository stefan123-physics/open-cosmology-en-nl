Reviewer: Opus. Pair: content/year-4/8.09/hamilton-jacobi-equation.mdx / content-nl/year-4/8.09/hamilton-jacobi-equation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, three leadsTo lines), every heading, all Formula labels (the free-standing `\text{}` words are translated: "zijn allemaal constanten", "en"), the derivation, the three remarks on what S is, the oscillator test case, the characteristic function W, the worked example (problem and three steps), the Plot caption, the separation section and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract: "de vergelijking van Hamilton en Jacobi" (decision 2), "de hoofdfunctie van Hamilton", "de karakteristieke functie van Hamilton", "de werking" (decision 9), "de kanonieke transformatie / variabelen" with a k, "de genererende functie van type 2", "de hamiltoniaan", "de lagrangiaan", "de impuls", "het Keplerprobleem", "werking-hoekvariabelen", "de storingstheorie", "het rechterlid / linkerlid", "de totale tijdafgeleide". English-term brackets sit at the first use from the top, summary included; none in link text or directly before another bracket. Pronouns are right: "Haar n constanten" and "Haar andere afgeleide" (de vergelijking / de hoofdfunctie), "wie haar vindt" (de transformatie), "zijn hoogste punt" (de bal). Decimals inside maths keep the point; "4,9 m" and "1 s" in the caption prose are Dutch notation.

The translator's choices:
- "(kort: de HJ-vergelijking)" and then "de HJ-vergelijking", "de HJ-methode", "opgelost met HJ": accepted. The English itself introduces "the H-J equation" as a short form; "HJ-vergelijking" is correct Dutch spelling (letter abbreviation + hyphen, STIJL decision 1), it is introduced explicitly, and a screen reader reads the letters without trouble. Using it consistently after the introduction is right; "kort:" makes the status clear.
- "een partiële differentiaalvergelijking van de eerste orde": accepted, the standard Dutch wording.
- "de volledige oplossing (complete solution)": accepted; the usual Dutch for a complete integral in Hamilton-Jacobi theory.
- "de integratieconstanten (constants of integration)": accepted.
- "de scheidingsconstante (separation constant)": accepted, as TERMEN (separation-of-variables-cartesian).
- "de variabelen laten zich scheiden" (for "it separates") and "laat zich (af)scheiden" for a single coordinate: accepted. Dutch says that the variables separate, not that the equation does; the distinction between "scheiden" (the variables from each other) and "afscheiden" (one variable from the rest) is used consistently.
- "het proefgeval" (test case): accepted, natural.
- "een onbepaalde tijdintegraal (indefinite integral)": accepted; "tijdintegraal" carries the English "time integral", the bracket names the standard term.
- "de klassieke limiet (classical limit)": accepted.
- "homogene zwaartekracht (uniform gravity)": accepted, as TERMEN (equivalence-principle-local-lorentz-frames). "in een homogeen zwaartekrachtveld" would read a little more smoothly but is not needed.
- "de tak (branch)": accepted.
- "bolsymmetrie", "vlakke poolcoördinaten (plane polar coordinates)": accepted, standard.
- "op zichzelf" (in its own right, heading "W als genererende functie op zichzelf"): acceptable, but "op zichzelf" can be read as "by itself / in isolation"; "zelfstandige" says "in its own right" more exactly (finding #7).
- "want dat tijdstip wordt bepaald door $\beta$" (which β fixes): accepted; "dat tijdstip" correctly picks up the time of the top, which is what the English means.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De klassieke limiet, "Dit is de eerste term van de WKB-benadering" | minor | "leading term" is "de hoofdterm" (TERMEN additions 8.09 Sections 4.1–4.2; Dutch 8.07 pages); "de eerste term" can be read as the first one written down | "Dit is de hoofdterm (laagste orde) van de WKB-benadering" |
| 2 | Wat S is, "Elke $n$ onafhankelijke functies $\gamma_i(\alpha)$ ... zouden even goed dienen" | minor | "Elke" with a plural noun is ungrammatical | "Willekeurige $n$ onafhankelijke functies $\gamma_i(\alpha)$ van de constanten dienen even goed" |
| 3 | Same sentence, "voeren we constanten in in de vorm die het beste uitkomt" | minor | "in in" stumbles | "kiezen we de constanten in de vorm die het beste uitkomt" |
| 4 | Proefgeval, "(zonder optelconstante, vergelijking (4.119))" | minor | "optelconstante" is unusual; "dropping an additive constant" | "(een additieve constante laten we weg, vergelijking (4.119))" |
| 5 | Nieuwe variabelen die nooit bewegen, "Vraag om nieuwe kanonieke variabelen" | minor | Calque of "Ask for"; reads as making a request | "Zoek nieuwe kanonieke variabelen die allemaal constant zijn" |
| 6 | Van S naar de beweging, "zet je $t = t_0$ in deze resultaten" | minor | "zet ... in" is colloquial and unclear | "vul je $t = t_0$ in deze resultaten in" |
| 7 | Heading "W als genererende functie op zichzelf" | minor | "op zichzelf" can mean "in isolation"; "in its own right" is "zelfstandig" | "W als zelfstandige genererende functie" |
| 8 | Tijdonafhankelijke hamiltonianen, "Invullen in de HJ-vergelijking laat over" | minor | Verb-final "laat over" before a display formula reads awkwardly | "Na invullen in de HJ-vergelijking blijft over" |
| 9 | Het scheiden van variabelen, "alleen via een functie $f$ binnenkomt" | minor | Calque of "enters" | "alleen via een functie $f$ voorkomt" |
| 10 | Het scheiden van variabelen, "Is $q_1$ cyclisch, dan is zijn impuls" | minor | $q_1$ is a coordinate (de coördinaat, haar); "zijn" reads as the wrong gender | "Is $q_1$ cyclisch, dan is de bijbehorende impuls een constante $\gamma$" |
| 11 | WorkedExample title "Een bal die omhoog wordt gegooid, met Hamilton en Jacobi" | minor | "met Hamilton en Jacobi" reads as if the two men are involved; "by Hamilton-Jacobi" means the method | "Een bal die omhoog wordt gegooid, met de methode van Hamilton en Jacobi" |

Spot-check script: one hit, line 179 (caption, "plain maths m, s, J, s, m"): a false positive. The letters are units after numbers ("na 1 s", "op 4,9 m"), as in the English caption; no formula is left outside `$...$`.

English page: no maths as plain text in Formula labels, Step or WorkedExample titles or the caption. (Section headings "From S to the motion", "What S is" and "... the characteristic function W", and the leadsTo line "Hamilton's characteristic function W", have a bare S or W, but those fields are not in the checked list.)

Overall: a faithful, accurate translation with no errors of meaning, physics or maths; the terms match the term extract and decisions 2 and 9, and the brackets are placed correctly from the top. The eleven minor findings are small grammar and idiom points, of which #1 (de hoofdterm) and #2 (Elke + plural) matter most.

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Dit is de hoofdterm (laagste orde) van de WKB-benadering". |
| 2 | Applied: "Willekeurige $n$ onafhankelijke functies $\gamma_i(\alpha)$ van de constanten dienen even goed". |
| 3 | Applied: "kiezen we de constanten in de vorm die het beste uitkomt". |
| 4 | Applied: "(een additieve constante laten we weg, vergelijking (4.119))". |
| 5 | Applied: "Zoek nieuwe kanonieke variabelen die allemaal constant zijn". |
| 6 | Applied: "vul je $t = t_0$ in deze resultaten in". |
| 7 | Applied: heading "W als zelfstandige genererende functie". |
| 8 | Applied: "Na invullen in de HJ-vergelijking blijft over". |
| 9 | Applied: "alleen via een functie $f$ voorkomt". |
| 10 | Applied: "dan is de bijbehorende impuls een constante $\gamma$". |
| 11 | Applied: WorkedExample title "Een bal die omhoog wordt gegooid, met de methode van Hamilton en Jacobi". |

Earlier the same day (coordinator's request), the six Formula labels with a bare S, W, q or t were put in `$…$` on both the English and the Dutch page, and translatedFrom was refreshed to "784d9c249487".

parity.py: OK. spotcheck.py: one hit (line 179, the Plot caption's unit symbols m, s, J after numbers), a false positive as the review notes. status: draft.
