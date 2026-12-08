"use client";

import { useEffect, useRef, useState } from "react";

type CopyEmailProps = { email: string };

export function CopyEmail({ email }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" className="button button-secondary copy-email" onClick={copy}>
      <span aria-live="polite">
        <span key={copied ? "copied" : "copy"} className="copy-label">
          {copied ? "Copied" : "Copy email"}
        </span>
      </span>
    </button>
  );
}
