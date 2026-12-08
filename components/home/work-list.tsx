import type { ReactNode } from "react";
import Link from "next/link";
import { MiniBars } from "@/components/figures/mini-bars";
import type { WorkItem } from "@/lib/home";

type WorkListProps = { items: readonly WorkItem[]; also: ReactNode };

function RowLink({ item }: { item: WorkItem }) {
  if (item.external) {
    return (
      <a href={item.href} className="row-link" target="_blank" rel="noopener noreferrer">
        {item.title}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={item.href} className="row-link">
      {item.title}
    </Link>
  );
}

export function WorkList({ items, also }: WorkListProps) {
  return (
    <section id="work" className="section work" aria-labelledby="work-h">
      <h2 id="work-h">Selected work</h2>
      <ul className="grouped work-rows">
        {items.map((item) => (
          <li className="row work-row" key={item.href} data-chart={item.chart ? "" : undefined}>
            <p className="when">
              <time>{item.when}</time>
              <span className="kind">{item.kind}</span>
            </p>
            <div className="work-main">
              <h3 className="what" translate={item.title === "pulse-editor" ? "no" : undefined}>
                <RowLink item={item} />
                <span className="kind kind-inline">{item.kind}</span>
              </h3>
              <p className="desc">{item.desc}</p>
            </div>
            {item.chart ? <MiniBars {...item.chart} /> : null}
          </li>
        ))}
      </ul>
      <p className="also">{also}</p>
    </section>
  );
}
