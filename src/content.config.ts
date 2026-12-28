import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { iconNames } from "./lib/icons";

const consoleLine = z.union([
  z.object({ log: z.string() }).transform(({ log }) => ({ kind: "log" as const, text: log })),
  z.object({ cmd: z.string() }).transform(({ cmd }) => ({ kind: "cmd" as const, text: cmd })),
  z.object({ out: z.string() }).transform(({ out }) => ({ kind: "out" as const, text: out })),
  z.object({ warn: z.string() }).transform(({ warn }) => ({ kind: "warn" as const, text: warn })),
]);

const plugins = defineCollection({
  loader: glob({ base: "./src/content/plugins", pattern: "*.{yaml,yml}" }),
  schema: z.object({
    name: z.string(),
    kind: z.enum(["plugin", "server"]).default("plugin"),
    version: z.string(),
    order: z.number().int(),
    icon: z.enum(iconNames),
    tagline: z.string(),
    summary: z.string(),
    docsBlurb: z.string(),
    store: z.url(),
    // Only the free, open source plugins have one.
    source: z.url().optional(),
    stats: z
      .object({
        commands: z.number().int().nonnegative(),
        apiHooks: z.number().int().nonnegative(),
        events: z.number().int().nonnegative(),
      })
      .default({ commands: 0, apiHooks: 0, events: 0 }),
    figures: z
      .array(
        z.object({
          value: z.number().nonnegative(),
          prefix: z.string().default(""),
          suffix: z.string().default(""),
          label: z.string(),
        }),
      )
      .optional(),
    highlights: z.array(z.string()).min(1),
    modules: z
      .array(
        z.object({
          id: z.string(),
          name: z.string(),
          status: z.enum(["new", "improved", "core"]),
          summary: z.string(),
        }),
      )
      .default([]),
    console: z.object({
      title: z.string(),
      lines: z.array(consoleLine).min(1),
    }),
  }),
});

const docs = defineCollection({
  loader: glob({ base: "./src/content/docs", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    product: z.string(),
    section: z.string(),
    order: z.number().int(),
    label: z.string().optional(),
  }),
});

export const collections = { plugins, docs };
