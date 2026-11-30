/**
 * `npm run test:parity`: the Dutch parity check (lib/nl-parity.ts, docs/DUTCH-PLAN.md §3.4) on a small English page
 * and translations of it: a faithful one must pass, each changed piece of physics must fail.
 */
import type { Page } from "../lib/content";
import type { DutchPage } from "../lib/content-nl";
import { checkParity, maskWords, proseNumbers } from "../lib/nl-parity";

const EN = `The light left at $t = 0$ and is now 29 billion light-years away, about 20,000 Mpc or 9.7 units.

## Computing it

<Formula label="Light" tex="\\frac{dx}{dt} = \\frac{c}{a(t)}" cite="reading1" at="p. 17" />

<Plot variable="t" domain={[0, 1]} range={[0, 3.2]} xLabel="time t" yLabel="distance"
  curves={[{ expr: "3*t^(2/3) - 3*t", label: "the light ray" }]}
  points={[{ x: 0.2963, y: 0.4444, label: "farthest point" }]}
  caption="Computed from $a \\propto t^{2/3}$. It turns at $t = (2/3)^3 t_0$." />

<WorkedExample title="How far?">
<Problem>Use $H_0 = 67.3$ km/s/Mpc.</Problem>
<Step title="Hubble length">$c/H_0 = 4450$ Mpc.</Step>
</WorkedExample>

<Answer id="h" label="Horizon $\\ell$" value="8.9" tolerance="2%" unit="Gpc" choices={["yes", "no"]} />

## Summary

- It is $3ct_0$.
`;

const NL = `Het licht vertrok op $t = 0$ en staat nu 29 miljard lichtjaar weg, ongeveer 20 000 Mpc of 9,7 eenheden.

## De berekening

<Formula label="Licht" tex="\\frac{dx}{dt} = \\frac{c}{a(t)}" cite="reading1" at="p. 17" />

<Plot variable="t" domain={[0, 1]} range={[0, 3.2]} xLabel="tijd t" yLabel="afstand"
  curves={[{ expr: "3*t^(2/3) - 3*t", label: "de lichtstraal" }]}
  points={[{ x: 0.2963, y: 0.4444, label: "verste punt" }]}
  caption="Het keert om op $t = (2/3)^3 t_0$, berekend uit $a \\propto t^{2/3}$." />

<WorkedExample title="Hoe ver?">
<Problem>Gebruik $H_0 = 67.3$ km/s/Mpc.</Problem>
<Step title="Hubble-lengte">$c/H_0 = 4450$ Mpc.</Step>
</WorkedExample>

<Answer id="h" label="Horizon $\\ell$" value="8.9" tolerance="2%" unit="Gpc" choices={["ja", "nee"]} />

## Samenvatting

- Het is $3ct_0$.
`;

const page = {
  slug: "t",
  body: EN,
  title: "The horizon at 3 times",
  summary: "Why 3?",
  quiz: [{ question: "Is it $3ct_0$?", choices: ["$ct_0$", "$3ct_0$"], answer: 1, explanation: "Yes, 3." }],
  flashcards: undefined,
  leadsTo: [],
} as unknown as Page;
const fm = {
  translatedFrom: "000000000000",
  status: "draft" as const,
  title: "De horizon op 3 keer",
  summary: "Waarom 3?",
  quiz: [{ question: "Is het $3ct_0$?", choices: ["$ct_0$", "$3ct_0$"], explanation: "Ja, 3." }],
  leadsTo: [],
};
const dutch = (body: string, f: Partial<typeof fm> = {}): DutchPage => ({ slug: "t", file: "t", body, fm: { ...fm, ...f }, stale: false });

