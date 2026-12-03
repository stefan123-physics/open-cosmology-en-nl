/**
 * What the Vercel team has used and cost so far this billing period (docs/VERCEL-USAGE.md, "Tracking the cost").
 *
 *   npm run usage                     current billing period, per service, per project and per day
 *   npm run usage -- --days 90        a longer window (all periods inside it)
 *   npm run usage -- --file x.jsonl   read a saved response instead of calling Vercel (for testing)
 *
 * Reads GET https://api.vercel.com/v1/billing/charges (FOCUS v1.3 JSONL, one row per service, day and region; Pro
 * plan). Needs a Vercel access token with read access to the team, in VERCEL_USAGE_TOKEN, and the team in VERCEL_TEAM
 * (its id "team_…" or its slug). Both may live in ~/.config/open-cosmology/vercel-usage.env (KEY=value lines), which
 * is outside the repository: never put the token in the repository or in a page. Each raw response is saved to
 * ~/.local/share/open-cosmology/usage/ so later runs can compare. Nothing here runs in the build or on the site.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

type Row = Record<string, unknown>;

const HOME = os.homedir();
const ENV_FILE = path.join(HOME, ".config", "open-cosmology", "vercel-usage.env");
const SAVE_DIR = path.join(HOME, ".local", "share", "open-cosmology", "usage");
const PRO_FEE_USD = 20;

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

function loadEnvFile() {
  if (!fs.existsSync(ENV_FILE)) return;
  for (const line of fs.readFileSync(ENV_FILE, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const num = (v: unknown) => (v === null || v === undefined || v === "null" ? 0 : Number(v) || 0);
const day = (iso: unknown) => String(iso ?? "").slice(0, 10);
const usd = (n: number) => `$${n.toFixed(2)}`;

function project(row: Row): string {
  const tags = row.Tags;
  if (tags && typeof tags === "object") {
    const t = tags as Record<string, string>;
    return t.ProjectName ?? t.projectName ?? t.ProjectId ?? "(team)";
  }
  if (typeof tags === "string" && tags.startsWith("{")) {
    try {
      const t = JSON.parse(tags) as Record<string, string>;
      return t.ProjectName ?? t.projectName ?? t.ProjectId ?? "(team)";
    } catch {
      /* fall through */
    }
  }
  return "(team)";
}

function fmtQty(q: number, unit: string): string {
  if (!unit || unit === "null") return "";
  const u = unit.toLowerCase();
  if (u === "bytes" || u === "byte") return q >= 1e9 ? `${(q / 1e9).toFixed(2)} GB` : `${(q / 1e6).toFixed(1)} MB`;
  if (u === "gb" || u === "gigabytes") return `${q.toFixed(2)} GB`;
  return `${q >= 1e6 ? (q / 1e6).toFixed(2) + " M" : q >= 1e3 ? (q / 1e3).toFixed(1) + " k" : String(Math.round(q))} ${unit}`;
}

function table(rows: string[][]) {
  const w = rows[0].map((_, c) => Math.max(...rows.map((r) => r[c].length)));
  for (const r of rows) console.log(r.map((cell, c) => (c === 0 ? cell.padEnd(w[c]) : cell.padStart(w[c]))).join("   "));
}

async function fetchCharges(from: Date, to: Date): Promise<string> {
  const token = process.env.VERCEL_USAGE_TOKEN;
  const team = process.env.VERCEL_TEAM;
  if (!token || !team) {
    console.error(
      `Set VERCEL_USAGE_TOKEN and VERCEL_TEAM (environment, or ${ENV_FILE}).\n` +
        "Token: Vercel → Account Settings → Tokens → Create, scope: the team, a short expiry. Team: Settings → General → Team ID.",
    );
    process.exit(2);
  }
  const q = new URLSearchParams({ from: from.toISOString(), to: to.toISOString() });
  q.set(team.startsWith("team_") ? "teamId" : "slug", team);
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(`https://api.vercel.com/v1/billing/charges?${q}`, {
      headers: { Authorization: `Bearer ${token}`, "Accept-Encoding": "gzip" },
    });
    if (res.ok) return res.text();
    if ((res.status === 429 || res.status === 503 || res.status >= 500) && attempt < 3) {
      const wait = Number(res.headers.get("retry-after")) || 5 * attempt;
      console.error(`Vercel answered ${res.status}; trying again in ${wait} s.`);
      await new Promise((r) => setTimeout(r, wait * 1000));
      continue;
    }
    const body = (await res.text()).slice(0, 300);
    const hint =
      res.status === 401 ? "the token is wrong or expired" :
      res.status === 403 ? "the token cannot read this team's billing" :
      res.status === 404 ? "no charges in this window, or the endpoint is not enabled for this team" : "see the message";
    console.error(`Vercel answered ${res.status} (${hint}): ${body}`);
    process.exit(1);
  }
  throw new Error("unreachable");
}

