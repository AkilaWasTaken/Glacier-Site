export const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  copy: "M9 9h10v10H9zM5 15V5h10",
  check: "M5 12.5l4.5 4.5L19 7.5",
  external: "M14 5h5v5M19 5l-8 8M18 14v5H5V6h5",
  updown: "M8 9l4-4 4 4M8 15l4 4 4-4",
  chevron: "M9 6l6 6-6 6",
  hash: "M9 4L7 20M17 4l-2 16M4 9h16M3 15h16",
  hub: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
  shield: "M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6zM9 12l2 2 4-4",
  gavel: "M13.5 4.5l6 6M11 7l6 6M9.5 8.5l6 6M14.5 5.5l-6 6M18.5 9.5l-6 6M11 12l-7 7M4 21h9",
  network: "M6 6h.01M18 6h.01M12 18h.01M6 6l6 12 6-12M6 6h12",
  flag: "M5 21V4M5 4h11l-2.5 4.5L16 13H5",
  gem: "M7 4h10l4 5-9 11L3 9zM3 9h18M12 20L8.5 9 10 4M12 20l3.5-11L14 4",
  board: "M4 4h16v16H4zM4 12h16M12 4v16M8 8h.01M16 16h.01",
  pause: "M4 4h16v16H4zM10 8.5v7M14 8.5v7",
  home: "M4 11l8-7 8 7M6 9.5V20h12V9.5",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01M12 7h4M12 17h4",
  book: "M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4zM5 16a4 4 0 0 1 4-4h10",
  play: "M8 5.5v13l10.5-6.5z",
  hold: "M9 6v12M15 6v12",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01",
  bulb: "M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2h-5c0-.8-.4-1.5-1-2z",
  alert: "M12 4l9 16H3zM12 10v4M12 17h.01",
  discord:
    "M8.5 16.5c-1.5.6-3 .9-4.5 1-.4-2.9 0-6.6 2.3-10 1.2-.7 2.5-1.1 3.7-1.3l.5 1.1c1-.2 2-.2 3 0l.5-1.1c1.3.2 2.5.6 3.7 1.3 2.3 3.4 2.7 7.1 2.3 10-1.5-.1-3-.4-4.5-1M9.5 12.5h.01M14.5 12.5h.01M7.5 15c3 1.4 6 1.4 9 0",
} as const;

export type IconName = keyof typeof paths;

export const iconNames = Object.keys(paths) as [IconName, ...IconName[]];