/** [name, Dutch body change (from → to), should it fail?] */
const CASES: [string, string, string, boolean][] = [
  ["faithful translation", "", "", false],
  ["prose number changed", "29 miljard", "30 miljard", true],
  ["prose number written as a word", "29 miljard", "negenentwintig miljard", true],
  ["Dutch thousands with a point", "20 000 Mpc", "20.000 Mpc", true],
  ["formula tex", "\\frac{c}{a(t)}", "\\frac{2c}{a(t)}", true],
  ["formula citation", 'at="p. 17"', 'at="p. 18"', true],
  ["formula label text", 'label="Licht"', 'label="Het licht"', false],
  ["plot expression", '{ expr: "3*t^(2/3) - 3*t"', '{ expr: "3*t^(2/3) - 2*t"', true],
  ["plot point", "x: 0.2963", "x: 0.3", true],
  ["plot domain", "domain={[0, 1]}", "domain={[0, 2]}", true],
  ["curve label text", '"de lichtstraal"', '"lichtstraal"', false],
  ["caption maths", "$t = (2/3)^3 t_0$", "$t = (1/3)^3 t_0$", true],
  ["inline maths", "$H_0 = 67.3$", "$H_0 = 67.4$", true],
  ["answer value", 'value="8.9"', 'value="8.8"', true],
  ["answer tolerance", 'tolerance="2%"', 'tolerance="5%"', true],
  ["answer choices count", '["ja", "nee"]', '["ja"]', true],
  ["answer label maths", 'label="Horizon $\\ell$"', 'label="Horizon $L$"', true],
  ["section dropped", "## Samenvatting", "Samenvatting", true],
  ["step turned into a callout", '<Step title="Hubble-lengte">$c/H_0 = 4450$ Mpc.</Step>', '<Callout title="Hubble-lengte">$c/H_0 = 4450$ Mpc.</Callout>', true],
  ["not valid MDX", "<Problem>", "<Problem", true],
];

let failed = 0;
const report = (ok: boolean, name: string, detail: string) => {
  if (!ok) failed++;
  console.log(`${ok ? "✓" : "✖"} ${name}${ok ? "" : `: ${detail}`}`);
};

(async () => {
  for (const [name, from, to, shouldFail] of CASES) {
    if (from && !NL.includes(from)) {
      report(false, name, `test text "${from}" not found`);
      continue;
    }
    const problems = await checkParity(page, dutch(from ? NL.replace(from, to) : NL));
    report(problems.length > 0 === shouldFail, name, problems.join(" | ") || "passed, should fail");
  }
  const q = await checkParity(page, dutch(NL, { quiz: [{ question: "Is het $3ct_0$?", choices: ["$ct_0$", "$4ct_0$"], explanation: "Ja, 3." }] }));
  report(q.length > 0, "quiz maths changed", "passed, should fail");
  const t = await checkParity(page, dutch(NL, { title: "De horizon op drie keer" }));
  report(t.length > 0, "title number written as a word", "passed, should fail");

  const nums: [string, "en" | "nl", string[]][] = [
    ["20,000 and 3.14", "en", ["20000", "3.14"]],
    ["20 000 en 3,14", "nl", ["20000", "3.14"]],
    ["1, 2 en 3", "nl", ["1", "2", "3"]],
    ["in 1929 en $x = 2,5$", "nl", ["1929"]],
    ["384 400 km", "en", ["384400"]],
    ["3,24 rather than 3.24", "en", ["3.24", "3.24"]],
    ["in the early 1800s", "en", ["19"]],
    ["aan het begin van de 19e eeuw", "nl", ["19"]],
    ["de 3-sfeer (3-sphere) en de 2-sfeer", "nl", ["3", "2"]],
  ];
  // Words in a free-standing \text{} may be translated; units, labels after _ or ^ and numbers may not.
  const masks: [string, string, boolean][] = [
    ["v = \\frac{\\text{distance}}{\\text{time}}", "v = \\frac{\\text{afstand}}{\\text{tijd}}", true],
    ["a \\quad\\text{so}\\quad b", "a \\quad\\text{dus}\\quad b", true],
    ["6.0\\ \\text{m/s}", "6.0\\ \\text{m/sec}", false],
    ["20\\ \\text{km}", "20\\ \\text{m}", false],
    ["T_\\text{CMB}", "T_\\text{KAS}", false],
    ["E^{\\text{kin}}", "E^{\\text{kinetisch}}", false],
    ["t = 5\\ \\text{years}", "t = 5\\ \\text{jaar}", true],
    ["\\text{2 m}", "\\text{3 m}", false],
  ];
  for (const [en, nl, same] of masks) {
    const eq = maskWords(en) === maskWords(nl);
    report(eq === same, `\\text{} words: ${en} vs ${nl}`, `${maskWords(en)} | ${maskWords(nl)}`);
  }
  for (const [text, lang, want] of nums) {
    const got = proseNumbers(text, lang);
    report(JSON.stringify(got) === JSON.stringify(want), `numbers in "${text}"`, `got ${JSON.stringify(got)}`);
  }
  console.log(failed ? `\n${failed} failed` : "\nall passed");
  process.exit(failed ? 1 : 0);
})();
