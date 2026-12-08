import type { HistoryRow } from "@/lib/home";

type HistoryProps = { id: string; title: string; rows: readonly HistoryRow[] };

export function History({ id, title, rows }: HistoryProps) {
  return (
    <section className="section split" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className="plain-rows">
        {rows.map((row) => (
          <li key={row.what}>
            <p className="when">{row.when}</p>
            <h3 className="what">{row.what}</h3>
            {row.desc ? <p className="desc">{row.desc}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
