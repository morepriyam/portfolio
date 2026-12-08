import type { BenchRow } from "@/lib/bench";

type BenchProps = { rows: readonly BenchRow[]; a: string; b: string; device: string };

function fmt(seconds: number) {
  return seconds < 1 ? `${Math.round(seconds * 1000)} ms` : `${seconds.toFixed(1)} s`;
}

function width(value: number, max: number) {
  return `${(value / max) * 100}%`;
}

export function Bench({ rows, a, b, device }: BenchProps) {
  return (
    <div className="bench">
      <p className="legend">
        <strong className="device">{device}</strong>
        <span className="swatch tone-strong">{a}</span>
        <span className="swatch tone-muted">{b}</span>
      </p>
      <ul className="bench-rows" role="list">
        {rows.map((row) => {
          const max = Math.max(row.a, row.b);
          return (
            <li key={row.draft}>
              <span className="draft">{row.draft}</span>
              <span className="bars">
                <span className="bar">
                  <svg width="100%" height="10" aria-hidden="true" className="tone-strong">
                    <rect width={width(row.a, max)} height="10" rx="5" />
                  </svg>
                  <span className="val">
                    <span className="sr-only">{a}: </span>
                    {fmt(row.a)}
                  </span>
                </span>
                <span className="bar">
                  <svg width="100%" height="10" aria-hidden="true" className="tone-muted">
                    <rect width={width(row.b, max)} height="10" rx="5" />
                  </svg>
                  <span className="val">
                    <span className="sr-only">{b}: </span>
                    {fmt(row.b)}
                  </span>
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
