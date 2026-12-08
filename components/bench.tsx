type Row = { draft: string; a: number; b: number };

function fmt(s: number) {
  return s < 1 ? `${Math.round(s * 1000)} ms` : `${s.toFixed(1)} s`;
}

/* Paired horizontal bars, each row scaled to its own slower value. */
export function Bench({ rows, a, b, device }: { rows: Row[]; a: string; b: string; device: string }) {
  return (
    <div>
      <p className="legend">
        <strong className="device">{device}</strong>
        <span className="a">{a}</span>
        <span className="b">{b}</span>
      </p>
      <ul className="bench">
        {rows.map((r) => {
          const max = Math.max(r.a, r.b);
          return (
            <li key={r.draft}>
              <span className="draft">{r.draft}</span>
              <span className="bars">
                <span className="bar a">
                  <span className="fill" style={{ width: `${(r.a / max) * 100}%` }} />
                  <span className="val">
                    <span className="sr-only">{a}: </span>
                    {fmt(r.a)}
                  </span>
                </span>
                <span className="bar b">
                  <span className="fill" style={{ width: `${(r.b / max) * 100}%` }} />
                  <span className="val">
                    <span className="sr-only">{b}: </span>
                    {fmt(r.b)}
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
