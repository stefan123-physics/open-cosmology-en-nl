Reviewer: Opus. Pair: content/year-1/8.02/rc-circuits.mdx / content-nl/year-1/8.02/rc-circuits.mdx.

What I checked: frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section and bullet, the Formula labels, the Plot labels and caption, the worked example with its three steps, and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth ("parallel, heel groot"; "half zo snel (τ verdubbelt)"). Physics wording is right: "na elke tijdconstante is de stroom met een factor $e^{-1} \approx 0.368$ vermenigvuldigd" (a factor, not a difference), "Naarmate er lading op de condensator komt, werkt die lading tegen dat er nog meer bij komt", "De condensator drijft de stroom aan; die loopt weg van de positieve plaat", "dat niet onder spanning mag staan" for "must not be powered", "bij volle uitslag valt er 0,25 V over". The title "Metingen aan stroomkringen en RC-kringen" renders "Measuring circuits" correctly. Maths untouched; "0,25 V" in prose; "(b) Na 2 s" is a unit, not maths. No em dashes, no abbreviations.

Terms, checked against the term extract, TERMEN.md and hs-6: spanningsmeter, stroommeter, ohmmeter, parallel / in serie (geschakeld), emk, lusregel van Kirchhoff, tijdconstante, RC-kring, eindlading, beginstroom, ontladen / opladen, zelfinductie and LR-kringen (leadsTo): all consistent. Brackets at the first prose use: spanning, stroomsterkte, weerstand, condensator, gelijkstroomkringen (DC circuits, after the link), stroomkring, spanningsmeter, potentiaalverschil, parallel, stroommeter, in serie, batterij, emk, lusregel van Kirchhoff, scheiden van variabelen, tijdconstante, RC-kring (in the caption, which comes before the first prose use), differentiaalvergelijking: all correct. Pronouns: "een spanningsmeter ... hij/zijn", "een condensator ... zijn lading/spanning", "de spanning ... haar eindwaarde", "de lading ... haar eindwaarde en de stroom ... zijn beginwaarde", "elke grootheid ... haar beginwaarde": all right.

spotcheck.py: two hits, both false. Line 39 (the caption): "de lading ... haar eindwaarde en de stroom 37% van zijn beginwaarde" is right, as "de stroom" is masculine. Line 82: "(b) Na 2 s" is a unit, not plain-text maths.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Spanning, stroom en weerstand meten, second bullet: "Over de meter mag de stroom niet veel spanning verliezen: een ideale stroommeter heeft weerstand nul" | minor | "de stroom ... spanning verliezen" is a calque of the English; Dutch says that little voltage may fall across the meter. "heeft weerstand nul" lacks its article. | "Over de meter mag maar weinig spanning vallen: een ideale stroommeter heeft een weerstand van nul" |
| 2 | Frontmatter summary "Een spanningsmeter komt parallel ... een stroommeter komt in serie"; quiz 1 explanation "dus hij komt parallel" | minor | "komt parallel" is spoken-language shorthand; the body rightly says "wordt parallel geschakeld". | "Een spanningsmeter wordt parallel geschakeld ...; een stroommeter wordt in serie geschakeld, met ..."; "dus hij wordt parallel geschakeld" |
| 3 | Same section, third bullet: "(... meemeet die er parallel mee staan: dat advies is van de pagina zelf.)" | minor | "de pagina zelf" can be read as MIT's page; the English means this site's own advice, not MIT's. | "(...: dat advies komt van deze pagina, niet van MIT.)" or "dat advies is van deze pagina zelf" |
| 4 | Quiz 2 question: "Na één tijdconstante opladen is de spanning van de condensator ongeveer welk deel van $\varepsilon$?" | minor | The question word in the middle of a statement is English word order. | "Welk deel van $\varepsilon$ is de spanning van de condensator ongeveer na één tijdconstante opladen?" |
| 5 | Een condensator ontladen: "Integreren geeft, terwijl $V_C = q/C$ op dezelfde manier afneemt (vergelijking 7.6.23, pagina 14):" | minor | "terwijl" makes it read as if the decay of $V_C$ happens during the integration. | "Integreren geeft het volgende, en $V_C = q/C$ neemt op dezelfde manier af (vergelijking 7.6.23, pagina 14):" |

Overall: a faithful and physically correct translation with no errors; the measuring terms (spanningsmeter, stroommeter, parallel/in serie geschakeld) and the RC terms (tijdconstante, opladen/ontladen, eindlading, beginstroom) agree with TERMEN.md and hs-6, and every bracket is at the first prose use. The findings are small: a calque in the ammeter bullet ("de stroom ... spanning verliezen"), spoken "komt parallel", an ambiguous "de pagina zelf", and English word order in one quiz question.

## Resolution (2026-12-02, by the translator)

All 5 findings applied:
1. Now reads "Over de meter mag maar weinig spanning vallen: een ideale stroommeter heeft een weerstand van nul".
2. "komt parallel" / "komt in serie" is now "wordt parallel geschakeld" / "wordt in serie geschakeld", in the summary and in the quiz 1 explanation.
3. Now reads "dat advies komt van deze pagina, niet van MIT."
4. Quiz 2 now reads "Welk deel van $\varepsilon$ is de spanning van de condensator ongeveer na één tijdconstante opladen?"
5. Now reads "Integreren geeft het volgende, en $V_C = q/C$ neemt op dezelfde manier af (vergelijking 7.6.23, pagina 14):"

parity.py: OK. spotcheck.py has two hits, the same two the review already found false: line 39 ("de stroom ... zijn beginwaarde" is right, because "stroom" is masculine) and line 82 ("(b) Na 2 s" is a unit).
