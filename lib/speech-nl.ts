import type { SpeechWords } from "./speech";

/**
 * Dutch words for lib/speech.ts (docs/DUTCH-PLAN.md §3.7): what read-aloud and the "In words" lines say when a page is
 * in Dutch, either a translated page of the site or a page the browser translated (Phase 0). The structure rules
 * (grouping, fractions, powers, units) stay in lib/speech.ts; only the words differ. Dutch symbol names will come from
 * data/symbols-nl.json (Account A); until a symbol has one, its English registry name is put into Dutch word by word
 * (dutchName below), so "H nought" is "H nul" and "a double dot" "a twee punt".
 */

/** Greek letters as Dutch speakers name them. */
const GREEK: Record<string, string> = {
  alpha: "alfa", beta: "bèta", gamma: "gamma", delta: "delta", epsilon: "epsilon", varepsilon: "epsilon", zeta: "zèta",
  eta: "èta", theta: "thèta", vartheta: "thèta", iota: "jota", kappa: "kappa", lambda: "lambda", mu: "mu", nu: "nu",
  xi: "ksi", omicron: "omikron", pi: "pi", rho: "rho", varrho: "rho", sigma: "sigma", tau: "tau", upsilon: "ypsilon",
  phi: "fi", varphi: "fi", chi: "chi", psi: "psi", omega: "omega",
};

/** Whole phrases of the English registry names (relations and the like), before the word-by-word step. Longest first. */
const PHRASES: [RegExp, string][] = (
  [
    ["is less than or equal to", "is kleiner dan of gelijk aan"],
    ["is greater than or equal to", "is groter dan of gelijk aan"],
    ["is much less than", "is veel kleiner dan"],
    ["is much greater than", "is veel groter dan"],
    ["is less than about", "is kleiner dan ongeveer"],
    ["is greater than about", "is groter dan ongeveer"],
    ["is approximately", "is ongeveer"],
    ["is proportional to", "is evenredig met"],
    ["is defined as", "is gedefinieerd als"],
    ["is of order", "is van de orde"],
    ["is not equal to", "is niet gelijk aan"],
    ["is equivalent to", "is equivalent met"],
    ["is identical to", "is identiek aan"],
    ["less than or equal to", "kleiner dan of gelijk aan"],
    ["greater than or equal to", "groter dan of gelijk aan"],
    ["less than", "kleiner dan"],
    ["greater than", "groter dan"],
    ["tends to", "gaat naar"],
    ["goes to", "gaat naar"],
    ["loop integral", "kringintegraal"],
    ["which gives", "wat geeft"],
    ["ground state", "grondtoestand"],
    ["white dwarf", "witte dwerg"],
    ["black hole", "zwart gat"],
    ["line of sight", "gezichtslijn"],
    ["double dot", "twee punt"],
    ["double prime", "twee accent"],
    ["triple prime", "drie accent"],
    ["h bar", "h streep"],
    ["absolute value of", "absolute waarde van"],
    ["the square root of", "de wortel uit"],
    ["square root of", "wortel uit"],
    ["the sum of", "de som van"],
    ["the product of", "het product van"],
  ] as [string, string][]
).map(([en, nl]) => [new RegExp(`\\b${en}\\b`, "g"), nl]);

