"use client";

import { useEffect, useId, useRef, useState } from "react";

/*
  A model of one upload stream, not a packet capture.
  The link carries 20 MB/s. Data moves in 64 KB blocks. The sender may have
  at most `window` bytes unacknowledged; the receiver's WINDOW_UPDATE for a
  block arrives one round trip after the block was sent.
*/

const LINK = 20e6; // bytes per second
const BLOCK = 65536; // bytes
const SEND = BLOCK / LINK; // seconds to put one block on the wire
const SLOW = 10; // animation runs 10 times slower than real time

const MODES = {
  h2: { label: "HTTP/2 before the fix", window: 65536, note: "64 KB window" },
  fix: { label: "HTTP/2 after the fix", window: 4 * 1024 * 1024, note: "4 MB buffers" },
  h1: { label: "HTTP/1.1", window: Infinity, note: "TCP window grows" },
} as const;
type Mode = keyof typeof MODES;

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

  // Blocks in flight and window updates on their way back.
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

  // One second of sender activity.
  const rounds = Math.ceil(1 / rtt);
  const sendPerRound = Number.isFinite(blocks) ? Math.min(rtt, blocks * SEND) : rtt;

  return (
    <div className="flow" ref={box}>
      <div className="controls">
        <fieldset>
          <legend>Protocol</legend>
          <div className="seg">
            {(Object.keys(MODES) as Mode[]).map((m) => (
              <label key={m}>
                <input
                  type="radio"
                  name={`${id}-mode`}
                  value={m}
                  checked={mode === m}
                  onChange={() => setMode(m)}
                />
                {MODES[m].label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={`${id}-rtt`} className="muted" style={{ fontSize: "0.95rem" }}>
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
          <line x1="0" x2={SPAN} y1="10" y2="10" stroke="var(--rule)" />
          <line x1="0" x2={SPAN} y1="32" y2="32" stroke="var(--rule)" strokeDasharray="2 4" />
          {data.map((x, i) => (
            <rect key={`d${i}`} x={x - 5} y="3" width="10" height="14" rx="1.5" fill="var(--pen)" />
          ))}
          {acks.map((x, i) => (
            <circle key={`a${i}`} cx={x} cy="32" r="4.5" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="1.5" />
          ))}
        </svg>
        <span>Proxy</span>
      </div>
      <p className="key">
        Blue blocks are data, 64 KB each.{" "}
        {burst
          ? "Circles are window updates: the proxy telling the phone it may send more."
          : "The window is large enough that the phone never has to stop."}
      </p>

      <svg viewBox={`0 0 ${W} 22`} className="strip" role="img" aria-labelledby={`${id}-sec`}>
        <title id={`${id}-sec`}>
          {`One second of the sender's time: sending ${Math.round(busy * 100)} percent of the time, waiting the rest.`}
        </title>
        <rect x="0" y="0" width={W} height="22" fill="var(--wash)" stroke="var(--rule)" />
        {Array.from({ length: rounds }, (_, i) => {
          const x = i * rtt * W;
          const w = Math.max(1.5, Math.min(sendPerRound, 1 - i * rtt) * W);
          return <rect key={i} x={x} y="0" width={w} height="22" fill="var(--pen)" />;
        })}
      </svg>
      <p className="axis">
        <span>0</span>
        <span>One second of the upload: blue is sending, grey is waiting</span>
        <span>1 s</span>
      </p>

      <dl className="readout" aria-live="polite">
        <div>
          <dt>Throughput</dt>
          <dd>{fmtRate(rate)}</dd>
        </div>
        <div>
          <dt>Sender busy</dt>
          <dd>{busy >= 0.995 ? "100%" : `${(busy * 100).toFixed(busy < 0.1 ? 1 : 0)}%`}</dd>
        </div>
        <div>
          <dt>100 MB takes</dt>
          <dd>{fmtDuration(upload)}</dd>
        </div>
      </dl>
      <p style={{ margin: "0.75rem 0 0" }}>
        <button
          type="button"
          className="copy"
          style={{ marginLeft: "-0.25rem" }}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? "Pause animation" : "Play animation"}
        </button>
      </p>
    </div>
  );
}
