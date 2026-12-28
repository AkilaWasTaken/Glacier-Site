import { getCollection, type CollectionEntry } from "astro:content";
import config from "../../site.config";
import { getBooks, type Book } from "./catalog";

export type Doc = CollectionEntry<"docs">;

export const docHref = (doc: Doc): string => `/docs/${doc.id}`;

const sectionIndex = (section: string): number => config.docs.sections.indexOf(section);

let validated = false;

async function validate(docs: readonly Doc[]): Promise<void> {
  if (validated) return;
  const books = new Set((await getBooks()).map((book) => book.id));
  for (const doc of docs) {
    if (!books.has(doc.data.product)) {
      throw new Error(
        `Docs page "${doc.id}" has product "${doc.data.product}". Add src/content/plugins/${doc.data.product}.yaml or a book with that id in site.config.ts.`,
      );
    }
    if (sectionIndex(doc.data.section) === -1) {
      throw new Error(
        `Docs page "${doc.id}" has section "${doc.data.section}". Use one of: ${config.docs.sections.join(", ")}.`,
      );
    }
  }
  validated = true;
}

export async function getDocs(product?: string): Promise<Doc[]> {
  const all = await getCollection("docs");
  await validate(all);
  return all
    .filter((doc) => product === undefined || doc.data.product === product)
    .sort((a, b) => sectionIndex(a.data.section) - sectionIndex(b.data.section) || a.data.order - b.data.order);
}

export async function bookFor(product: string): Promise<Book> {
  const book = (await getBooks()).find((candidate) => candidate.id === product);
  if (!book) throw new Error(`No plugin or book with id "${product}".`);
  return book;
}

export interface NavGroup {
  section: string;
  items: Doc[];
}

export function groupBySection(docs: readonly Doc[]): NavGroup[] {
  return config.docs.sections
    .map((section) => ({ section, items: docs.filter((doc) => doc.data.section === section) }))
    .filter((group) => group.items.length > 0);
}

export function neighbours(docs: readonly Doc[], current: Doc): { prev: Doc | undefined; next: Doc | undefined } {
  const index = docs.findIndex((doc) => doc.id === current.id);
  return { prev: docs[index - 1], next: docs[index + 1] };
}

export function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
