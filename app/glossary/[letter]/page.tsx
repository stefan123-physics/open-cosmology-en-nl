import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSite } from "@/lib/content";
import { loadGlossary } from "@/lib/glossary";
import { entriesByLetter, LETTERS } from "@/lib/glossary-site";
import { shareMetadata } from "@/lib/share";
import { LetterBar } from "@/components/glossary/LetterBar";
import { englishItem, LetterEntries } from "@/components/glossary/LetterEntries";
import { TermPanel } from "@/components/terms/TermPanel";
import { LinkBar } from "@/components/LinkBar";

/**
 * One letter of the glossary of difficult words (docs/GLOSSARY-PLAN.md §7): every word under that letter as a
 * definition list, each with its anchor (/glossary/i#isotropic). The lessons that use each meaning are not written
 * into the page but loaded on demand (components/glossary/EntryTools.tsx), so every page stays small.
 */
type Params = { letter: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return LETTERS.map((letter) => ({ letter }));
}

const show = (l: string) => (l === "0-9" ? "0–9" : l.toUpperCase());

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const l = (await params).letter;
  const title = `Glossary: ${show(l)}`;
  const description = `Difficult words starting with ${show(l)} on Open Cosmology, explained in plain English, with where each meaning is used.`;
  return { title, description, ...shareMetadata(title, description, "website") };
}

export default async function GlossaryLetterPage({ params }: { params: Promise<Params> }) {
  const letter = (await params).letter;
  if (!LETTERS.includes(letter)) notFound();
  const site = getSite();
  const byLetter = entriesByLetter();
  const counts = new Map([...byLetter].map(([l, list]) => [l, list.length]));
  const entries = byLetter.get(letter) ?? [];
  const byId = new Map(loadGlossary().entries.map((e) => [e.id, e]));
  const i = LETTERS.indexOf(letter);
  const prev = LETTERS.slice(0, i).reverse().find((l) => counts.get(l));
  const next = LETTERS.slice(i + 1).find((l) => counts.get(l));
  const words = (l: string) => `${counts.get(l)} ${counts.get(l) === 1 ? "word" : "words"}`;

  return (
    <div className="page-narrow prose glossary-page" data-read-root>
      <p className="muted" data-noread>
        <a href="/glossary">Glossary</a> · {show(letter)}
      </p>
      <h1>Glossary: {show(letter)}</h1>
      <LetterBar counts={counts} current={letter} />
      {entries.length === 0 ? (
        <p>No words start with {show(letter)} yet.</p>
      ) : (
        <>
          <p className="muted">
            {entries.length} {entries.length === 1 ? "word" : "words"}. Each gives its usual meaning on this site first; a word
            with more than one meaning lists them all, with the courses where each applies.
          </p>
          <LetterEntries items={entries.map((e) => englishItem(site, e, byId, letter))} />
        </>
      )}
      <nav aria-label="Other letters" className="sym-year-nav">
        {prev && <LinkBar back href={`/glossary/${prev}`} kicker="Previous letter" title={show(prev)} sub={words(prev)} />}
        {next && <LinkBar href={`/glossary/${next}`} kicker="Next letter" title={show(next)} sub={words(next)} />}
        <LinkBar href="/glossary" title="The whole glossary" sub="Search every word, filter by course, and your saved words" />
      </nav>
      <TermPanel terms={[]} lookup />
    </div>
  );
}
