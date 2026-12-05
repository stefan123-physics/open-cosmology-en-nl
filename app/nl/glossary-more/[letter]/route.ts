import { dutchLetters, dutchMoreData } from "@/lib/glossary-nl";

/** The Dutch twin of /glossary-more/<letter> (app/glossary-more/[letter]/route.ts): the word panel's "More" text of the Dutch words, by the letter of the Dutch word. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return dutchLetters().map((letter) => ({ letter }));
}

export async function GET(_: Request, { params }: { params: Promise<{ letter: string }> }) {
  const { letter } = await params;
  return Response.json(dutchMoreData(letter));
}
