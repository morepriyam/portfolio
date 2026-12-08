export const readmeThemes = ["light", "dark"] as const;

export type ReadmeTheme = (typeof readmeThemes)[number];

export type ReadmeColors = {
  surface: string;
  ink: string;
  ink2: string;
  hairline: string;
  trim: string;
  trimInk: string;
  trimWash: string;
  stage: string;
  screenEdge: string;
};

export const readmeColors: Record<ReadmeTheme, ReadmeColors> = {
  light: {
    surface: "#ffffff",
    ink: "#16181c",
    ink2: "#565b64",
    hairline: "#d5d8de",
    trim: "#f7c600",
    trimInk: "#7a5f00",
    trimWash: "rgba(247, 198, 0, 0.14)",
    stage: "#e9ebee",
    screenEdge: "rgba(22, 24, 28, 0.16)",
  },
  dark: {
    surface: "#1d1f23",
    ink: "#edeef0",
    ink2: "#a3a8b1",
    hairline: "#3a3d44",
    trim: "#f7c600",
    trimInk: "#f7c600",
    trimWash: "rgba(247, 198, 0, 0.10)",
    stage: "#34373e",
    screenEdge: "rgba(255, 255, 255, 0.32)",
  },
};

export type ReadmeStat = { value: string; label: string };

export const readmeProfile = {
  stats: [
    { value: "426", label: "pull requests merged across six MIE repositories" },
    {
      value: "5.8 s",
      label: "for pulse-editor to join 20 clips, release build on a Galaxy S24 Ultra",
    },
    {
      value: "0.6 to 15–20 MB/s",
      label: "uploads behind the proxy, before and after the fix. I found both causes.",
    },
  ] satisfies ReadmeStat[],
  status: "Open to full-time roles in the US",
};

export type ReadmeIcon = "site" | "resume" | "linkedin" | "email" | "thesis";

export type ReadmeLink = { id: ReadmeIcon; text: string; width: number };

export const readmeLinks: readonly ReadmeLink[] = [
  { id: "site", text: "morepriyam.com", width: 336 },
  { id: "resume", text: "Resume", width: 212 },
  { id: "linkedin", text: "LinkedIn", width: 232 },
  { id: "email", text: "Email", width: 190 },
  { id: "thesis", text: "Thesis", width: 200 },
];

export const readmeImageIds = ["profile", ...readmeLinks.map((link) => link.id)] as const;
