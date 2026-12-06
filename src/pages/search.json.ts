import type { APIRoute } from "astro";
import { render } from "astro:content";
import { getBooks } from "../lib/catalog";
import { docHref, getDocs, plainText } from "../lib/docs";

export interface SearchRecord {
  title: string;
  product: string;
  href: string;
  description: string;
  headings: { text: string; href: string }[];
  text: string;
}

export const GET: APIRoute = async () => {
  const docs = await getDocs();
  const labels = new Map((await getBooks()).map((book) => [book.id, book.label]));
  const records: SearchRecord[] = await Promise.all(
    docs.map(async (doc) => {
      const { headings } = await render(doc);
      const href = docHref(doc);
      return {
        title: doc.data.title,
        product: labels.get(doc.data.product) ?? doc.data.product,
        href,
        description: doc.data.description,
        headings: headings
          .filter((heading) => heading.depth <= 3)
          .map((heading) => ({ text: heading.text, href: `${href}#${heading.slug}` })),
        text: plainText(doc.body ?? "").slice(0, 4000),
      };
    }),
  );

  return new Response(JSON.stringify(records), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
