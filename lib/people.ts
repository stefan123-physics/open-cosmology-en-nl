import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { isLesson, type Site } from "@/lib/content";

/**
 * People of /people (docs/PLAN.md §8, owner decisions 2026-12-10): data/people.json. Living people have no dates and
 * no portrait (professional work only); a portrait is a public-domain or CC-licensed file, cropped and resized into
 * public/people/<id>-240.webp and -480.webp and served from this site, so no reader's browser contacts another host.
 */
/** Topics for the filter on /people, in the order the buttons show them; labels in components/people/PeopleView.tsx. */
export const TOPICS = ["expansion", "early-universe", "dark-matter", "gravity", "stars-galaxies", "light-heat", "quantum"] as const;
export type Topic = (typeof TOPICS)[number];

const Portrait = z.object({
  source: z.string().url().startsWith("https://commons.wikimedia.org/wiki/File:"),
  work: z.string().min(1),
  workNl: z.string().min(1),
  licence: z.string().min(1),
  licenceUrl: z.string().url().optional(),
  shareAlike: z.boolean().optional(),
});

const Person = z
  .object({
    id: z.string().regex(/^[a-z-]+$/),
    name: z.string().min(1),
    born: z.number().int().optional(),
    died: z.number().int().optional(),
    living: z.boolean().optional(),
    field: z.string().min(1),
    fieldNl: z.string().min(1),
    bio: z.string().min(1),
    bioNl: z.string().min(1),
    match: z.array(z.string().min(2)).min(1),
    topics: z.array(z.enum(TOPICS)).min(1),
    /** Names linked in lessons (lib/rehype-people.ts) when the short name often means a thing (Hubble, Planck);
     *  else the names in `match` */
    link: z.array(z.string().min(2)).optional(),
    portrait: Portrait.optional(),
  })
  .superRefine((p, ctx) => {
    if (p.living && (p.born !== undefined || p.died !== undefined || p.portrait))
      ctx.addIssue({ code: "custom", message: `${p.id}: a living person has no dates and no portrait` });
    if (!p.living && (p.born === undefined || p.died === undefined))
      ctx.addIssue({ code: "custom", message: `${p.id}: birth and death years are required` });
    if (p.portrait && !/^(Public domain|CC0|No known copyright restrictions)$/.test(p.portrait.licence) && !p.portrait.licenceUrl)
      ctx.addIssue({ code: "custom", message: `${p.id}: a CC licence needs its licenceUrl` });
  });

export type Person = z.infer<typeof Person>;
export type PersonLesson = { slug: string; title: string; href: string; course: string };

let cache: Person[] | undefined;

export function loadPeople(): Person[] {
  if (cache) return cache;
  const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", "people.json"), "utf8"));
  const people = z.object({ people: z.array(Person) }).parse(raw).people;
  for (const p of people) {
    if (!p.portrait) continue;
    for (const w of [240, 480])
      if (!fs.existsSync(path.join(process.cwd(), "public", "people", `${p.id}-${w}.webp`)))
        throw new Error(`data/people.json: ${p.id} has a portrait but public/people/${p.id}-${w}.webp is missing`);
  }
  cache = people;
  return people;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The lessons whose text names the person (any of `match`, as a whole word), in programme order. */
export function lessonsMentioning(site: Site, person: Person): PersonLesson[] {
  const re = new RegExp(`(?<![\\p{L}])(?:${person.match.map(escape).join("|")})(?![\\p{L}])`, "u");
  return site.pages
    .filter((p) => isLesson(p) && re.test(p.body))
    .map((p) => ({ slug: p.slug, title: p.title, href: p.href, course: site.courseById.get(p.course)?.ocwNumber ?? p.course }));
}

export const lifespan = (p: Person) => (p.living ? undefined : `${p.born}–${p.died}`);
