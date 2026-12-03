Reviewer: Opus. Pair: content/year-1/8.02/8-02-problem-set-9.mdx / content-nl/year-1/8.02/8-02-problem-set-9.mdx.

What I checked first for this problem set: every statement asks what its answer box checks. 1(a) asks for a choice of $L$ and $C$, then the time-averaged power "uitgedrukt in $V_0$ en $R$". 1(b) asks for $I_0$ "uitgedrukt in $V_0$, $\omega$ en $L$", then the phase. 1(c) asks for $I_0$ in $V_0$, $\omega$ and $C$, then "wanneer de stroom naar de condensator het grootst is", then which element takes energy on average. 2(b) asks for $R$ "in ohm" and the element "in henry of farad". 2(d) asks for $L$ in henry and $1/C$ in 1/F, with "typ 0 in een vak waarvan het element ontbreekt". 2(e) asks for watts. 3(a) to 3(d) name the same variables as the English, and 3(d) asks for the drop "gedeeld door $\varepsilon$" with $R_2 = 100\,R_1$. 4(a) to 4(e) and 5(a) to 5(d) ask for the same quantities in the same units (rad/s, a pure number, ampère, volt). Every listed-mistake hint says the same as in English. Every choice keeps its order and its truth. Apart from labels, hint text, choices and `unit`, every `<Answer>` attribute is unchanged.

I also read the frontmatter (title, summary), every heading, the Exercise and Step titles, the Formula labels, the hints and the solutions side by side with the English. Prose numbers match ("12 V", "1200 V", "159 MHz", "100 Ω"). There are no em dashes and no abbreviations ("vergelijking (8.1)", "pagina 48", "pagina's 50 en 51"). The stand-alone `\text{constant}` is translated as `\text{constante}`.

Brackets at the first use in the body (summary, titles and labels not counted, as in earlier reviews): "spoel (inductor)", "stroom (current)", "lusregel van Kirchhoff (Kirchhoff's loop rule)", "spanningsval (drop)", "batterij (battery)", "emk (emf)", "weerstand (resistor)", "in serie (in series)", "tijdconstante (time constant)", "condensator (capacitor)", "lus (loop)", "lading (charge)", "hoekfrequentie (angular frequency)", "vrije trillingen (free oscillations)", "aandrijffrequentie (driving frequency)", "achterloopt (lags)", "voorloopt (leads)", "resonantiefrequentie (resonant frequency)", "trillingstijd (cycle)", "vermogen (power)", "tijdgemiddelde (time average)", "kwaliteitsfactor (quality factor)", "schakelelement (circuit element)", "fase (phase)", "reactanties (reactances)", "capaciteit (capacitance)", "effectieve waarden (rms values)", "stationaire stroom (steady current)", "helling (slope)", "zwarte doos (black box)", "impedantie (impedance)", "in fase (in phase)", "schakelaar (switch)", "kort (shorts out)", "scheid de variabelen (separate the variables)", "bobine (ignition coil)", "hoge spanning (high voltage)", "magnetisch veld (magnetic field)", "harmonische oscillator (harmonic oscillator)", "aarde (ground)", "radiogolf (radio wave)", "afgestemd, in tune", "potentiaalverschil (potential difference)". Zelfinductie is bracketed in the opening link bracket ("self-inductance"). Pronouns are right: "haar stroom" and "zich ontlaadt" (de spoel), "als hij nooit vol raakt" and "zijn capaciteit" (de condensator), "Ze bevat" and "Ze kan" (de doos), "typ hem" and "hij begint bij $I_0$" (de stroom), "Zolang S gesloten is, voert hij" (de schakelaar), "haar $-L\,dI/dt$" (de oplossing), "haar grootste waarde" (de lading, de energie), "Geef haar" (de hoekfrequentie), "maakt ze" (de resonantie), "welk van de drie elementen".

