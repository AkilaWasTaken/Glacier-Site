const callouts = {
  NOTE: "Note",
  TIP: "Tip",
  IMPORTANT: "Important",
  WARNING: "Warning",
  CAUTION: "Caution",
} as const;

type CalloutKind = keyof typeof callouts;

const isCallout = (value: string): value is CalloutKind => value in callouts;

function enhanceCallouts(html: string): string {
  return html.replace(/<blockquote>\s*<p>\[!([A-Z]+)\]\s*(?:<br\s*\/?>)?\s*([\s\S]*?)<\/blockquote>/g, (match, kind: string, rest: string) => {
    if (!isCallout(kind)) return match;
    const tone = kind.toLowerCase();
    const body = rest.trim().startsWith("</p>") ? rest.trim().slice(4) : `<p>${rest.trim()}`;
    return `<aside class="callout callout-${tone}" role="note"><p class="callout-title">${callouts[kind]}</p>${body}</aside>`;
  });
}

function enhanceHeadings(html: string): string {
  return html.replace(/<(h[23]) id="([^"]+)">([\s\S]*?)<\/\1>/g, (_, tag: string, id: string, inner: string) => {
    return `<${tag} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</${tag}>`;
  });
}

function enhanceTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, '<div class="table-scroll"><table>$1</table></div>');
}

export function enhance(html: string): string {
  return enhanceTables(enhanceHeadings(enhanceCallouts(html)));
}