/** Single words of the English registry names. Anything not listed is left as it is (a letter, an abbreviation). */
const WORDS: Record<string, string> = {
  ...GREEK,
  capital: "hoofdletter", sub: "index", nought: "nul", zero: "nul", one: "één", two: "twee", three: "drie", four: "vier",
  five: "vijf", six: "zes", seven: "zeven", eight: "acht", nine: "negen", ten: "tien", sixty: "zestig", hundred: "honderd",
  dot: "punt", prime: "accent", hat: "dakje", bar: "streep", tilde: "tilde", star: "ster", vector: "vector", double: "dubbel",
  minus: "min", plus: "plus", or: "of", and: "en", of: "van", the: "de", to: "naar", in: "in", out: "uit", from: "van",
  is: "is", than: "dan", at: "bij", per: "per", over: "gedeeld door", times: "maal", equals: "is",
  initial: "begin", final: "eind", total: "totaal", tot: "tot", max: "max", min: "min", partial: "partieel", del: "del",
  nabla: "nabla", comma: "komma", perpendicular: "loodrecht", perp: "loodrecht", parallel: "parallel", ell: "el",
  infinity: "oneindig", degrees: "graden", degree: "graad", solar: "zon", sun: "zon", earth: "aarde", moon: "maan",
  effective: "effectief", observed: "waargenomen", average: "gemiddeld", horizon: "horizon", turnaround: "omkeer",
  state: "toestand", top: "top", system: "systeem", sys: "sys", external: "extern", shell: "schil", emitted: "uitgezonden",
  script: "schrijfletter", free: "vrij", centre: "middelpunt", center: "middelpunt", up: "op", down: "neer", mass: "massa",
  half: "half", halves: "halve", less: "kleiner", greater: "groter", absolute: "absoluut", value: "waarde", net: "netto",
  now: "nu", today: "vandaag", end: "eind", conservative: "conservatief", bath: "bad", after: "na", before: "voor",
  new: "nieuw", even: "even", odd: "oneven", about: "ongeveer", equal: "gelijk", equivalent: "equivalent",
  equality: "gelijkheid", arc: "boog", rope: "touw", non: "niet", inverse: "invers",
  vacuum: "vacuüm", matter: "materie", radiation: "straling", critical: "kritiek", dark: "donker", energy: "energie",
  kinetic: "kinetisch", potential: "potentiaal", electric: "elektrisch", magnetic: "magnetisch", field: "veld",
  given: "gegeven", squared: "kwadraat", cubed: "tot de derde", transpose: "getransponeerd", dagger: "dagger",
  inner: "binnen", outer: "buiten", left: "links", right: "rechts", real: "reëel", imaginary: "imaginair", part: "deel",
  // Functions, as Dutch lecturers say them.
  sine: "sinus", sin: "sinus", cos: "cosinus", cosine: "cosinus", tan: "tangens", tangent: "tangens", cot: "cotangens",
  secant: "secans", sec: "secans", csc: "cosecans", sinh: "sinus hyperbolicus", cosh: "cosinus hyperbolicus",
  tanh: "tangens hyperbolicus", coth: "cotangens hyperbolicus", integral: "integraal", determinant: "determinant",
  limit: "limiet", gradient: "gradiënt", dimension: "dimensie", product: "product", which: "wat", gives: "geeft",
  then: "dan", with: "met", along: "langs", both: "beide", for: "voor", inside: "binnen", outside: "buiten",
  // Common words in symbol labels; a symbol's own Dutch name in data/symbols-nl.json always comes first.
  masses: "massa's", hydrogen: "waterstof", helium: "helium", fall: "val", small: "klein", escape: "ontsnapping",
  states: "toestanden", mechanical: "mechanisch", term: "term", point: "punt", equilibrium: "evenwicht",
  rotational: "rotatie", rotation: "rotatie", enclosed: "ingesloten", light: "licht", strong: "sterk",
  component: "component", sequence: "reeks", phase: "fase", line: "lijn", gravity: "zwaartekracht", exact: "exact",
  lower: "onder", upper: "boven", threshold: "drempel", orbit: "baan", vibrational: "vibratie", surface: "oppervlak",
  internal: "intern", satellite: "satelliet", emission: "emissie", fluid: "vloeistof", peak: "piek",
  relativistic: "relativistisch", mid: "midden", cross: "kruis", electron: "elektron", electrons: "elektronen",
  protons: "protonen", neutron: "neutron", recombination: "recombinatie", proper: "eigen", mean: "gemiddeld",
  air: "lucht", incident: "inkomend", galaxy: "sterrenstelsel", galaxies: "sterrenstelsels", stars: "sterren",
  dwarf: "dwerg", white: "wit", water: "water", physical: "fysisch", rest: "rust", sphere: "bol", hole: "gat",
  comoving: "meebewegend", decoupling: "ontkoppeling", decay: "verval", baryonic: "baryonisch", spring: "veer",
  linear: "lineair", inertial: "inertiaal", event: "gebeurtenis", sound: "geluid", visible: "zichtbaar",
  infrared: "infrarood", natural: "natuurlijk", thousand: "duizend", sixteen: "zestien", thirty: "dertig",
  ninety: "negentig", oscillation: "oscillatie", fusion: "fusie", atmospheric: "atmosferisch", model: "model",
  wall: "wand", frame: "stelsel", side: "zijde", cloud: "wolk", fast: "snel", slow: "langzaam", full: "vol", old: "oud",
  main: "hoofd", group: "groep", binding: "binding", loop: "lus", ball: "bal", ice: "ijs", flight: "vlucht",
};

