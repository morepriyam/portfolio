import { RichText } from "@/components/chrome/rich-text";
import { SectionHead } from "@/components/home/section-head";
import type { HistoryRow } from "@/lib/home";

type HistoryProps = { id: string; title: string; intro: string; rows: readonly HistoryRow[] };

export function History({ id, title, intro, rows }: HistoryProps) {
  return (
    <section className="section split" aria-labelledby={id}>
      <SectionHead id={id} title={title} intro={intro} />
      <ul className="plain-rows">
        {rows.map((row) => (
          <li key={row.what}>
            <p className="when">{row.when}</p>
            <h3 className="what">{row.what}</h3>
            {row.desc ? (
              <p className="desc">
                <RichText value={row.desc} />
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
