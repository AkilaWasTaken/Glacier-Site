import type { APIRoute } from "astro";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import config from "../../site.config";

function icoSizes(path: string): string | undefined {
  if (!path.endsWith(".ico")) return undefined;
  const ico = readFileSync(join(process.cwd(), "public", path.replace(/^\//, "")));
  const sizes = [];
  for (let index = 0; index < ico.readUInt16LE(4); index++) {
    const size = ico.readUInt8(6 + index * 16) || 256;
    sizes.push(`${size}x${size}`);
  }
  return sizes.join(" ");
}

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: config.studio.name,
      short_name: config.studio.shortName,
      start_url: "/",
      display: "standalone",
      background_color: "#151F2C",
      theme_color: "#151F2C",
      icons: [
        { src: config.studio.icon, sizes: icoSizes(config.studio.icon), type: config.studio.icon.endsWith(".ico") ? "image/x-icon" : undefined },
        { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    }),
    { headers: { "Content-Type": "application/manifest+json" } },
  );
