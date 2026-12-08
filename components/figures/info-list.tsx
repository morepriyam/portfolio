import type { ReactNode } from "react";

type InfoListProps = { rows: readonly { term: string; detail: ReactNode }[] };

export function InfoList({ rows }: InfoListProps) {
  return (
    <dl className="info">
      {rows.map((row) => (
        <div className="info-row" key={row.term}>
          <dt>{row.term}</dt>
          <dd>{row.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
