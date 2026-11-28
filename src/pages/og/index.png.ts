import type { APIRoute } from "astro";
import config from "../../../site.config";
import { renderOg } from "../../lib/og";

export const GET: APIRoute = async () => {
  const png = await renderOg({ label: config.studio.tagline, title: config.hero.title, subtitle: config.hero.lede });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
