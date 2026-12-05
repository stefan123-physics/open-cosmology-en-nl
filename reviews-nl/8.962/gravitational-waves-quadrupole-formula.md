Reviewer: Opus. Pair: content/year-5/8.962/gravitational-waves-quadrupole-formula.mdx / content-nl/year-5/8.962/gravitational-waves-quadrupole-formula.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the two leadsTo lines), every heading, all fourteen Formula labels, the Plot labels, params and caption, the worked example (problem and four steps), the three square-bracket asides (tilde corrected to a bar, $c^4$ or $c^2$) and the round-bracket asides, the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way ("Niets: ... verdwijnen" right in quiz 1, "Hij wordt daar samengedrukt" in quiz 2, $\delta_{ij} - n_in_j$ in quiz 3, $1.3\times10^{-18}$ m in quiz 4), and no quiz choice, link text or bracketed aside carries a term bracket. "billions of light years" is "miljarden lichtjaren", right. The only stand-alone `\text{}` word, `\text{phase}` in the Plot params, became `\text{fase}`; `\text{TT}`, `\text{T}`, `\text{TF}`, `\text{rt}` are labels and stay. Pronouns are right: "de golf ... zijn voortplantingsrichting", "de ring ... hij", "de projectietensor ... hij is de metriek", "De tensorviriaalstelling ... Ze zet", "een samensmeltend dubbelsysteem ... zijn golfvorm ... meet het". Relative clauses checked: "begrippen van spoor die hier meespelen" (plural verb, attaches to "begrippen"), "de hogere, die in onderzoek ertoe doen" fine; "twee armen loodrecht op elkaar, die het best ..." is unclear (finding 5). Citations follow the earlier 8.962 pages: "(transcript, pagina's 1–2)" first, then "(pagina N)", never directly after a term bracket. No em dash, no abbreviation; numbers in prose are Dutch, maths keeps its points.

parity.py: `gravitational-waves-quadrupole-formula: OK`. spotcheck.py: no hits.

English physics checked and correct: the TT plane wave and its two polarizations; $\Gamma^\alpha{}_{00} = 0$ for a body at rest; $dt = \sqrt{1 + h_{xx}}\,dx$ and the round trip $2\epsilon(1 + \frac12 h_{xx})$; $R_{x0x0} = -\frac12\ddot h_{xx}$, $R_{y0y0} = +\frac12\ddot h_{xx}$, $R_{x0y0} = -\frac12\ddot h_{xy}$ and the deviation equations with their signs; the displacement formula and the ring pattern; the tensor virial theorem and $\bar h_{ij} = (4G/r)\cdot\frac12\ddot I_{ij} = (2G/r)\ddot I_{ij}$; $P_{ij}n_j = 0$, $\operatorname{tr}P = 2$; the trace-free part with $N = 2$; $c^4$ by dimensions ($\ddot I$ is mass times velocity squared); the binary ($I_{xx} = \frac{ma^2}{4}(1 + \cos 2\Omega t)$, TT $xx$ part $\frac12(\ddot I_{xx} - \ddot I_{yy})$, $\Omega^2 \approx 7962$ s⁻², $\Omega \approx 89.2$ rad/s, $f \approx 28.4$ Hz, $h \approx 6.36\times10^{-22}$, $\delta L \approx 1.28\times10^{-18}$ m, about $7.5\times10^{-4}$ of a proton diameter, "about a thousandth"). No English error. No plain-text maths in the English titles, labels or caption.

