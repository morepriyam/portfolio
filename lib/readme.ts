import { pulseRowFlow, type FlowStep } from "@/lib/flow";

export const readmeThemes = ["light", "dark"] as const;

export type ReadmeTheme = (typeof readmeThemes)[number];

export type ReadmeColors = {
  canvas: string;
  surface: string;
  ink: string;
  ink2: string;
  hairline: string;
  barMuted: string;
  trim: string;
  trimInk: string;
  trimWash: string;
  stage: string;
  onStage: string;
  onStage2: string;
};

export const readmeColors: Record<ReadmeTheme, ReadmeColors> = {
  light: {
    canvas: "#fafafb",
    surface: "#ffffff",
    ink: "#16181c",
    ink2: "#565b64",
    hairline: "#d5d8de",
    barMuted: "#7a808a",
    trim: "#f7c600",
    trimInk: "#7a5f00",
    trimWash: "rgba(247, 198, 0, 0.14)",
    stage: "#e9ebee",
    onStage: "#16181c",
    onStage2: "#565b64",
  },
  dark: {
    canvas: "#16171a",
    surface: "#1d1f23",
    ink: "#edeef0",
    ink2: "#a3a8b1",
    hairline: "#363940",
    barMuted: "#7c818b",
    trim: "#f7c600",
    trimInk: "#f7c600",
    trimWash: "rgba(247, 198, 0, 0.10)",
    stage: "#26282d",
    onStage: "#f4f4f5",
    onStage2: "#a3a8b1",
  },
};

export type ReadmeBar = { label: string; value: number; upTo?: number; text: string; strong: boolean };

export type ReadmeVisual =
  | { kind: "phones"; shots: readonly ("recorder" | "captions" | "models" | "drafts")[] }
  | { kind: "flow"; steps: readonly FlowStep[] }
  | { kind: "bars"; max: number; bars: readonly ReadmeBar[]; caption: string }
  | { kind: "window"; image: "ehr" | "periskope"; url?: string };

export type ReadmeCard = {
  id: string;
  when: string;
  kind: string;
  title: string;
  line: string;
  visual: ReadmeVisual;
};

export const readmeCards: readonly ReadmeCard[] = [
  {
    id: "pulse",
    when: "2025 to now",
    kind: "app",
    title: "Pulse",
    line: "A video app I led at MIE, on the App Store and Google Play.",
    visual: { kind: "phones", shots: ["recorder", "captions", "drafts"] },
  },
  {
    id: "pulsevault",
    when: "May 2026",
    kind: "thesis",
    title: "PulseVault",
    line: "The self-hosted video server Pulse uploads to. My M.S. thesis.",
    visual: { kind: "flow", steps: pulseRowFlow.steps },
  },
  {
    id: "pulse-editor",
    when: "Oct 2026",
    kind: "case study",
    title: "pulse-editor",
    line: "A Swift and Kotlin video engine that replaced Pulse’s FFmpeg editor. On the iPhone it is slower, because it re-encodes audio to keep joins in sync.",
    visual: {
      kind: "bars",
      max: 23.2,
      caption: "Join 20 clips, debug builds, slower of two runs, 13 Oct 2026",
      bars: [
        { label: "S24 Ultra, pulse-editor", value: 8.6, text: "8.6 s", strong: true },
        { label: "S24 Ultra, RNVT (FFmpeg)", value: 23.2, text: "23.2 s", strong: false },
        { label: "iPhone 17 Pro Max, pulse-editor", value: 1.6, text: "1.6 s", strong: true },
        { label: "iPhone 17 Pro Max, RNVT (FFmpeg)", value: 1.2, text: "1.2 s", strong: false },
      ],
    },
  },
  {
    id: "uploads",
    when: "Jul 2026",
    kind: "write-up",
    title: "Why uploads crawled",
    line: "Two proxy bugs, reproduced in Docker and fixed upstream.",
    visual: {
      kind: "bars",
      max: 20,
      caption: "Upload speed behind the proxy, before and after the maintainers’ fix",
      bars: [
        { label: "Before the fix", value: 0.6, text: "0.6 MB/s", strong: false },
        { label: "After the fix", value: 15, upTo: 20, text: "15 to 20 MB/s", strong: true },
      ],
    },
  },
  {
    id: "ehr",
    when: "Sep 2026",
    kind: "repository",
    title: "EHR Readmissions Mart",
    line: "Synthetic records in a SQL Server star schema, with a Metabase dashboard.",
    visual: { kind: "window", image: "ehr" },
  },
  {
    id: "periskope",
    when: "Mar 2025",
    kind: "live demo",
    title: "Periskope Chat",
    line: "A chat app rebuilt from one screenshot in 72 hours. It won the offer.",
    visual: { kind: "window", image: "periskope", url: "periskope.morepriyam.com" },
  },
];

export const readmeHeader = {
  name: "Priyam More",
  role: "Software engineer",
  line: "Mobile apps and the servers behind them. I led Pulse to the App Store and Google Play and wrote its video engine in Swift and Kotlin.",
  status: "Open to full-time roles in the US",
  site: "morepriyam.com",
};

export const readmeCardIds = ["header", ...readmeCards.map((card) => card.id)] as const;