async function main() {
  loadEnvFile();
  // Vercel accepts a range of less than one year.
  const days = Math.min(364, Math.max(1, Number(arg("days") ?? 40)));
  const file = arg("file");
  const to = new Date();
  const from = new Date(to.getTime() - days * 86400_000);

  let text: string;
  if (file) text = fs.readFileSync(file, "utf8");
  else {
    text = await fetchCharges(from, to);
    fs.mkdirSync(SAVE_DIR, { recursive: true });
    fs.writeFileSync(path.join(SAVE_DIR, `${to.toISOString().slice(0, 10)}.jsonl`), text);
  }
  const all: Row[] = text.split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l) as Row);
  if (all.length === 0)
    return console.log(
      `No charges in the last ${days} days. Vercel sends rows only for paid usage on a paid plan, per day in Los Angeles ` +
        "time, about a day late: on a plan that started today, or a Hobby period, the answer is empty. Try again tomorrow.",
    );

  // Without --days, show only the latest billing period (the one running now).
  const periods = [...new Set(all.map((r) => String(r.BillingPeriodStart)))].sort();
  const current = periods[periods.length - 1];
  const rows = arg("days") ? all : all.filter((r) => String(r.BillingPeriodStart) === current);
  const pStart = new Date(String(rows[0].BillingPeriodStart));
  const pEnd = new Date(String(rows[0].BillingPeriodEnd));

  const byService = new Map<string, { q: number; unit: string; cost: number; billed: number }>();
  const byProject = new Map<string, number>();
  const byDay = new Map<string, number>();
  for (const r of rows) {
    const name = String(r.ServiceName ?? r.ChargeDescription ?? "?");
    const s = byService.get(name) ?? { q: 0, unit: String(r.ConsumedUnit ?? ""), cost: 0, billed: 0 };
    s.q += num(r.ConsumedQuantity);
    s.cost += num(r.EffectiveCost);
    s.billed += num(r.BilledCost);
    byService.set(name, s);
    byProject.set(project(r), (byProject.get(project(r)) ?? 0) + num(r.EffectiveCost));
    byDay.set(day(r.ChargePeriodStart), (byDay.get(day(r.ChargePeriodStart)) ?? 0) + num(r.EffectiveCost));
  }

  const total = [...byService.values()].reduce((a, s) => a + s.cost, 0);
  const billed = [...byService.values()].reduce((a, s) => a + s.billed, 0);
  console.log(arg("days") ? `Last ${days} days (all billing periods in it)` : `Billing period ${day(pStart.toISOString())} to ${day(pEnd.toISOString())} (the current one)`);
  console.log("");
  table([
    ["Service", "Used", "Cost", "Billed"],
    ...[...byService.entries()]
      .sort((a, b) => b[1].cost - a[1].cost)
      .map(([n, s]) => [n, fmtQty(s.q, s.unit), usd(s.cost), usd(s.billed)]),
    ["Total", "", usd(total), usd(billed)],
  ]);
  console.log("");
  table([["Project", "Cost"], ...[...byProject.entries()].sort((a, b) => b[1] - a[1]).map(([p, c]) => [p, usd(c)])]);
  console.log("");
  table([["Day (Los Angeles)", "Cost"], ...[...byDay.entries()].sort().map(([d, c]) => [d, usd(c)])]);

  if (!arg("days")) {
    const now = Math.min(Date.now(), pEnd.getTime());
    const elapsed = Math.max(1, (now - pStart.getTime()) / 86400_000);
    const length = (pEnd.getTime() - pStart.getTime()) / 86400_000;
    const forecast = (total / elapsed) * length;
    console.log("");
    console.log(`Usage so far: ${usd(total)} after ${elapsed.toFixed(1)} of ${length.toFixed(0)} days; at this pace about ${usd(forecast)} for the whole period.`);
    console.log(`"Billed" is the part not covered by credits. The Pro fee itself (${usd(PRO_FEE_USD)} a month) is not a usage row.`);
    console.log("Check the plan's included amounts on vercel.com/pricing: they change, so this script does not hard-code them.");
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