Points the task asked me to judge:
- "viersnelheid (four-velocity)": right. The English spells "four-velocity", so the main-list "de viersnelheid" applies (the 4-snelheid rule is for the digit form), as on the Dutch einstein-hilbert-action and parallel-transport pages. Accepted.
- "pluspolarisatie / kruispolarisatie" (quiz 2, caption, flashcard "Plus- en kruispolarisatie"): correct compounds, and "plus" / "kruis" in the bold naming sentence matches the English "plus" / "cross". Accepted.
- "de leidende multipool (leading multipole)": "leidende orde" is normal Dutch physics usage, so "de leidende multipool" is understood; "de multipool van laagste orde" would be plainer but is not needed. Accepted.
- "het spoorvrije deel (trace-free part)" next to "spoorloos" (traceless): the English itself uses two words here ("Traceless." as the step name, "trace-free part" for $a^{\text{TF}}$), and the Dutch mirrors that distinction. Accepted.
- "met zijn LIGO-pet op": the Dutch idiom "met de pet van ... op" means exactly "in his role as"; "naar eigen zeggen" carries "(Hughes notes)". Good choice. Accepted.
- "het gaststelsel (host galaxy)": understandable, but on this page "stelsel" also means reference frame ("vrij vallend stelsel", "TT-coördinaten"); finding 8.
- "sjablonen van golfvormen": correct, though "golfvormsjablonen" is the more natural compound (STIJL.md §2). Either is fine; I leave it. But the bracket for "golfvorm" belongs at its first use outside the aside (finding 10).
- Brackets left out inside asides: "storing met omgekeerd spoor", "golfvector", "connectie" and "dimensieanalyse" occur only inside asides on this page, so they rightly carry no bracket anywhere. "golfvorm" occurs again outside the aside ("zijn golfvorm geeft direct ..."), so the bracket goes there (finding 10).
- Shuffled source references: "(transcript, pagina's 1–2)" kept at the end of sentence 1, "De pagina gebruikt de signatuur (signature) ..." added to make the conventions sentence a sentence: same meaning. Accepted.
- Callout "(een latere ontwikkeling)": the English "(first done for ... in 2017, a later development)" became a clause after a semicolon with "(een latere ontwikkeling)" as the STIJL.md phrase; same claim, same date, still marked as later. Accepted, but see finding 9 for the name GW170817.
- Flashcard 3 "wisselt elke halve periode van richting" for "alternates every half cycle": "van richting" makes explicit what alternates (the axis of stretching); faithful. Accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Eén lichaam beweegt niet, paragraph 2: "Doen zwaartekrachtgolven dan niets? Nee:" | error | In Dutch, "Nee" after a negative question agrees with it ("No, they do nothing"); the English "No:" rejects the idea. The reader gets the opposite answer until the next clause. | "Doen zwaartekrachtgolven dan niets? Jawel: de berekening was, in de woorden van Hughes, "dom", ..." |
| 2 | Same sentence: "in het woord van Hughes" | minor | Calque of "in Hughes's word". | "in de woorden van Hughes" (as in the fix of 1) |
| 3 | Summary: "en dat is wat LIGO meet door de reistijd van laserlicht te meten" | minor | "meet ... te meten" repeats the verb. | "en dat is wat LIGO meet door de reistijd van laserlicht te bepalen" |
| 4 | Geodetische deviatie, sentence 1: "De tweede blik gebruikt geodetische deviatie" and the end of paragraph 1: "zodat er overblijft (pagina 9):" | minor | "blik" is a calque of "view"; "zodat er overblijft:" lacks a subject before the formula. | "De tweede benadering gebruikt geodetische deviatie"; "zodat dit overblijft (pagina 9):" |
| 5 | LIGO paragraph: "langs twee armen loodrecht op elkaar, die het best langs het pluspatroon zijn gericht" | minor | Reads as a statement that the arms are aligned best of all; the English means they are ideally aligned with the plus pattern. | "langs twee armen loodrecht op elkaar, bij voorkeur gericht langs het pluspatroon," |
| 6 | De golf van een bron berekenen, recipe (a): "in een willekeurige handige ijk met een willekeurige handige methode" | minor | "willekeurige handige" is awkward (willekeurig = arbitrary). | "in een ijk die goed uitkomt, met een methode die goed uitkomt" |
| 7 | Spoorloos, paragraph 2: "de verschillen tussen de begrippen van spoor die hier meespelen" | minor | "begrippen van spoor" is stiff. | "de verschillen tussen de soorten spoor die hier meespelen" |
| 8 | Callout: "van zijn gaststelsel (host galaxy)" | minor | "stelsel" also means reference frame on this page; "galaxy" is "het sterrenstelsel" (decision 12). | "van zijn moederstelsel (host galaxy)" or "van het sterrenstelsel waarin het ligt (host galaxy)" |
| 9 | Callout: "bij de samensmelting van neutronensterren GW170817 in 2017" | minor | The name follows "neutronensterren", so it reads as the name of the stars, not of the event. | "bij GW170817, de samensmelting van twee neutronensterren in 2017 (een latere ontwikkeling)" |
| 10 | Several places: "stralend" (paragraph 1), "het spoor" (Spoorloos, "Als het spoor eenmaal is verwijderd", first use outside an aside), "twee tijdafgeleiden" (after the quadrupole formula), "cirkelbaan" (worked example), "een samensmeltend dubbelsysteem" and "zijn golfvorm" (Callout) | minor | Subject terms without the English bracket at their first use outside an aside, label or title. | "stralend (radiative)"; "het spoor (trace)"; "twee tijdafgeleiden (time derivatives)"; "een cirkelbaan (circular orbit)"; "een samensmeltend dubbelsysteem (merging binary)"; "zijn golfvorm (waveform)" |