Spotcheck (`docs/nl/tools/spotcheck.py`): four hits. Lines 98 ("Welke L en C") and 169 ("Welke R en C") follow the English Step titles, which are already known and being fixed in both languages. Lines 391 and 397 ("bij 1 rad/s", "bij 2 rad/s") are numbers with units, not maths. They are not findings.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "twee zwarte dozen die je vindt uit de stroom die ze opnemen" | minor | This says you find the boxes themselves. The English means you find out what is inside them from the current they draw. | "twee zwarte dozen waarvan je de inhoud bepaalt uit de stroom die ze opnemen" |
| 2 | Opgave 1(b), Stap "Het vermogen (vraag 6 van MIT)": "… en geeft die in het volgende kwart trillingstijd helemaal terug."; also Opgave 1(c), Stap "Het vermogen (vraag 8 van MIT)": "… en geeft die in het volgende kwart trillingstijd terug." | minor | "het volgende kwart trillingstijd" is grammatical but reads awkwardly. | "… en geeft die in het volgende kwart van de trillingstijd helemaal terug." (and the same in 1(c)) |
| 3 | Opgave 2(a), statement: "Loopt de stroom voor op de emk of achter, en wat zit er in de doos?" | minor | The word order is a little loose. "voor op … of achter" splits the pair. | "Loopt de stroom voor of achter op de emk, en wat zit er in de doos?" |
| 4 | Opgave 2(a), Stap "Welk element": "Achterlopen vraagt dat $\omega L$ wint" | minor | This is a calque of "A lag needs ωL to win". | "Voor achterlopen moet $\omega L$ winnen" |
| 5 | Opgave 2(b), "Het idee.": "Twee metingen, de amplitude en de fase, geven twee onbekenden, $R$ en $\omega L$." | minor | "geven twee onbekenden" reads as if the measurements create unknowns. The English means they determine them. | "Twee metingen, de amplitude en de fase, bepalen de twee onbekenden $R$ en $\omega L$." |
| 6 | Opgave 2(c), Controle: "… is hij erbij in fase en loopt hij erboven achter" | minor | "erbij in fase" is unclear Dutch for "in phase at it". | "… is hij bij de resonantiefrequentie in fase en loopt hij erboven achter" |
| 7 | Opgave 3(c), mistake hint of `eps*R2/R1`: "Dat is de exacte waarde als je de batterij laat staan." | minor | "laat staan" can also read as the idiom "let alone". The solution says "Met de batterij erbij". | "Dat is de exacte waarde als je de batterij meeneemt." |
| 8 | Opgave 3(c), "Het idee.": "De emk van de spoel houdt de stroom op gang door de grote nieuwe weerstand" | minor | "door" can be read as "by means of" the resistance. The English means "flowing through" it. | "De emk van de spoel houdt de stroom door de grote nieuwe weerstand op gang" |
| 9 | Opgave 3(c), Stap "Was de benadering terecht?": "… is $\varepsilon R_2/R_1$, precies $\varepsilon$ kleiner dan onze waarde." | minor | "precies" is true, but the English "by just ε" makes a different point: the difference is only ε, against a total of many times ε. | "… is $\varepsilon R_2/R_1$, maar $\varepsilon$ kleiner dan onze waarde." |
| 10 | Opgave 4(d), mistake hint of `2*pi*sqrt(L*C)`: "Dat is een volledige trillingstijd van de trilling."; Opgave 4(e), statement: "Noem $T$ de trillingstijd van de trilling." | minor | "trillingstijd van de trilling" repeats itself. The English "period of the oscillation" needs no second noun in Dutch. | "Dat is een volledige trillingstijd."; "Noem $T$ de trillingstijd." |

