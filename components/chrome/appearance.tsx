"use client";

import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";

const options = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

export function Appearance() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const id = useId();

  useEffect(() => setMounted(true), []);

  return (
    <fieldset className="appearance">
      <legend className="appearance-legend">Appearance</legend>
      <div className="segmented" data-count={options.length}>
        <span className="segmented-thumb" aria-hidden="true" />
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={`${id}-theme`}
              value={option.value}
              checked={mounted && theme === option.value}
              onChange={() => setTheme(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
