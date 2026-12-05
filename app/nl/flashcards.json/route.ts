import { getSite } from "@/lib/content";
import { localPage } from "@/lib/content-nl";
import { pageCards } from "@/lib/page-cards";

/** /nl/flashcards.json: every lesson's flashcards for /nl/review, in Dutch where the lesson has a Dutch text (else in
 *  English, with `lang: "en"`). A Dutch card keeps the id of its English card, so the schedule is shared (lib/page-cards.ts). */
export const dynamic = "force-static";

export function GET() {
  const site = getSite();
  const cards = site.pages.flatMap((p) => {
    const local = localPage(site, p, "nl");
    const nl = local.lang === "nl";
    return pageCards(local.page, nl ? { english: p } : undefined).map((c) => ({
      ...c,
      slug: p.slug,
      source: { title: local.page.title, href: local.page.href },
      ...(nl ? {} : { lang: "en" }),
    }));
  });
  return Response.json({ cards });
}
