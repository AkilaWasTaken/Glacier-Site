import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import config from "../../site.config";

interface Node {
  type: string;
  props: { style?: Record<string, string | number>; children?: (Node | string)[] | Node | string | undefined; [key: string]: unknown };
}

const h = (type: string, style: Record<string, string | number>, children?: Node["props"]["children"], extra = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

const require = createRequire(import.meta.url);
const fontFile = (pkg: string, file: string): Promise<Buffer> => readFile(require.resolve(`${pkg}/files/${file}`));

let fonts: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined;

const loadFonts = (): Promise<Parameters<typeof satori>[1]["fonts"]> =>
  (fonts ??= Promise.all([
    fontFile("@fontsource/schibsted-grotesk", "schibsted-grotesk-latin-400-normal.woff"),
    fontFile("@fontsource/schibsted-grotesk", "schibsted-grotesk-latin-700-normal.woff"),
    fontFile("@fontsource/instrument-serif", "instrument-serif-latin-400-italic.woff"),
  ]).then(([regular, bold, serif]) => [
    { name: "Grotesk", data: regular, weight: 400, style: "normal" },
    { name: "Grotesk", data: bold, weight: 700, style: "normal" },
    { name: "Serif", data: serif, weight: 400, style: "italic" },
  ]));

const shard = (scale: number, angle: number, light: string, mid: string, dark: string): string => `
  <g transform="rotate(${angle} 160 395) translate(160 395) scale(${scale}) translate(-160 -395)">
    <polygon points="122,110 160,126 160,395 128,330" fill="${mid}"/>
    <polygon points="198,110 160,126 160,395 192,330" fill="${dark}"/>
    <polygon points="160,30 122,110 160,126" fill="${light}"/>
    <polygon points="160,30 198,110 160,126" fill="#E2E8F0"/>
  </g>`;

const crystal = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 420">
  <g stroke="#E2E8F0" stroke-opacity=".22" stroke-width="1.4" stroke-linejoin="round">
    ${shard(0.42, -58, "#A0B4C8", "#56708C", "#34475D")}
    ${shard(0.36, 60, "#A0B4C8", "#5E7893", "#3A4D63")}
    ${shard(0.62, -26, "#B4C6D8", "#6A84A0", "#3E5269")}
    ${shard(0.56, 30, "#B4C6D8", "#647F9C", "#3B4F66")}
    ${shard(1, 0, "#C9D8E6", "#7D96B0", "#4A6179")}
  </g>
</svg>`;

const iconFile = (): Promise<Buffer> => readFile(join(process.cwd(), "public", config.studio.icon.replace(/^\//, "")));

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47]);

function largestIcoImage(ico: Buffer): Buffer | undefined {
  let best = { size: 0, offset: 0, length: 0 };
  for (let index = 0; index < ico.readUInt16LE(4); index++) {
    const entry = 6 + index * 16;
    const size = ico.readUInt8(entry) || 256;
    if (size > best.size) {
      best = { size, offset: ico.readUInt32LE(entry + 12), length: ico.readUInt32LE(entry + 8) };
    }
  }
  const image = ico.subarray(best.offset, best.offset + best.length);
  return image.subarray(0, 4).equals(PNG) ? image : undefined;
}

const logo: Promise<string> = iconFile().then(async (file) => {
  const ico = config.studio.icon.endsWith(".ico");
  const image = ico ? largestIcoImage(file) ?? (await readFile(join(process.cwd(), "public", "apple-touch-icon.png"))) : file;
  const type = ico || config.studio.icon.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${image.toString("base64")}`;
});

const dataUri = (svg: string): string => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

function titleNodes(title: string): Node[] {
  return title
    .replace(/\n/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) =>
      word.startsWith("_")
        ? h("span", { fontFamily: "Serif", fontStyle: "italic", fontWeight: 400, color: "#A0B4C8", marginRight: 18 }, word.replace(/_/g, ""))
        : h("span", { marginRight: 18 }, word),
    );
}

export interface OgInput {
  label: string;
  title: string;
  subtitle: string;
}

export async function renderOg({ label, title, subtitle }: OgInput): Promise<Buffer> {
  const host = new URL(config.studio.url).host;
  const tree = h(
    "div",
    {
      width: 1200,
      height: 630,
      display: "flex",
      position: "relative",
      background: "#151F2C",
      fontFamily: "Grotesk",
      color: "#E2E8F0",
      padding: "64px 72px",
    },
    [
      h("div", {
        position: "absolute",
        right: -120,
        top: -160,
        width: 760,
        height: 760,
        borderRadius: 760,
        background: "radial-gradient(circle, rgba(100,127,156,0.28), rgba(21,31,44,0) 65%)",
      }),
      h("img", { position: "absolute", left: 830, top: 100, width: 320, height: 420 }, undefined, { src: dataUri(crystal) }),
      h("div", { display: "flex", flexDirection: "column", justifyContent: "space-between", width: 740, height: 502 }, [
        h("div", { display: "flex", alignItems: "center", gap: 16 }, [
          h("img", { width: 40, height: 40 }, undefined, { src: await logo }),
          h("span", { fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }, config.studio.shortName),
          h("span", { fontSize: 22, color: "#94A3B8", marginLeft: 12, padding: "4px 14px", border: "1px solid #25374D", borderRadius: 999 }, label),
        ]),
        h("div", { display: "flex", flexDirection: "column", gap: 22 }, [
          h("div", { display: "flex", flexWrap: "wrap", fontSize: title.length > 40 ? 64 : 78, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2.5 }, titleNodes(title)),
          h("div", { fontSize: 28, lineHeight: 1.4, color: "#94A3B8", maxWidth: 700 }, subtitle),
        ]),
        h("div", { display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#7D8FA5" }, [
          h("div", { width: 28, height: 2, background: "#647F9C" }),
          h("span", {}, host),
        ]),
      ]),
    ],
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: await loadFonts() });
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