The translation is accurate, complete and reads as good graduate-level Dutch: the plane wave, the "dumb" single-body calculation, light timing, geodesic deviation, the ring and LIGO, and the four-step route to the quadrupole formula follow the English step by step, with every sign, count, number and quiz answer intact and the terms agreeing with the term list and the earlier 8.962 pages. One answer word reverses the meaning in Dutch ("Nee" after a negative question, finding 1); the rest are small wording points and a handful of missing first-use brackets.

## Term choices

Accepted for the 8.962 course standard (English → Dutch), new on this page:

| English | Dutch | Note |
|---|---|---|
| plus / cross polarization; plus / cross pattern | de pluspolarisatie / de kruispolarisatie; het plus- / kruispatroon | accepted |
| trace-free part (where the English says "trace-free", beside "traceless") | het spoorvrije deel (traceless stays "spoorloos") | accepted |
| leading multipole; higher multipoles | de leidende multipool; de hogere multipolen | accepted |
| in his LIGO hat | "met zijn LIGO-pet op" | accepted |
| round-trip time; leg (of the light path) | de reistijd heen en terug; het traject | accepted |
| waveform template | het sjabloon van een golfvorm / het golfvormsjabloon | accepted, either |
| host galaxy | het moederstelsel (not "gaststelsel" on a page that uses "stelsel" for frames) | finding 8 |
| face-on (a binary seen) | recht van voren gezien | accepted |
| Easter egg (in a problem set) | het "paasei" | accepted |
| answer "No" to a negative question ("Do they do nothing? No") | "Jawel" / "Toch wel" (never "Nee") | finding 1 |

## Resolution (2026-12-05, by the translator)

| # | What changed |
|---|---|
| 1 | Applied (error): "Doen zwaartekrachtgolven dan niets? Jawel: de berekening was, in de woorden van Hughes, "dom", ...". |
| 2 | Applied with 1: "in de woorden van Hughes". |
| 3 | Applied: summary "door de reistijd van laserlicht te bepalen". |
| 4 | Applied: "De tweede benadering gebruikt geodetische deviatie"; "zodat dit overblijft (pagina 9):". |
| 5 | Applied: "langs twee armen loodrecht op elkaar, bij voorkeur gericht langs het pluspatroon, en meet ...". |
| 6 | Applied: "in een ijk die goed uitkomt, met een methode die goed uitkomt;". |
| 7 | Applied: "de verschillen tussen de soorten spoor die hier meespelen". |
| 8 | Applied: "van zijn moederstelsel (host galaxy)". |
| 9 | Applied: "dat gebeurde voor het eerst bij GW170817, de samensmelting van twee neutronensterren in 2017 (een latere ontwikkeling)". |
| 10 | Applied: "stralend (radiative)"; "het spoor (trace)"; "twee tijdafgeleiden (time derivatives)"; "een cirkelbaan (circular orbit)"; "een samensmeltend dubbelsysteem (merging binary)"; "zijn golfvorm (waveform)". |

parity.py: OK. spotcheck.py: no hits. status: draft.
