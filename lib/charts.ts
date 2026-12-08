export type Bar = {
  label: string;
  value: number;
  upTo?: number;
  text: string;
  tone: "strong" | "muted";
};

export type BarChart = {
  title: string;
  caption: string;
  max: number;
  bars: readonly Bar[];
};
