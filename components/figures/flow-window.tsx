"use client";

import { useEffect, useId, useRef, useState } from "react";

const LINK = 20e6;
const BLOCK = 65536;
const SEND = BLOCK / LINK;
const SLOW = 10;

const MODES = {
  h2: { label: "HTTP/2 before the fix", window: 65536 },
  fix: { label: "HTTP/2 after the fix", window: 4 * 1024 * 1024 },
  h1: { label: "HTTP/1.1", window: Infinity },
} as const;
type Mode = keyof typeof MODES;
const MODE_KEYS = Object.keys(MODES) as Mode[];

function sendTime(k: number, w: number, rtt: number) {
  if (!Number.isFinite(w) || w * SEND >= rtt) return k * SEND;
  return Math.floor(k / w) * rtt + (k % w) * SEND;
}

function fmtRate(bps: number) {
  const mb = bps / 1e6;
  return mb >= 10 ? `${mb.toFixed(0)} MB/s` : `${mb.toFixed(2)} MB/s`;
}

function fmtDuration(s: number) {
  if (s < 60) return `${s.toFixed(s < 10 ? 1 : 0)} s`;
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return `${m} min ${r.toString().padStart(2, "0")} s`;
}

function fmtBusy(busy: number) {
  if (busy >= 0.995) return "100%";
  return `${(busy * 100).toFixed(busy < 0.1 ? 1 : 0)}%`;
}

const W = 600;
const SPAN = 300;

export function FlowWindow() {
  const [mode, setMode] = useState<Mode>("h2");
  const [rttMs, setRttMs] = useState(100);
  const [playing, setPlaying] = useState(true);
  const [t, setT] = useState(0.0021);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();

  const rtt = rttMs / 1000;
  const blocks = MODES[mode].window / BLOCK;
  const windowBytes = MODES[mode].window;
  const rate = Math.min(LINK, windowBytes / rtt);
  const busy = Math.min(1, rate / LINK);
  const upload = 100e6 / rate;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (box.current) io.observe(box.current);
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) setT((x) => (x + dt / SLOW) % 60);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [playing]);

  const half = rtt / 2;
  const data: number[] = [];
  const acks: number[] = [];
  const burst = Number.isFinite(blocks) && blocks * SEND < rtt;
  const from = burst
    ? Math.max(0, (Math.floor(t / rtt) - 1) * blocks)
    : Math.max(0, Math.floor((t - rtt) / SEND));
  const to = burst ? (Math.floor(t / rtt) + 1) * blocks : Math.floor(t / SEND) + 1;
  for (let k = from; k <= to; k++) {
    const age = t - sendTime(k, blocks, rtt);
    if (age < 0) continue;
    if (age < half) data.push(5 + (age / half) * (SPAN - 10));
    else if (age < rtt && burst) acks.push(SPAN - 5 - ((age - half) / half) * (SPAN - 10));
  }

  const rounds = Math.ceil(1 / rtt);
  const sendPerRound = Number.isFinite(blocks) ? Math.min(rtt, blocks * SEND) : rtt;

  return (
    <div className="flow" ref={box}>
      <div className="flow-controls">
        <fieldset className="flow-field">
          <legend className="flow-legend">Protocol</legend>
          <div className="segmented" data-count={MODE_KEYS.length} data-stack="">
            <span className="segmented-thumb" aria-hidden="true" />
            {MODE_KEYS.map((m) => (
              <label key={m}>
                <input
                  type="radio"
                  name={`${id}-mode`}
                  value={m}
                  checked={mode === m}
                  onChange={() => setMode(m)}
                />
                <span>{MODES[m].label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flow-field">
          <label htmlFor={`${id}-rtt`} className="flow-legend">
            Round-trip time between phone and proxy
          </label>
          <div className="rtt">
            <input
              id={`${id}-rtt`}
              type="range"
              min={10}
              max={200}
              step={10}
              value={rttMs}
              onChange={(e) => setRttMs(Number(e.target.value))}
            />
            <output htmlFor={`${id}-rtt`}>{rttMs} ms</output>
          </div>
        </div>
      </div>

      <div className="lane">
        <span>Phone</span>
        <svg viewBox={`0 0 ${SPAN} 40`} role="img" aria-labelledby={`${id}-lane`}>
          <title id={`${id}-lane`}>
            {`Animation of 64 KB data blocks moving from the phone to the proxy, ${
              burst ? "and window updates moving back" : "in a continuous stream"
            }.`}
          </title>
          <line x1="0" x2={SPAN} y1="10" y2="10" className="lane-line" />
          <line x1="0" x2={SPAN} y1="32" y2="32" className="lane-line" strokeDasharray="2 4" />
          {data.map((x, i) => (
            <rect key={`d${i}`} x={x - 5} y="3" width="10" height="14" rx="1.5" className="lane-data" />
          ))}
          {acks.map((x, i) => (
            <circle key={`a${i}`} cx={x} cy="32" r="4.5" strokeWidth="1.5" className="lane-ack" />
          ))}
        </svg>
        <span>Proxy</span>
      </div>
      <p className="key">
        Filled blocks are data, 64 KB each.{" "}
        {burst
          ? "Circles are window updates: the proxy telling the phone it may send more."
          : "The window is large enough that the phone never has to stop."}
      </p>

      <svg viewBox={`0 0 ${W} 22`} className="second" role="img" aria-labelledby={`${id}-sec`}>
        <title id={`${id}-sec`}>
          {`One second of the sender's time: sending ${Math.round(busy * 100)} percent of the time, waiting the rest.`}
        </title>
        <rect x="0" y="0" width={W} height="22" className="second-ground" />
        {Array.from({ length: rounds }, (_, i) => {
          const x = i * rtt * W;
          const w = Math.max(1.5, Math.min(sendPerRound, 1 - i * rtt) * W);
          return <rect key={i} x={x} y="0" width={w} height="22" className="second-send" />;
        })}
      </svg>
      <p className="axis">
        <span>0</span>
        <span>One second of the upload: filled is sending, empty is waiting</span>
        <span>1 s</span>
      </p>

      <dl className="readout" aria-live="polite">
        <div>
          <dt>Throughput</dt>
          <dd>{fmtRate(rate)}</dd>
        </div>
        <div>
          <dt>Sender busy</dt>
          <dd>{fmtBusy(busy)}</dd>
        </div>
        <div>
          <dt>100 MB takes</dt>
          <dd>{fmtDuration(upload)}</dd>
        </div>
      </dl>
      <p className="flow-play">
        <button
          type="button"
          className="button button-secondary"
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? "Pause animation" : "Play animation"}
        </button>
      </p>
    </div>
  );
}
