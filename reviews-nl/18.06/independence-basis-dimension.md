Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/independence-basis-dimension.mdx / content-nl/year-2/18.06/independence-basis-dimension.mdx.

Meaning is complete and in the English order, including the long bracket on Strang's $(3, 3, 8)$ slip; the three quiz questions keep their choices in order and their answers right ("niet de nulmatrix is" for "nonzero" is a good rendering), and the worked example matches line by line. No em dashes; prose numbers are fine.

The points I was asked to judge:
- "opspannen (span)" for the verb, "het opspansel" for the noun (decision 19): used consistently ("spant … op", "opspannende vectoren", "Opspansel: alle combinaties", "in het opspansel"); separable verb forms are correct, also "als ze niet opspanden". Good.
- "de nulcombinatie" (zero combination): clear and natural; no bracket needed (it is Strang's descriptive phrase, transparent in Dutch).
- "een blunder" for "a goof": good, the same register as the English.
- "het criterium" for "the test" (for a basis of Rⁿ): good, better than "de test" here.
- "basis" without bracket: correct, Dutch and English are the same word (STIJL §2).
- Translated free-standing `\text{}` words: "tenzij", "onafhankelijk … precies als … (geen vrije variabelen)", "afhankelijk … voor een …", "vormen een basis van … precies als de $n \times n$-matrix met deze kolommen inverteerbaar is", "\text{dim}(\text{ruimte}) = \text{aantal vectoren in een willekeurige basis}", "aantal pivotkolommen", "heeft als basis", "aantal vrije variabelen". They read as natural Dutch; the subordinate-clause order with the verb at the end is right. `\text{dim}` and `\operatorname{rank}` are operator names and rightly stay. One small wording point in finding 7.
- Spot check: one hit ("after 'de matrix' … check: haar/die?") is a false positive (no pronoun refers back).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "ze zijn precies onafhankelijk als N(A) alleen nul bevat" and "n vectoren vormen precies een basis van Rⁿ als"; quiz 2 "vormen precies een basis van $\mathrm{R}^3$ als de matrix…"; Samenvatting bullet 3 "$n$ vectoren zijn precies een basis van $\mathrm{R}^n$ als" | minor | "precies" before the predicate reads as "exactly independent / exactly a basis"; TERMEN (18.06 additions) fixes the order "… precies als" for "exactly when". The formulas on this page already use it. | "ze zijn onafhankelijk precies als $N(A)$ alleen nul bevat"; "n vectoren vormen een basis van Rⁿ precies als …"; quiz "De kolommen van een $3 \times 3$-matrix vormen een basis van $\mathrm{R}^3$ precies als de matrix…"; "$n$ vectoren zijn een basis van $\mathrm{R}^n$ precies als …" |
| 2 | Opspannen en basis: "Een **basis** van een vectorruimte (vector space) is een rij vectoren met twee eigenschappen" | minor | "een rij vectoren" (a sequence) clashes with "rij" = row of a matrix, which is everywhere on this page. | "is een stelsel vectoren met twee eigenschappen" (or "een geordend rijtje vectoren") |
| 3 | Opspannen en basis: "is de kleinste ruimte die hen bevat" | minor | "hen" is for persons; vectors take "ze". | "is de kleinste ruimte die ze bevat" |
| 4 | Bases van R³: "dwingt alle $c$'s 0 te zijn" | minor | Calque of "forces all c's to be 0". | "dwingt af dat alle $c$'s 0 zijn" |
| 5 | Strang's slip bracket: "alle drie vectoren hebben gelijke eerste en tweede componenten" | minor | Dutch needs the article: "alle drie de …". | "alle drie de vectoren hebben gelijke eerste en tweede componenten" |
| 6 | Voorbeeld: "Voor de nulruimte spant $(-1, -1, 1, 0)$ alleen haar niet op" | minor | "alleen" can read as "only" (it only fails to span) instead of "on its own". | "Voor de nulruimte spant $(-1, -1, 1, 0)$ in zijn eentje haar niet op" |
| 7 | Formula "Onafhankelijkheid en de nulruimte": `\text{ voor een } c \ne 0` | minor | "voor een" can be read as "for one (particular)"; "for some" is "voor zekere" (as the Dutch Set 2 hint already writes "voor zekere getallen"). | `Ac = 0 \text{ voor zekere } c \ne 0` |
| 8 | Summary: "en net als elke drie vectoren in het vlak" | minor | "elke drie vectoren" calques "any three vectors". | "en net als elk drietal vectoren in het vlak" |

Overall: a faithful translation with no meaning, maths or number errors; the new 18.06 terms (opspannen, het opspansel, de nulcombinatie, het criterium) are well chosen and consistent, and the Dutch words in the formulas read naturally. The findings are the "precies … als" word order fixed in TERMEN, a "rij vectoren" that collides with matrix rows, and small calques.

Note on the English page: no maths as plain text in titles, labels or captions (the link text "[the complete solution of Ax = b]" is prose, not an attribute).

## Resolution (2026-12-04, by the translator)

1. Applied: "onafhankelijk precies als" and "vormen een basis van Rⁿ precies als" (summary), quiz 2 "vormen een basis van $\mathrm{R}^3$ precies als de matrix…", Samenvatting "zijn een basis van $\mathrm{R}^n$ precies als".
2. Applied: "een stelsel vectoren met twee eigenschappen".
3. Applied: "de kleinste ruimte die ze bevat".
4. Applied: "dwingt af dat alle $c$'s 0 zijn".
5. Applied: "alle drie de vectoren hebben".
6. Applied: "spant $(-1, -1, 1, 0)$ in zijn eentje haar niet op".
7. Applied: `\text{ voor zekere } c \ne 0`.
8. Applied: "en net als elk drietal vectoren in het vlak".

Earlier in this run: label "Basis van $\mathrm{R}^n$" and Step title "(b) Drie vectoren in $\mathrm{R}^3$" follow the English fix; translatedFrom f71096d17998.

parity.py: OK. spotcheck.py: one hit, a haar/die hint on "de matrix" in the worked example (false positive: no pronoun refers to it there). status: draft.
