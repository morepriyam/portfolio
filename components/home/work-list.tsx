import Link from "next/link";
import { ExtLink } from "@/components/chrome/ext-link";
import { RichText } from "@/components/chrome/rich-text";
import { MiniBars } from "@/components/figures/mini-bars";
import { SectionHead } from "@/components/home/section-head";
import type { WorkItem } from "@/lib/home";
import type { Rich } from "@/lib/rich";

type WorkListProps = { items: readonly WorkItem[]; also: Rich };

function RowLink({ item }: { item: WorkItem }) {
  if (item.external) {
    return (
      <ExtLink href={item.href} className="row-link">
        {item.title}
      </ExtLink>
    );
  }
  return (
    <Link href={item.href} className="row-link">
      {item.title}
    </Link>
  );
}

function When({ item }: { item: WorkItem }) {
  if (item.datetime) {
    return (
      <time className="when" dateTime={item.datetime}>
        {item.when}
      </time>
    );
  }
  return <span className="when">{item.when}</span>;
}

export function WorkList({ items, also }: WorkListProps) {
  return (
    <section id="work" className="section work" aria-labelledby="work-h">
      <SectionHead
        id="work-h"
        title="Selected work"
        intro="Two case studies, a write-up and two repositories, with the measurements and code behind them."
      />
      <ul className="grouped work-rows">
        {items.map((item) => (
          <li className="row work-row" key={item.href} data-chart={item.chart ? "" : undefined}>
            <When item={item} />
            <span className="kind">{item.kind}</span>
            <div className="work-main">
              <h3 className="what" translate={item.noTranslate ? "no" : undefined}>
                <RowLink item={item} />
              </h3>
              <p className="desc">{item.desc}</p>
            </div>
            {item.chart ? <MiniBars {...item.chart} /> : null}
          </li>
        ))}
      </ul>
      <p className="also">
        <RichText value={also} />
      </p>
    </section>
  );
}
