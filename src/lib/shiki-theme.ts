import type { ThemeRegistration } from "shiki";

const palette = {
  surface: "#111A25",
  text: "#E2E8F0",
  muted: "#7D8DA3",
  steel: "#A0B4C8",
  slate: "#647F9C",
  ice: "#C9D8E6",
  frost: "#8FB3D4",
  warm: "#D8C3A5",
} as const;

export const frostedSteel: ThemeRegistration = {
  name: "frosted-steel",
  type: "dark",
  colors: {
    "editor.background": palette.surface,
    "editor.foreground": palette.text,
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: palette.muted, fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "storage.modifier"], settings: { foreground: palette.frost } },
    { scope: ["string", "string.quoted", "markup.inline.raw"], settings: { foreground: palette.warm } },
    { scope: ["constant.numeric", "constant.language", "constant.other"], settings: { foreground: palette.ice } },
    { scope: ["entity.name.type", "entity.name.class", "support.class", "support.type"], settings: { foreground: palette.ice } },
    { scope: ["entity.name.function", "support.function", "meta.method-call"], settings: { foreground: palette.steel } },
    { scope: ["entity.name.tag", "entity.other.attribute-name", "support.type.property-name", "meta.mapping.key"], settings: { foreground: palette.steel } },
    { scope: ["variable", "variable.other", "variable.parameter"], settings: { foreground: palette.text } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: palette.slate } },
    { scope: ["storage.type.annotation", "punctuation.definition.annotation", "meta.annotation"], settings: { foreground: palette.slate } },
  ],
};