The translator's choices I was asked to judge are all acceptable.
- "de zwarte doos" (ze) is the usual Dutch term, with the right pronoun.
- "het schakelelement (circuit element)" is used in Dutch electronics. "de component" would also do.
- "de bobine (ignition coil)" is the standard Dutch word.
- "afgestemd" and "de afstemfrequentie" are standard radio Dutch. "(dan is de kring "afgestemd", in tune)" avoids a nested bracket and reads clearly.
- "de radiogolf" and "de zender" (a radio station) are both right.
- "naar aarde (ground)" is the correct electrical usage, in lower case and without "de".
- "het tijdgemiddelde", "de vrije trillingen", "sluit … kort (shorts out)" (as "kortsluiten" in TERMEN) and "de stationaire stroom" (as TERMEN) are all right.
- "de breedte van de vermogenspiek op halve hoogte" is clear. "halfwaardebreedte" would also be possible.
- "loopt achter/voor (op de emk)" matches driven-rlc-circuits.
- "trillingstijd" for both "cycle" and "period" is normal Dutch, and the lessons write "een kwart trillingstijd" the same way. The first-use bracket "(cycle)" is acceptable, although TERMEN pairs "trillingstijd" with "period".
- Leaving MIT's slip "volts per metre" in English inside quotes is right: it quotes the source's own words, as earlier 8.02 sets quote MIT.
- The "(reactances)" bracket on a wrong choice of p1-a1 is correct, because that choice is the first use of "reactantie" from the top of the page.
- "vraag N van MIT" is the form of the earlier 8.02 sets.

`unit` "H or F" changed to "H of F": safe. In `components/exercise/Answer.tsx` the `unit` prop is only displayed (line 195, `<span className="answer-unit">`). It is never passed to the checker in `lib/answers.ts`, which uses `value`, `tolerance` and `scale`. Only one other function reads it, `asksScaledUnit` in `lib/exercise-check.ts`, which looks for "× 10…" or a percentage. "H of F" matches neither, just as "H or F" did not. `lib/nl-parity.ts` lists `unit` among the translatable text keys. Other Dutch sets already translate unit words: "graden" (13 boxes), "radialen", "miljoen", "miljard", "windingen", "voet", "seconden", "per seconde", "liter per minuut", "gram".

Overall: a faithful and physically correct translation with no errors. Every answer box, choice and listed mistake matches the English, and the terms agree with the reviewed 8.02 lessons (inductance-and-lr-circuits, lc-and-rlc-circuits, driven-rlc-circuits) and Sets 1 to 6. The findings are language only: a few calques, two ambiguous phrases, one repeated noun and a slight shift of emphasis ("precies" for "just").

English page: no new notes beyond the plain-text maths already known (choices on lines 94–96, 168–171 and 567, Step titles on lines 118 and 189).

## Resolution (2026-12-03, by the translator)

1. Applied: "twee zwarte dozen waarvan je de inhoud bepaalt uit de stroom die ze opnemen".
2. Applied in 1(b) and 1(c): "in het volgende kwart van de trillingstijd".
3. Applied: "Loopt de stroom voor of achter op de emk, …".
4. Applied: "Voor achterlopen moet $\omega L$ winnen".
5. Applied: "… bepalen de twee onbekenden $R$ en $\omega L$." (inline maths unchanged in count).
6. Applied: "is hij bij de resonantiefrequentie in fase".
7. Applied: "als je de batterij meeneemt."
8. Applied: "houdt de stroom door de grote nieuwe weerstand op gang".
9. Applied: "maar $\varepsilon$ kleiner dan onze waarde."
10. Applied both: "Dat is een volledige trillingstijd."; "Noem $T$ de trillingstijd."

`unit` "H of F" kept (orchestrator).

English page changed (orchestrator's instruction), Dutch twin following with identical maths: Step titles "Which $L$ and $C$" and "Which $R$ and $C$ (MIT's Question 5)"; choices of p1-a1 now "$L = 0$ and $C = 0$ …", "$L$ infinitely large and $C = 0$ …", "$L = 0$ and $C$ infinitely large …". The remaining plain maths in those choices (1/(ωC)), in the p1-b2 choices (φ, π) and in the p3-c2 choice (ε, R₂ ≫ R₁) needs backslashes and stays plain text, per the rule for choices; the "rad/s" titles and choices are numbers with units and stay. No new symbol meanings were needed. translatedFrom updated to "c13cb5592c37".

parity.py: OK. spotcheck.py: 2 hits ("bij 1 rad/s", "bij 2 rad/s" in Step titles: units, false hits). content:check: 0 error(s), 0 warning(s). calc tests (8-02-problem-set-9): 77 passed. status: draft.

Orchestrator, 2026-12-03: fix pass and English dollar-sign changes checked (git diff, parity.py); `status: reviewed`.
