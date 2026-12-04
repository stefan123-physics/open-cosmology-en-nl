Reviewer: Opus. Pair: content/year-3/8.05/nmr-tensor-products.mdx / content-nl/year-3/8.05/nmr-tensor-products.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the fifteen Formula labels, the rotating frame and the quick derivation of $H_R$, the time-derivative trick for $M(t)$, the effective field and the complete solution, the two regimes of the spin, the 90° pulse, the MRI bullets, the tensor product with its rules, basis and dimension, product operators, two spins and total $S_z$, the worked example (problem and four steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The physics and maths wording is right: "in negatieve zin, om $-\hat x$, door het minteken", "brengt de spin omlaag naar de evenaar", "er wordt niets vermenigvuldigd, het symbool zet de twee vectoren alleen naast elkaar", "het getal komt naar buiten zonder complexe conjugatie", "dimensies vermenigvuldigen zich, ze tellen niet op", "20 000 gauss", "4,2 kelvin". The English bracket "(position, momentum, spin, Hamiltonian …)" became a colon list in its own sentence, which avoids a stacked bracket. parity.py: OK.

Every "en die …" clause was checked for reversed subject and object: "en die heft de rest precies op" (die = the commutator term, subject; de rest, object), "en die is $S_x$", "en die commuteren", "een ontvanger die signalen kan onderscheiden die een paar honderd hertz uit elkaar liggen, de twee plakken van elkaar scheidt": all correct.

spotcheck.py hits:
- "bracket 'plaats (position)' is not at the first use": false positive. The earlier hits are the idiom "in plaats daarvan" / "In plaats van"; the bracket stands at the first use of "plaats" as position (MRI bullet), and the later "plaats, impuls (momentum)" correctly has none.
- "label has maths as plain text ['M']: M verandert niet": copied from the English label "M does not change"; see the note below, not a finding on the Dutch.

Terms asked about:
- "het tensorproduct (tensor product)": as in TERMEN, bracket at the first use (summary).
- "direct product" in quotes: accepted. The sentence names what some textbooks call it; Dutch uses the same words, and "een "direct product"" is correctly uninflected after "een" with a neuter noun.
- "de plak" (slice, worked example (c)): accepted. "plak" is the usual Dutch MRI word (plakdikte, plakselectie). It is a different idea from the 8.044 "snede" of a joint density, so there is no clash.
- The dropped English bracket "(90° pulse)" after "de 90°-puls" (parity): accepted. The parity check would count the extra "90", and "puls"/"pulse" differ too little to need a bracket.
- "opgewaardeerd (upgraded)", "de tijdgeordende exponentiële functie (time-ordered exponential)" (TERMEN), "de tijdsevolutie (time evolution)", "de tijdsevolutieoperator", "de Larmorfrequentie (Larmor frequency)", "het werkcollege (recitation)", "verstrengeling (entanglement)": accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Whole page: "het roterende assenstelsel" | minor | The term has no English bracket on this page (the previous page has it). Its first literal use is the heading "Het roterende assenstelsel", so the bracket belongs in the first label after it. | Label: "Toestand in het roterende assenstelsel (rotating frame)" |
| 2 | De tijdsafhankelijkheid verdwijnt: "geeft een commutator (commutator) met $S_z$" | minor | No bracket when the English word is identical. | "geeft een commutator met $S_z$" |
| 3 | Same section: "in een constant effectief veld (effective field) (transcript, pagina's 7–8):" | minor | Two brackets stacked. | "in een constant effectief veld (effective field), zie transcript, pagina's 7–8:" |
| 4 | Same section: "(Op het bord werd het effectieve veld eerst geschreven met de eenheidsvectoren (unit vectors) verwisseld; een student zag het, transcript, pagina 9.)" | minor | Term bracket inside a bracketed aside. | Make the aside its own sentence: "Op het bord werd het effectieve veld eerst geschreven met de eenheidsvectoren (unit vectors) verwisseld; een student zag het (transcript, pagina 9)." |
| 5 | Twee spins, last paragraph: "bleef over voor het werkcollege (recitation) (transcript, pagina 24)" | minor | Two brackets stacked. | "bleef over voor het werkcollege (recitation), zie transcript, pagina 24; de aantekeningen doen het …" |
| 6 | Wat de spin doet, second bullet: "beschrijft een spiraal (spiral) omlaag over de bol" | minor | "spiraal" is first used in the summary, and it is an ordinary word, not a subject term; the bracket is not needed. | "beschrijft een spiraal omlaag over de bol" |
| 7 | Quiz 2: "aan blijven"; De 90°-puls lead-in: "Het veld een tijd $T$ aan laten met" | minor | The separable verbs are written apart ("aanblijven", "aanlaten" in the infinitive), and "aan" is informal here. | Quiz 2: "… ingeschakeld blijven om een spin …"; body: "Het veld een tijd $T$ ingeschakeld laten met" |
| 8 | Wat de spin doet, first bullet: "De spin raakt nooit ver van $z$." | minor | Unfinished idiom ("raakt" needs "verwijderd"). | "De spin komt nooit ver van $z$ af." |
| 9 | Twee relaxatietijden: "Dit is geen evolutie volgens de vergelijking van Schrödinger van één spin, en ze worden gemeten, niet berekend" | minor | "Dit is" (singular) and "ze worden" (plural) refer to the same "These"; the sentence loses its subject. | "Deze processen zijn geen evolutie van één spin volgens de vergelijking van Schrödinger; de tijden worden gemeten, niet berekend" |
| 10 | Same bullet: "**Twee relaxatietijden.**" | minor | Subject term without its English bracket (first and only use as a term besides the summary, which comes later). | "**Twee relaxatietijden (relaxation times).**" |
| 11 | Same bullet: "de richting langs $B_0$ keert terug" | minor | "alignment" is not a direction; "de richting keert terug" reads as a direction that turns back. | "de oriëntatie langs $B_0$ herstelt zich" |
| 12 | Beeldvorming met magnetische resonantie: "de eerste onderzoeken van mensen met MRI kwamen in 1977" | minor | Can be read as "examinations of people who have MRI"; "kwamen" is flat. | "de eerste MRI-onderzoeken bij mensen vonden plaats in 1977" |
| 13 | Toestanden van twee deeltjes: "ongerelateerde vectoren" | minor | Anglicism. | "vectoren die niets met elkaar te maken hebben" |
| 14 | Twee spins: "vermenigvuldigt elke component met $\pm\frac{\hbar}{2}$ volgens de eerste spin, de tweede volgens de tweede spin" | minor | "volgens" reads as "according to (the view of)". | "… afhankelijk van de eerste spin, de tweede afhankelijk van de tweede spin" |
| 15 | Heading "De tijdsafhankelijkheid verdwijnt" | minor | The rest of the page (quiz, summary) and the Dutch 8.05 pages write "tijdafhankelijk(heid)" (8 uses against this 1). | "De tijdafhankelijkheid verdwijnt" |
| 16 | Het roterende assenstelsel: "commuteert op verschillende tijden niet met zichzelf"; intro: "het laatste voorbeeld van de dynamica van twee toestanden" | minor | "op verschillende tijden" is a calque ("tijdstippen"); "dynamica van twee toestanden" reads oddly and the previous page says "systemen met twee toestanden". | "op verschillende tijdstippen"; "het laatste voorbeeld van de dynamica van systemen met twee toestanden" |

Note for the English page (plain-text maths): the Formula label "M does not change" has $M$ outside `$…$` (the Dutch "M verandert niet" copies it), and the flashcard fronts "The tensor product V ⊗ W" and "Total S_z of two spins" and the summary write maths as plain text. Not findings on the Dutch.

Overall: an accurate translation with no meaning, physics, maths or number errors; the rotating-frame derivation, the resonance picture, the MRI facts and the tensor-product rules are all rendered correctly, and the terms asked about ("het tensorproduct", "direct product" in quotes, "de plak", the dropped 90° bracket) are sound. The findings are about brackets (a missing "rotating frame", three stacked or nested brackets, an identical-word bracket) and a handful of loose Dutch phrases ("aan laten", "raakt nooit ver van z", "Dit is … en ze worden").

## Resolution (2026-12-04, by the translator)

1. Applied: label "Toestand in het roterende assenstelsel (rotating frame)".
2. Applied: "geeft een commutator met $S_z$" (bracket removed).
3. Applied: "in een constant effectief veld (effective field), zie transcript, pagina's 7–8:".
4. Applied: the aside is now its own sentence, with "(transcript, pagina 9)" at the end.
5. Applied: "bleef over voor het werkcollege (recitation), zie transcript, pagina 24;".
6. Applied: bracket after "spiraal" removed.
7. Applied: quiz 2 "ingeschakeld blijven"; body "Het veld een tijd $T$ ingeschakeld laten met".
8. Applied: "De spin komt nooit ver van $z$ af."
9. Applied: "Deze processen zijn geen evolutie van één spin volgens de vergelijking van Schrödinger; de tijden worden gemeten, niet berekend;".
10. Applied: "**Twee relaxatietijden (relaxation times).**"
11. Applied: "de oriëntatie langs $B_0$ herstelt zich".
12. Applied: "de eerste MRI-onderzoeken bij mensen vonden plaats in 1977".
13. Applied: "vectoren die niets met elkaar te maken hebben".
14. Applied: "afhankelijk van de eerste spin, de tweede afhankelijk van de tweede spin".
15. Applied: heading "De tijdafhankelijkheid verdwijnt".
16. Applied: "op verschillende tijdstippen"; "de dynamica van systemen met twee toestanden".

parity.py: OK. spotcheck.py: two hits, both as in the review: "plaats (position)" not at first use is a false positive (earlier uses are "in plaats van/daarvan" and now "vonden plaats"); label "M verandert niet" copies the English label "M does not change". status: draft.
