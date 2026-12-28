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

const docs = {
  text: "#D5DCE5",
  dim: "#8B96A5",
  key: "#86BFFF",
  string: "#B3D79A",
  value: "#F3B27C",
  keyword: "#C8A6F7",
  call: "#7FD4CE",
  type: "#EFD48B",
} as const;

export const docsTheme: ThemeRegistration = {
  name: "glacier-docs",
  type: "dark",
  colors: { "editor.background": "#131417", "editor.foreground": docs.text },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: docs.dim, fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "storage.modifier"], settings: { foreground: docs.keyword } },
    { scope: ["string", "string.quoted", "string.unquoted"], settings: { foreground: docs.string } },
    { scope: ["constant.numeric", "constant.language", "constant.other"], settings: { foreground: docs.value } },
    { scope: ["entity.name.type", "entity.name.class", "support.class", "support.type", "storage.type.java"], settings: { foreground: docs.type } },
    { scope: ["entity.name.function", "support.function", "meta.method-call"], settings: { foreground: docs.call } },
    { scope: ["entity.name.tag", "entity.other.attribute-name", "support.type.property-name"], settings: { foreground: docs.key } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: docs.dim } },
    { scope: ["storage.type.annotation", "punctuation.definition.annotation"], settings: { foreground: docs.value } },
  ],
};
