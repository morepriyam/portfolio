"use client";

import type React from "react";
import { useState } from "react";

export function Bio({ short, long }: { short: React.ReactNode; long: React.ReactNode }) {
  const [full, setFull] = useState(false);
  return (
    <div>
      <div className="bio-switch" role="group" aria-label="About me length">
        <button type="button" aria-pressed={!full} onClick={() => setFull(false)}>
          Short
        </button>
        <button type="button" aria-pressed={full} onClick={() => setFull(true)}>
          Long
        </button>
      </div>
      <div aria-live="polite">{full ? long : short}</div>
    </div>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
    >
      <span aria-live="polite">{done ? "(copied)" : "(copy)"}</span>
    </button>
  );
}
