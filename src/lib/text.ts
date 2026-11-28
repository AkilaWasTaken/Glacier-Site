const escapeHtml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const inlineCode = (value: string): string =>
  escapeHtml(value).replace(/`([^`]+)`/g, "<code>$1</code>");

export const isExternal = (href: string): boolean => /^https?:\/\//.test(href);