const nameCache = new Map<string, string>();
/** An English registry name in Dutch: phrases first, then word by word; letters and unknown words stay. */
export function dutchName(english: string): string {
  const hit = nameCache.get(english);
  if (hit !== undefined) return hit;
  // Phrases become placeholders first, so the word step cannot touch their Dutch words ("of" in "kleiner dan of").
  const done: string[] = [];
  let s = english;
  for (const [re, nl] of PHRASES) s = s.replace(re, () => `\uE001${done.push(nl) - 1}\uE002`);
  s = s
    .replace(/[A-Za-z]{2,}/g, (w) => (Object.hasOwn(WORDS, w) ? WORDS[w] : Object.hasOwn(WORDS, w.toLowerCase()) ? WORDS[w.toLowerCase()] : w))
    .replace(/\uE001(\d+)\uE002/g, (_, k: string) => done[+k]);
  nameCache.set(english, s);
  return s;
}

/** Unit abbreviations: [after 1, after any other number]. Dutch keeps most units singular ("5 meter", "5 jaar"). */
const UNITS: Record<string, [string, string]> = {
  m: ["meter", "meter"], s: ["seconde", "seconden"], min: ["minuut", "minuten"], h: ["uur", "uur"], hr: ["uur", "uur"],
  d: ["dag", "dagen"], yr: ["jaar", "jaar"], yrs: ["jaar", "jaar"], Myr: ["miljoen jaar", "miljoen jaar"],
  Gyr: ["miljard jaar", "miljard jaar"], kyr: ["duizend jaar", "duizend jaar"], g: ["gram", "gram"], K: ["kelvin", "kelvin"],
  N: ["newton", "newton"], J: ["joule", "joule"], W: ["watt", "watt"], Pa: ["pascal", "pascal"], Hz: ["hertz", "hertz"],
  pc: ["parsec", "parsec"], kpc: ["kiloparsec", "kiloparsec"], Mpc: ["megaparsec", "megaparsec"], Gpc: ["gigaparsec", "gigaparsec"],
  ly: ["lichtjaar", "lichtjaar"], AU: ["astronomische eenheid", "astronomische eenheden"],
  au: ["astronomische eenheid", "astronomische eenheden"], eV: ["elektronvolt", "elektronvolt"],
  keV: ["kilo-elektronvolt", "kilo-elektronvolt"], MeV: ["mega-elektronvolt", "mega-elektronvolt"],
  GeV: ["giga-elektronvolt", "giga-elektronvolt"], TeV: ["tera-elektronvolt", "tera-elektronvolt"], erg: ["erg", "erg"],
  ergs: ["erg", "erg"], sr: ["steradiaal", "steradialen"], rad: ["radiaal", "radialen"], mol: ["mol", "mol"],
  A: ["ampère", "ampère"], V: ["volt", "volt"], C: ["coulomb", "coulomb"], T: ["tesla", "tesla"], "Å": ["ångström", "ångström"],
  L: ["liter", "liter"], cal: ["calorie", "calorieën"], F: ["farad", "farad"], "Ω": ["ohm", "ohm"], S: ["siemens", "siemens"],
  Wb: ["weber", "weber"], Wh: ["wattuur", "wattuur"], Gy: ["gray", "gray"], Sv: ["sievert", "sievert"],
  Bq: ["becquerel", "becquerel"], dB: ["decibel", "decibel"], u: ["atomaire massa-eenheid", "atomaire massa-eenheden"],
  year: ["jaar", "jaar"], years: ["jaar", "jaar"], "light-year": ["lichtjaar", "lichtjaar"], "light-years": ["lichtjaar", "lichtjaar"],
};
/** The same prefixed units as in English (lib/speech.ts PREFIXED): "kV" is "kilovolt", "ms" "milliseconde". */
const PREFIXED = new Set(["m", "g", "s", "N", "J", "W", "Wh", "Pa", "Hz", "V", "A", "C", "F", "T", "Wb", "Ω", "S", "Gy", "Sv", "Bq", "L"]);
const PREFIXES: Record<string, string> = {
  T: "tera", G: "giga", M: "mega", k: "kilo", c: "centi", m: "milli", "μ": "micro", n: "nano", p: "pico", f: "femto",
};
function unit(t: string): { one: string; many: string } | undefined {
  if (Object.hasOwn(UNITS, t)) return { one: UNITS[t][0], many: UNITS[t][1] };
  const base = t.slice(1);
  if (Object.hasOwn(PREFIXES, t[0]) && PREFIXED.has(base) && Object.hasOwn(UNITS, base))
    return { one: PREFIXES[t[0]] + UNITS[base][0], many: PREFIXES[t[0]] + UNITS[base][1] };
  return undefined;
}

