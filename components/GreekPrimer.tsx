import type { GlossaryEntry } from "@/lib/symbols";
import type { Lang } from "@/lib/i18n/lang";

/**
 * The Greek alphabet and look-alike symbols, for the /symbols page (docs/SYMBOLS_PLAN.md, items 9–10).
 * Plain Unicode text, so it reads well aloud and scales with the reading options.
 */
const GREEK: [string, string, string, string][] = [
  ["Α", "α", "alpha", "AL-fa"],
  ["Β", "β", "beta", "BAY-ta or BEE-ta"],
  ["Γ", "γ", "gamma", "GAM-a"],
  ["Δ", "δ", "delta", "DEL-ta"],
  ["Ε", "ε, ϵ", "epsilon", "EP-si-lon"],
  ["Ζ", "ζ", "zeta", "ZAY-ta or ZEE-ta"],
  ["Η", "η", "eta", "AY-ta or EE-ta"],
  ["Θ", "θ", "theta", "THAY-ta or THEE-ta"],
  ["Ι", "ι", "iota", "eye-OH-ta"],
  ["Κ", "κ", "kappa", "KAP-a"],
  ["Λ", "λ", "lambda", "LAM-da"],
  ["Μ", "μ", "mu", "MYOO"],
  ["Ν", "ν", "nu", "NEW"],
  ["Ξ", "ξ", "xi", "KSEE or ZYE"],
  ["Ο", "ο", "omicron", "OM-i-kron"],
  ["Π", "π", "pi", "PIE"],
  ["Ρ", "ρ", "rho", "ROW"],
  ["Σ", "σ", "sigma", "SIG-ma"],
  ["Τ", "τ", "tau", "TOW (rhymes with cow)"],
  ["Υ", "υ", "upsilon", "UP-si-lon"],
  ["Φ", "φ, ϕ", "phi", "FYE or FEE"],
  ["Χ", "χ", "chi", "KYE"],
  ["Ψ", "ψ", "psi", "SIGH or PSY"],
  ["Ω", "ω", "omega", "oh-MAY-ga or oh-MEE-ga"],
];

const LOOK_ALIKES: [string, string][] = [
  ["ν and v", "ν is the Greek letter nu (a frequency, or a neutrino); v is the Latin letter v (a speed). Nu comes to a point at the bottom."],
  ["ρ and p", "ρ (rho) is a density; p is a pressure. Both appear in ρ + 3p/c². Rho has a tail below the line."],
  ["κ and k", "κ (kappa) and k (curvature) even appear together: for an open universe κ = −k."],
  ["χ and x", "χ (chi) has a long stroke below the line; x does not."],
  ["ω and w", "ω (omega) is rounded at the bottom; w is pointed."],
  ["ξ and ζ", "ξ (xi) has three bumps stacked up; ζ (zeta) is a single curl."],
  ["ϕ and φ; ε and ϵ", "Two ways of writing the same letter (phi; epsilon). They mean the same thing."],
  ["∝ and α", "∝ means “is proportional to” and sits on the line like =; α is the letter alpha."],
  ["ℓ, l and 1", "ℓ is a script l, used for lengths so that it is not mistaken for the number 1."],
  ["≈, ∼, ≃ and ∝", "≈ and ≃: close in value. ∼: the same order of magnitude (within a factor of a few). ∝: the same shape, up to a constant factor."],
  ["Δ and ∇", "Δ (capital delta) means “a change in”; ∇ (nabla, upside down) is the vector derivative “del”."],
  ["d, ∂ and δ", "d: an ordinary derivative or small step (dx). ∂: a partial derivative, other variables held fixed. δ: a small variation, or the density contrast in 8.902."],
  ["ħ and h", "ħ (h-bar) is Planck's constant divided by 2π."],
];

/** The Dutch table: the letters' Dutch names (as lib/speech-nl.ts says them) and a Dutch guide to saying them. */
const GREEK_NL: [string, string][] = [
  ["alfa", "AL-fa"],
  ["bèta", "BÈ-ta"],
  ["gamma", "GAM-ma"],
  ["delta", "DEL-ta"],
  ["epsilon", "EP-sie-lon"],
  ["zèta", "ZÈ-ta"],
  ["èta", "È-ta"],
  ["thèta", "TÈ-ta"],
  ["jota", "JO-ta"],
  ["kappa", "KAP-pa"],
  ["lambda", "LAMB-da"],
  ["mu", "MU"],
  ["nu", "NU"],
  ["ksi", "KSIE"],
  ["omikron", "O-mie-kron"],
  ["pi", "PIE"],
  ["rho", "RO"],
  ["sigma", "SIG-ma"],
  ["tau", "TAU (rijmt op dauw)"],
  ["ypsilon", "IP-sie-lon"],
  ["fi", "FIE"],
  ["chi", "CHIE (met de g van gaan)"],
  ["psi", "PSIE"],
  ["omega", "O-me-ga"],
];

