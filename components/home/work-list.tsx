import Link from "next/link";
import { ExtLink } from "@/components/chrome/ext-link";
import { RichText } from "@/components/chrome/rich-text";
import { MiniBars } from "@/components/figures/mini-bars";
import { Disclosure } from "@/components/controls/disclosure";
import { SectionHead } from "@/components/home/section-head";
import { WorkVisual } from "@/components/home/work-visual";
import type { WorkItem, WorkLink } from "@/lib/home";
import type { Rich } from "@/lib/rich";

type WorkListProps = { items: readonly WorkItem[]; also: Rich };

function RowLink({ item }: { item: WorkItem }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        className="row-link"
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby="newtab-hint"
      >
        {item.title}
      </a>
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

function SubLinks({ links }: { links: readonly WorkLink[] }) {
  return (
    <ul className="work-links" role="list">
      {links.map((link) => (
        <li key={link.href}>
          <ExtLink href={link.href} className="work-sublink">
            {link.label}
          </ExtLink>
        </li>
      ))}
    </ul>
  );
}

function asideKind(item: WorkItem) {
  if (item.visual?.kind === "flow") return "wide";
  if (item.chart || item.visual) return "side";
  return undefined;
}

function Aside({ item }: { item: WorkItem }) {
  if (item.chart) return <MiniBars {...item.chart} />;
  if (item.visual) return <WorkVisual visual={item.visual} />;
  return null;
}

export function WorkList({ items, also }: WorkListProps) {
  return (
    <section id="work" className="section work" aria-labelledby="work-h">
      <span id="newtab-hint" hidden>
        opens in a new tab
      </span>
      <SectionHead id="work-h" title="Selected work" />
      <ul className="grouped surface work-rows" role="list">
        {items.map((item) => (
          <li
            className="row work-row"
            key={item.href}
            data-aside={asideKind(item)}
            data-reveal=""
          >
            <When item={item} />
            <span className="kind">{item.kind}</span>
            <div className="work-main">
              <h3 className="what" translate={item.noTranslate ? "no" : undefined}>
                <RowLink item={item} />
              </h3>
              <p className="desc">{item.desc}</p>
              {item.links ? <SubLinks links={item.links} /> : null}
            </div>
            <Aside item={item} />
          </li>
        ))}
      </ul>
      <div className="also">
        <Disclosure label="Also merged in two other projects">
          <p>
            <RichText value={also} />
          </p>
        </Disclosure>
      </div>
    </section>
  );
}
