import type { APIRoute, GetStaticPaths } from "astro";
import { getDocs, type Doc } from "../../lib/docs";

export const getStaticPaths = (async () => {
  const docs = await getDocs();
  return docs.map((doc) => ({ params: { slug: doc.id }, props: { doc } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ doc: Doc }> = ({ props }) => {
  const { title, description } = props.doc.data;
  const body = `# ${title}\n\n${description}\n\n${(props.doc.body ?? "").trim()}\n`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
