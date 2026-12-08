export type BenchRow = { draft: string; a: number; b: number };

export const s24: readonly BenchRow[] = [
  { draft: "Join 3 clips (18 s)", a: 1.8, b: 3.8 },
  { draft: "Join 20 clips (2 min)", a: 8.6, b: 23.2 },
  { draft: "Join 20 clips (8 min)", a: 41.0, b: 81.2 },
  { draft: "6 clips trimmed, rotated, cropped, sped up", a: 4.2, b: 8.2 },
  { draft: "20 clips, 6 in other formats", a: 18.7, b: 32.5 },
  { draft: "12 awkward imports (HDR, Opus, 120 fps)", a: 14.6, b: 25.6 },
];

export const iphone: readonly BenchRow[] = [
  { draft: "Join 3 clips (18 s)", a: 0.397, b: 0.205 },
  { draft: "Join 20 clips (2 min)", a: 1.6, b: 1.2 },
  { draft: "Join 20 clips (8 min)", a: 7.5, b: 4.8 },
  { draft: "6 clips trimmed, rotated, cropped, sped up", a: 3.2, b: 2.9 },
  { draft: "20 clips, 6 in other formats", a: 18.6, b: 12.2 },
  { draft: "12 awkward imports (HDR, Opus, 120 fps)", a: 15.8, b: 17.5 },
];

export type SyncRow = { draft: string; editor: string; rnvt: string };

export const sync: readonly SyncRow[] = [
  { draft: "Join of 4 clips", editor: "0.0 ms", rnvt: "32.0 ms" },
  { draft: "Mixed 48 and 44.1 kHz audio", editor: "0.1 ms", rnvt: "32.0 ms" },
  { draft: "Rotated, cropped and trimmed", editor: "0.0 ms", rnvt: "26.7 ms" },
  { draft: "Trimmed starts", editor: "0.0 ms", rnvt: "27.4 ms" },
];
