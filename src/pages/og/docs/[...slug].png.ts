import type { APIRoute, GetStaticPaths } from "astro";
import { bookFor, getDocs, type Doc } from "../../../lib/docs";
import { renderOg } from "../../../lib/og";

export const getStaticPaths = (async () => {
  const docs = await getDocs();
  return docs.map((doc) => ({ params: { slug: doc.id }, props: { doc } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ doc: Doc }> = async ({ props }) => {
  const { title, description, product } = props.doc.data;
  const book = await bookFor(product);
  const png = await renderOg({ label: `${book.label} docs`, title, subtitle: description });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
