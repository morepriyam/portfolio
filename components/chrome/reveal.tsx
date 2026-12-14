"use client";

import { useEffect } from "react";

export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const fold = innerHeight * 0.85;
    const pending = targets.filter((el) => {
      if (el.getBoundingClientRect().top < fold) {
        el.dataset.seen = "";
        return false;
      }
      return true;
    });
    document.documentElement.dataset.motion = "";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.seen = "";
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    pending.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
