import { getCollection, type CollectionEntry } from "astro:content";
import config from "../../site.config";
import type { IconName } from "./icons";

export type Plugin = CollectionEntry<"plugins">;

export interface Book {
  id: string;
  label: string;
  icon: IconName;
  note: string;
  blurb: string;
  store?: string;
}

export interface Totals {
  plugins: number;
  modules: number;
  commands: number;
  apiHooks: number;
  events: number;
  pluginNames: string;
}

export async function getPlugins(): Promise<Plugin[]> {
  const plugins = await getCollection("plugins");
  return plugins.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export async function getBooks(): Promise<Book[]> {
  const plugins = await getPlugins();
  const fromPlugins: Book[] = plugins.map((plugin) => ({
    id: plugin.id,
    label: plugin.data.name,
    icon: plugin.data.icon,
    note: `v${plugin.data.version}`,
    blurb: `${plugin.data.tagline}, v${plugin.data.version}. ${plugin.data.docsBlurb}`,
    store: plugin.data.store,
  }));
  return [...fromPlugins, ...config.docs.books];
}

const listFormat = new Intl.ListFormat("en", { style: "long", type: "conjunction" });

export async function getTotals(): Promise<Totals> {
  const plugins = (await getPlugins()).filter((plugin) => plugin.data.kind === "plugin");
  const sum = (pick: (plugin: Plugin) => number): number => plugins.reduce((total, plugin) => total + pick(plugin), 0);
  return {
    plugins: plugins.length,
    modules: sum((plugin) => plugin.data.modules.length),
    commands: sum((plugin) => plugin.data.stats.commands),
    apiHooks: sum((plugin) => plugin.data.stats.apiHooks),
    events: sum((plugin) => plugin.data.stats.events),
    pluginNames: listFormat.format(plugins.map((plugin) => plugin.data.name)),
  };
}

export function fill(text: string, totals: Totals): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in totals ? String(totals[key as keyof Totals]) : match,
  );
}
