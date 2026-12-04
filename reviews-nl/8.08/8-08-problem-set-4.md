Reviewer: Claude Opus 5.5. Pair: content/year-4/8.08/8-08-problem-set-4.mdx / content-nl/year-4/8.08/8-08-problem-set-4.mdx.

**Answer boxes first.** Part by part, every Dutch statement asks what its box checks: 1(a) $K(T) = n_{\text{H}}^2/n_{\text{H}_2}$ "uitgedrukt in $\lambda$, $\epsilon_0$ en $k_BT$", with $\lambda$ the atom's thermal wavelength ("Schrijf $\lambda$ voor de thermische golflengte van het atoom"); 1(b) $\alpha$ in $P$, $k_BT$ and $K$ at fixed pressure, with $2\alpha N_0$ atoms and $(1 - \alpha)N_0$ molecules; 1(c) the fraction split at 3000 K and the temperature in kelvin at which half the molecules are split, tolerance 1% each; 1(d) the choice, the four Dutch choices right or wrong in the same way as in English and reading correctly after the label "Als $P$ bij vaste $T$ wordt verhoogd,"; 2(a)(i) $p_0$, $p_1$, $p_2$ with one state per number of atoms (our reading kept); 2(a)(ii) $\langle N\rangle$ on the whole surface; 2(a)(iii) the variance; 2(b) $\mu$ as a function of $T$ and $n$, $\lambda$ allowed; 2(c) $\langle N\rangle/N_s$ "in drie significante cijfers". Every mistake note still explains its own wrong expression ("twee onderscheiden plekken", the hard-core term, $A/N$ against $\partial A/\partial N$) and carries no English-term bracket. "Zo geef je antwoord" keeps every typing name (`kB`, `mu`, `lam`, `e0`, `Ns`, `v0`, `vb`, `sqrt`, `exp`, `log`).

Then the language: frontmatter, introduction, "Zo geef je antwoord", the notation paragraph, every Exercise and Step title, the Formula labels, hints, solutions and mistake notes. Terms follow the term extract and the earlier 8.08 lessons: "het grootkanonieke ensemble", "de grootkanonieke toestandssom", "de chemische potentiaal", "de fugaciteit", "de thermische golflengte", "de massawerkingswet", "de deeltjesdichtheid", "de plaats" for an adsorption site (not "het roosterpunt"), "de harde kern", "het uitgesloten volume", "het vanderwaalsgas / het vanderwaalsmodel" and "de vrije energie van Van der Waals", "de vergelijking van Saha", "de variantie", "de Poissonverdeling", "de inwendige energie", "het principe van Le Chatelier". "geteld met de coëfficiënten van de reactie" is the wording of the reviewed lesson equal-chemical-potentials, so it is consistent (the Dutch school word would be "de reactiecoëfficiënten"; not a finding). Numbers in prose use the decimal comma (11,5; 0,170; 0,1677), numbers inside maths keep the point.

The translator's choices asked about:
- "de deeltjessoort (species)" and later "van soort $i$": right; it follows the Account B pattern "de fermionsoort / de bosonsoort", and "soort" alone is clear once "deeltjessoort" has been introduced. No finding.
- "de relatie van Gibbs en Duhem (Gibbs–Duhem relation)": right by decision 2 (two names, "van" form with "en"). No finding.
- "de wortelwet" for "the square-root law": acceptable; there is no fixed Dutch term, and the formula $\alpha \approx \sqrt{Kk_BT/4P}$ right before it makes the meaning plain. No bracket is needed, as it is not a named law of the subject. No finding.
- "een gas waarvan maar weinig moleculen gesplitst zijn" for "a weakly split gas" (1(b) Controle and 1(d)): right; "weakly split" means $\alpha \ll 1$, and the Dutch says exactly that, without the odd "zwak gesplitst". No finding.
- "door bisectie (bisection)" and "Bisectie geeft ...": acceptable, as in Set 3. No finding.
- The double colon in the title ("Opgavenset 4: Chemische potentialen: ..."): copies the English title, as the Dutch 8.07 sets do. "waterstofmoleculen die splitsen" (intransitive "splitsen") is acceptable Dutch. No finding.
- "net als in het voorbeeld met de vergelijking van Saha (Saha equation) in de les" for "as in the Saha example of the lesson": a small expansion, but it only spells out what "the Saha example" is; nothing is added to the physics. No finding.

