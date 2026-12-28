import sharp from "sharp";
import { paths, type IconName } from "./icons";

const callouts = {
  NOTE: { label: "Note", icon: "info" },
  TIP: { label: "Tip", icon: "bulb" },
  IMPORTANT: { label: "Important", icon: "info" },
  WARNING: { label: "Warning", icon: "alert" },
  CAUTION: { label: "Caution", icon: "alert" },
} as const satisfies Record<string, { label: string; icon: IconName }>;

type CalloutKind = keyof typeof callouts;

const isCallout = (value: string): value is CalloutKind => value in callouts;

const icon = (name: IconName): string =>
  `<svg class="i-${name}" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

function enhanceCallouts(html: string): string {
  return html.replace(/<blockquote>\s*<p>\[!([A-Z]+)\]\s*(?:<br\s*\/?>)?\s*([\s\S]*?)<\/blockquote>/g, (match, kind: string, rest: string) => {
    if (!isCallout(kind)) return match;
    const tone = kind.toLowerCase();
    const body = rest.trim().startsWith("</p>") ? rest.trim().slice(4) : `<p>${rest.trim()}`;
    return `<aside class="callout callout-${tone}" role="note">${icon(callouts[kind].icon)}<div><p class="callout-title">${callouts[kind].label}</p>${body}</div></aside>`;
  });
}

function enhanceHeadings(html: string): string {
  return html.replace(/<(h[23]) id="([^"]+)">([\s\S]*?)<\/\1>/g, (_, tag: string, id: string, inner: string) => {
    return `<${tag} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</${tag}>`;
  });
}

function enhanceTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (_, raw: string) => {
    const inner = raw.replace(/<code>[^<]*<\/code>/g, (code) => code.replace(/[.|](?=\w)/g, "$&<wbr>"));
    const labels = [...inner.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((match) => (match[1] ?? "").replace(/<[^>]+>/g, "").replace(/"/g, "&quot;"));
    if (labels.length < 3) return `<div class="table-scroll"><table>${inner}</table></div>`;
    const rows = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (_row, cells: string) => {
      let column = 0;
      return `<tr role="row">${cells.replace(/<td/g, () => `<td role="cell" data-label="${labels[column++] ?? ""}"`).replace(/<th/g, '<th role="columnheader"')}</tr>`;
    });
    return `<div class="table-scroll wide"><table role="table">${rows}</table></div>`;
  });
}

function enhanceCode(html: string): string {
  return html.replace(/<pre class="astro-code[\s\S]*?<\/pre>/g, (pre) => {
    const language = /data-language="([^"]+)"/.exec(pre)?.[1] ?? "text";
    const body = language === "text" ? pre.replace(/(<span class="line"><span[^>]*>)(\/[\w-]+)/g, '$1<b class="cmd">$2</b>') : pre;
    return `<div class="code-frame">${body}<button type="button" data-copy-code aria-label="Copy code">${icon("copy")}${icon("check")}</button></div>`;
  });
}

const sizeOf = async (src: string) => {
  const { width = 0, height = 0, hasAlpha = false } = await sharp(`public${src}`).metadata();
  return { width, height, hasAlpha };
};

async function figure(img: string): Promise<string> {
  const src = /src="([^"]+)"/.exec(img)?.[1] ?? "";
  const alt = /alt="([^"]*)"/.exec(img)?.[1] ?? "";
  const caption = `<figcaption aria-hidden="true">${alt}</figcaption>`;

  if (src.endsWith(".mp4")) {
    const poster = src.replace(/mp4$/, "webp");
    const { width, height } = await sizeOf(poster);
    return `<figure class="clip" data-film><div class="screen"><video src="${src}" poster="${poster}" width="${width}" height="${height}" aria-label="${alt}" muted loop playsinline preload="none"></video><button type="button" class="hold" data-hold aria-pressed="false" aria-label="Pause the clip">${icon("hold")}${icon("play")}</button></div>${caption}</figure>`;
  }

  const { width, height, hasAlpha } = await sizeOf(src);
  const stage = hasAlpha || width / height > 3;
  return `<figure class="${stage ? "stage" : "shot"}" style="--natural:${width}px"><button type="button" class="zoom" data-zoom aria-label="Enlarge picture"><img src="${src}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></button>${caption}</figure>`;
}

async function enhanceFigures(html: string): Promise<string> {
  const pattern = /<p>((?:\s*<img [^>]*>\s*)+)<\/p>/g;
  const groups = await Promise.all(
    [...html.matchAll(pattern)].map((match) => Promise.all((match[1] ?? "").match(/<img [^>]*>/g)!.map(figure))),
  );
  return html.replace(pattern, () => {
    const figures = groups.shift()!;
    return figures.length === 1 ? figures[0]! : `<div class="gallery${figures.length > 2 ? " gallery-many" : ""}">${figures.join("")}</div>`;
  });
}

export function enhance(html: string): Promise<string> {
  return enhanceFigures(enhanceCode(enhanceTables(enhanceHeadings(enhanceCallouts(html)))));
}
