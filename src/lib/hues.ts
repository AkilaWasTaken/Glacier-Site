const hues: Record<string, number> = {
  axion: 252,
  hub: 2,
  staff: 184,
  market: 84,
  reports: 222,
  shards: 312,
  tabletop: 52,
  interlude: 28,
};

export const hueFor = (id: string | undefined): number => hues[id ?? ""] ?? 236;
