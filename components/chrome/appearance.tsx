"use client";

import { useEffect, useId, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Segmented } from "@/components/controls/segmented";

const options = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

type ThemeChoice = (typeof options)[number]["value"];

export function Appearance() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const id = useId();

  useEffect(() => setMounted(true), []);

  const value = mounted ? options.find((option) => option.value === theme)?.value : undefined;

  function choose(next: ThemeChoice) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) {
      setTheme(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setTheme(next)));
  }

  return (
    <Segmented
      name={`${id}-theme`}
      legend="Appearance"
      showLegend
      className="appearance"
      options={options}
      value={value}
      onValueChange={choose}
    />
  );
}
