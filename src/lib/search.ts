import type { SearchRecord } from "../pages/search.json";

export interface SearchHit {
  title: string;
  context: string;
  product: string;
  href: string;
  score: number;
}

const normalise = (value: string): string => value.toLowerCase();

const weight = (haystack: string, token: string, points: number): number =>
  normalise(haystack).includes(token) ? points : 0;

export function search(records: readonly SearchRecord[], query: string, limit = 8): SearchHit[] {
  const tokens = normalise(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const hits: SearchHit[] = [];

  for (const record of records) {
    const corpus = normalise(
      [record.title, record.description, record.text, ...record.headings.map((h) => h.text)].join(" "),
    );
    if (!tokens.every((token) => corpus.includes(token))) continue;

    const pageScore = tokens.reduce(
      (sum, token) =>
        sum + weight(record.title, token, 12) + weight(record.description, token, 4) + weight(record.text, token, 1),
      0,
    );
    hits.push({ title: record.title, context: record.description, product: record.product, href: record.href, score: pageScore });

    for (const heading of record.headings) {
      const headingScore = tokens.reduce((sum, token) => sum + weight(heading.text, token, 8), 0);
      if (headingScore === 0) continue;
      hits.push({
        title: heading.text,
        context: record.title,
        product: record.product,
        href: heading.href,
        score: headingScore + pageScore / 4,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
