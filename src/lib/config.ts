import type { IconName } from "./icons";

export interface Link {
  label: string;
  href: string;
}

export interface CodeSample {
  file: string;
  lang: "java" | "xml" | "yaml" | "kotlin" | "groovy" | "json";
  code: string;
}

export interface SiteConfig {
  studio: {
    name: string;
    shortName: string;
    icon: `/${string}`;
    tagline: string;
    description: string;
    url: string;
    year: number;
  };
  links: {
    discord: string;
  };
  header: {
    nav: Link[];
    action: Link;
  };
  hero: {
    title: string;
    lede: string;
    primary: Link;
    secondary: Link;
    hint: string;
  };
  about: {
    text: string;
  };
  rules: {
    title: string;
    items: { title: string; body: string; detail: string }[];
  };
  projects: {
    title: string;
    docsLinkLabel: string;
    storeLabel: string;
    freeLabel: string;
    sourceLabel: string;
    pictures: Record<string, string[]>;
  };
  speed: {
    title: string;
    lede: string;
    budget: number;
    runs: { name: string; ms: number }[];
    note: string;
    link: Link;
  };
  play: {
    title: string;
    lede: string;
    link: Link;
  };
  consoles: {
    title: string;
    lede: string;
  };
  modules: {
    title: string;
    hint: string;
    touchHint: string;
  };
  logbook: {
    title: string;
    note: string;
    stats: { value: number; label: string }[];
    entries: { date: string; project: string; text: string }[];
  };
  api: {
    title: string;
    lede: string;
    facts: { value: string; label: string }[];
    links: Link[];
    samples: CodeSample[];
    events: [name: string, detail: string][];
  };
  contact: {
    title: string;
    lede: string;
    primary: Link;
    secondary: Link;
  };
  compatibility: { label: string; value: string }[];
  footer: {
    links: Link[];
    legal: string;
    colophon: string;
  };
  docs: {
    title: string;
    lede: string;
    sections: string[];
    books: { id: string; label: string; icon: IconName; note: string; blurb: string }[];
    quickStart: { title: string; body: string }[];
    popular: Link[];
  };
}

export const defineSiteConfig = (config: SiteConfig): SiteConfig => config;
