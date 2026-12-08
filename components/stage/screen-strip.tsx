"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { ScreenView } from "@/lib/screens";

type ScreenStripProps = { screens: readonly ScreenView[] };

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ScreenStrip({ screens }: ScreenStripProps) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const slides = useRef<(HTMLLIElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pending = useRef<number | null>(null);
  const uid = useId();
  const panelId = `${uid}-panel`;

  const offsetOf = useCallback((index: number) => {
    const first = slides.current[0];
    const target = slides.current[index];
    if (!first || !target) return 0;
    return target.offsetLeft - first.offsetLeft;
  }, []);

  const select = useCallback(
    (index: number, options: { instant?: boolean; writeHash?: boolean } = {}) => {
      const viewfinder = list.current;
      const screen = screens[index];
      if (!viewfinder || !screen) return;
      setActive(index);
      const left = offsetOf(index);
      if (Math.abs(viewfinder.scrollLeft - left) > 1) {
        pending.current = index;
        viewfinder.scrollTo({
          left,
          behavior: options.instant || prefersReducedMotion() ? "auto" : "smooth",
        });
      }
      if (options.writeHash !== false) {
        history.replaceState(null, "", `#screen-${screen.id}`);
      }
    },
    [offsetOf, screens],
  );

  useEffect(() => {
    const viewfinder = list.current;
    if (!viewfinder) return;
    let frame = 0;

    const settle = () => {
      frame = 0;
      const step = offsetOf(1);
      if (step <= 0) return;
      const index = Math.min(screens.length - 1, Math.max(0, Math.round(viewfinder.scrollLeft / step)));
      if (pending.current !== null) {
        if (index === pending.current) pending.current = null;
        return;
      }
      setActive((current) => {
        if (current === index) return current;
        history.replaceState(null, "", `#screen-${screens[index].id}`);
        return index;
      });
    };

    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(settle);
    };
    const onScrollEnd = () => {
      pending.current = null;
      settle();
    };

    viewfinder.addEventListener("scroll", onScroll, { passive: true });
    viewfinder.addEventListener("scrollend", onScrollEnd);
    return () => {
      viewfinder.removeEventListener("scroll", onScroll);
      viewfinder.removeEventListener("scrollend", onScrollEnd);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, [offsetOf, screens]);

  useEffect(() => {
    const fromHash = () => {
      const match = /^#screen-(.+)$/.exec(window.location.hash);
      if (!match) return;
      const index = screens.findIndex((screen) => screen.id === match[1]);
      if (index >= 0) select(index, { instant: true, writeHash: false });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [screens, select]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = screens.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  const current = screens[active];

  return (
    <div className="stage" data-active={active}>
      <ul className="viewfinder" tabIndex={0} aria-label="Pulse screens" ref={list}>
        {screens.map((screen, index) => (
          <li
            key={screen.id}
            id={`screen-${screen.id}`}
            className="slide"
            ref={(node) => {
              slides.current[index] = node;
            }}
          >
            <img {...screen.shot} alt={screen.shot.alt} />
          </li>
        ))}
      </ul>
      <div className="strip" role="tablist" aria-label="Choose a screen" onKeyDown={onKeyDown}>
        <span className="frame" aria-hidden="true" />
        {screens.map((screen, index) => (
          <button
            key={screen.id}
            type="button"
            role="tab"
            id={`${uid}-tab-${screen.id}`}
            aria-selected={index === active}
            aria-controls={panelId}
            tabIndex={index === active ? 0 : -1}
            data-screen={screen.id}
            className="thumb"
            onClick={() => select(index)}
            ref={(node) => {
              tabs.current[index] = node;
            }}
          >
            <img {...screen.thumb} alt="" />
            <span className="thumb-name">{screen.title}</span>
          </button>
        ))}
      </div>
      <div className="panel" role="tabpanel" id={panelId} aria-labelledby={`${uid}-tab-${current.id}`}>
        <p className="panel-title" translate="no">
          {current.title}
        </p>
        <p className="panel-text" key={active}>
          {current.caption}
        </p>
      </div>
    </div>
  );
}
