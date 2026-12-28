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
    eyebrow: string;
    title: string;
    lede: string;
    primary: Link;
    secondary: Link;
    footLeft: string;
    footRight: string;
  };
  about: {
    label: string;
    text: string;
  };
  rules: {
    label: string;
    title: string;
    items: { title: string; body: string; detail: string }[];
  };
  projects: {
    label: string;
    title: string;
    docsLinkLabel: string;
    storeLabel: string;
    freeLabel: string;
    sourceLabel: string;
  };
  modules: {
    label: string;
    link: Link;
  };
  logbook: {
    label: string;
    title: string;
    note: string;
    stats: { value: number; label: string }[];
    entries: { date: string; project: string; text: string }[];
  };
  api: {
    label: string;
    title: string;
    lede: string;
    facts: { value: string; label: string }[];
    links: Link[];
    samples: CodeSample[];
    events: [name: string, detail: string][];
  };
  contact: {
    label: string;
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