const LOOK_ALIKES_NL: [string, string][] = [
  ["ν en v", "ν is de Griekse letter nu (een frequentie, of een neutrino); v is de Latijnse letter v (een snelheid). De nu loopt onderaan in een punt uit."],
  ["ρ en p", "ρ (rho) is een dichtheid; p is een druk. Beide staan in ρ + 3p/c². De rho heeft een staart onder de regel."],
  ["κ en k", "κ (kappa) en k (kromming) staan zelfs samen: voor een open heelal is κ = −k."],
  ["χ en x", "χ (chi) heeft een lange haal onder de regel; x niet."],
  ["ω en w", "ω (omega) is onderaan rond; w is puntig."],
  ["ξ en ζ", "ξ (ksi) heeft drie bogen boven elkaar; ζ (zèta) is één krul."],
  ["ϕ en φ; ε en ϵ", "Twee manieren om dezelfde letter te schrijven (fi; epsilon). Ze betekenen hetzelfde."],
  ["∝ en α", "∝ betekent “is evenredig met” en staat op de regel zoals =; α is de letter alfa."],
  ["ℓ, l en 1", "ℓ is een schrijfletter l, gebruikt voor lengtes zodat hij niet met het getal 1 wordt verward."],
  ["≈, ∼, ≃ en ∝", "≈ en ≃: dicht bij elkaar in waarde. ∼: dezelfde orde van grootte (binnen een factor van een paar). ∝: dezelfde vorm, op een constante factor na."],
  ["Δ en ∇", "Δ (hoofdletter delta) betekent “een verandering in”; ∇ (nabla, ondersteboven) is de vectorafgeleide “del”."],
  ["d, ∂ en δ", "d: een gewone afgeleide of een kleine stap (dx). ∂: een partiële afgeleide, met de andere variabelen vast. δ: een kleine variatie, of het dichtheidscontrast in 8.902."],
  ["ħ en h", "ħ (h streep) is de constante van Planck gedeeld door 2π."],
];

const TEXT = {
  en: {
    greek: "The Greek alphabet",
    intro:
      "Physics borrows Greek letters when it runs out of Latin ones. Here are all 24, with a guide to saying them (where two are given, both are common). Letters used on the site link to their entry in the glossary.",
    cols: ["Capital", "Small", "Name", "Say it"],
    lookalike: "Symbols that look alike",
  },
  nl: {
    greek: "Het Griekse alfabet",
    intro:
      "De natuurkunde leent Griekse letters als de Latijnse op zijn. Hier staan ze alle 24, met hoe je ze in het Nederlands uitspreekt. Letters die op de site voorkomen, linken naar hun kaart in de symbolenlijst.",
    cols: ["Hoofdletter", "Kleine letter", "Naam", "Uitspraak"],
    lookalike: "Symbolen die op elkaar lijken",
  },
};

export function GreekPrimer({ entries, hrefOf, lang = "en" }: { entries: GlossaryEntry[]; hrefOf: (id: string) => string; lang?: Lang }) {
  const t = TEXT[lang];
  const rows = GREEK.map(([cap, small, name, say], i): [string, string, string, string] =>
    lang === "en" ? [cap, small, name, say] : [cap, small, GREEK_NL[i][0], GREEK_NL[i][1]]
  );
  const lookAlikes = lang === "en" ? LOOK_ALIKES : LOOK_ALIKES_NL;
  const usedGlyph = new Map<string, string>();
  for (const e of entries) for (const g of e.glyphs) usedGlyph.set(g, e.id);
  const linkFor = (chars: string) => chars.split(", ").map((c) => usedGlyph.get(c)).find(Boolean);
  return (
    <>
      <section aria-labelledby="greek-title">
        <h2 id="greek-title">{t.greek}</h2>
        <p>{t.intro}</p>
        <div>
          <table className="greek-table">
            <thead>
              <tr>
                {t.cols.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([cap, small, name, say]) => {
                const id = linkFor(small) ?? linkFor(cap);
                return (
                  <tr key={name}>
                    <td className="greek-glyph">{cap}</td>
                    <td className="greek-glyph">{small}</td>
                    <td>{id ? <a href={hrefOf(id)}>{name}</a> : name}</td>
                    <td>{say}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="lookalike-title">
        <h2 id="lookalike-title">{t.lookalike}</h2>
        <dl className="lookalikes">
          {lookAlikes.map(([pair, text]) => (
            <div key={pair}>
              <dt>{pair}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