spotcheck.py hits, judged:
- lines 159, 161 "label has maths as plain text ['K']" and line 167 "title has maths as plain text ['K']": the unit symbol in "bij 3000 K", "$T$ in K" and the Step title "Bij 3000 K", exactly as in the English; not maths. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 2(b), Step "Controle", "en een aantrekking ($\bar v < 0$) verlaagt haar" | minor | Pronoun gender: $\mu$ is "de chemische potentiaal", and "de potentiaal" takes hij/hem (course notes). | "en een aantrekking ($\bar v < 0$) verlaagt hem." |
| 2 | Opgave 2(c), Step "Controle", "De aantrekking verlaagt de chemische potentiaal van het gas meer dan de harde kernen haar verhogen" | minor | Same pronoun gender. | "... meer dan de harde kernen hem verhogen, dus ..." |
| 3 | Opgave 1(d), Step "De afhankelijkheid van de druk", "het evenwicht wordt alleen hersteld door atomen naar moleculen te verplaatsen" | minor | "atomen naar moleculen verplaatsen" is a calque of "moving atoms into molecules" and reads as moving atoms to where the molecules are. | "het evenwicht wordt alleen hersteld doordat atomen samengaan tot moleculen." |
| 4 | Opgave 1(d), same Step, "beantwoordt het systeem de samendrukking door zijn aantal deeltjes te verlagen" | minor | "iets beantwoorden" is said of a question or letter; a system "reageert op" a change. | "In de taal van het principe van Le Chatelier (Le Chatelier's principle) reageert het systeem op de samendrukking door zijn aantal deeltjes te verlagen." |
| 5 | Opgave 2(c), Solution, "Het idee", "dus het gas komt alleen via $z$ binnen" | minor | "binnenkomen" (to come in through a door) is a calque of "enters through $z$". | "dus het gas speelt alleen via $z$ een rol." |
| 6 | Introduction, second paragraph, "De data zijn weggelaten." | minor | "data" can be read as "gegevens"; the Dutch Sets 1 and 2 say "De inleverdatum is weggelaten". | "De datums van het blad zijn weggelaten." |

Plain maths in the English labels, titles and captions: none found.

Overall: an accurate translation; every statement asks exactly what its box checks, and the physics (the heavier molecule's smaller $\lambda$, the sign of the exponent in $K$, the factor 4 from two atoms per molecule, $\alpha$ falling with pressure, one state per number of atoms on a site, the factor 2 in $2n\bar v$, the attraction lowering $\mu$ and the uptake) is intact. The findings are two pronoun genders for the chemical potential and a few calques; none changes the meaning.

## Resolution (2026-12-04, by the translator)

1. Applied: "en een aantrekking ($\bar v < 0$) verlaagt hem." (de potentiaal: hij/hem).
2. Applied: "... meer dan de harde kernen hem verhogen, dus ...".
3. Applied: "het evenwicht wordt alleen hersteld doordat atomen samengaan tot moleculen."
4. Applied: "In de taal van het principe van Le Chatelier (Le Chatelier's principle) reageert het systeem op de samendrukking door zijn aantal deeltjes te verlagen."
5. Applied: "dus het gas speelt alleen via $z$ een rol."
6. Applied: "De datums van het blad zijn weggelaten."

parity.py: OK. spotcheck.py: the hits judged in the review (unit K in two labels and the Step title "Bij 3000 K"). status: draft.