const NUMBERS = ["nul", "een", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen"];
const PARTS = ["", "", "half", "derde", "kwart", "vijfde", "zesde", "zevende", "achtste", "negende", "tiende"];

export const NL_WORDS: SpeechWords = {
  lang: "nl",
  marks: {
    grpOpen: " de grootheid ",
    grpOfOpen: " van de grootheid ",
    grpClose: " , ",
    grpCloseAll: " , alles ",
    grpAllOver: " , alles gedeeld door ",
    grpOver: " gedeeld door ",
    grpPow: " tot de macht ",
    grpPowEnd: " , einde macht , ",
    grpRoot: " de wortel uit ",
    grpNth: " de wortel van orde ",
    grpNthEnd: " ",
    grpRootN: " uit ",
    grpRootEnd: " , einde wortel , ",
    grpTimes: " , maal ",
  },
  groupMarks: /\bde grootheid\b|\beinde macht\b|\beinde wortel\b/g,
  extra: {
    Sigma: "hoofdletter sigma", Theta: "hoofdletter thèta", Phi: "hoofdletter fi", Psi: "hoofdletter psi", Pi: "hoofdletter pi",
    Xi: "hoofdletter ksi", eta: "èta", upsilon: "ypsilon", iota: "jota",
    exp: "exp", ldots: "enzovoort", cdots: "enzovoort", dots: "enzovoort", vdots: "enzovoort", ddots: "enzovoort langs de diagonaal",
    mapsto: "wordt afgebeeld op", iff: "dan en slechts dan als", mid: "gegeven", otimes: "tensor", coth: "coth", uparrow: "op",
    downarrow: "neer", implies: "impliceert", min: "het minimum van", max: "het maximum van", dim: "de dimensie van",
  },
  name: dutchName,
  // 50{,}000 is fifty thousand, never "50 komma 000"; decimal points become commas ("0,3" is "nul komma drie").
  thousands: "",
  decimalComma: true,
  capital: "hoofdletter",
  capitalRe: /^hoofdletter\b/,
  nought: "nul",
  todayRe: /\bnul\b|\bvandaag\b/,
  unit,
  // Dutch voices read a lone letter after a number as a unit too ("5 m" as "5 meter"): spelled as Dutch letter names.
  spelled: {
    m: "em", s: "es", g: "gee", K: "kaa", N: "en", J: "jee", W: "wee", A: "aa", V: "vee", C: "cee", T: "tee", H: "haa",
    F: "ef", L: "el", l: "el", h: "haa", d: "dee", a: "aa",
  },
  fraction: (n, d) => (n === 1 ? `een ${PARTS[d]}` : d === 2 ? `${NUMBERS[n]} halve` : `${NUMBERS[n]} ${PARTS[d]}`),
  w: {
    script: "schrijfletter", minOver: "het minimum over", maxOver: "het maximum over", of: "van", dagger: "dagger", transpose: "getransponeerd",
    choose: "boven", matrixElement: "het matrixelement van", between: "tussen", and: "en", innerProduct: "het inproduct van",
    ket: "ket", bra: "bra", to: "tot", or: "of", when: "als", evaluatedAt: "geëvalueerd in", absOf: "de absolute waarde van",
    normOf: "de norm van", fromRight: "van rechts", fromLeft: "van links", plus: "plus", minus: "min", star: "ster",
    over: "gedeeld door", given: "gegeven", doubleFactorial: "dubbele faculteit", factorial: "faculteit",
    reals: "de reële getallen", complexes: "de complexe getallen", blackboard: "dubbelgestreept", scriptLetter: "schrijfletter",
    sqrtOf: "de wortel uit", intOp: "de integraal", prodOp: "het product", sumOp: "de som", from: "van", upTo: "tot",
    overRegion: "over", inverse: "invers", degrees: "graden", dotProduct: "inproduct", cross: "uitproduct",
    superscript: "superscript", prime: "accent", sub: "index", oneHalf: "een half", limitAs: "de limiet voor",
    vector: "vector", hat: "dakje", doubleDot: "twee punt", dot: "punt", bar: "streep", tilde: "tilde", squared: "kwadraat",
    cubed: "tot de derde", toPower: "tot de macht", equals: "is", lessThan: "kleiner dan", greaterThan: "groter dan",
    per: "per",
  },
};
