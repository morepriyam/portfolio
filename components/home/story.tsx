import { ExtLink } from "@/components/chrome/ext-link";
import { RichText } from "@/components/chrome/rich-text";
import { Disclosure } from "@/components/controls/disclosure";
import { SectionHead } from "@/components/home/section-head";
import { StoryArtifact } from "@/components/home/story-artifact";
import type { StoryEntry, WorkLink } from "@/lib/home";

function When({ entry }: { entry: StoryEntry }) {
  if (entry.datetime) {
    return (
      <time className="story-when" dateTime={entry.datetime}>
        {entry.when}
      </time>
    );
  }
  return <p className="story-when">{entry.when}</p>;
}

function StoryLink({ link }: { link: WorkLink }) {
  if (link.href.startsWith("http")) {
    return (
      <ExtLink href={link.href} className="story-link">
        {link.label}
        <span className="story-arrow" aria-hidden="true">
          ↗
        </span>
      </ExtLink>
    );
  }
  const page = link.href.startsWith("/work") || link.href.startsWith("/writing");
  return (
    <a href={link.href} className="story-link">
      {link.label}
      {page ? (
        <span className="story-arrow" aria-hidden="true">
          →
        </span>
      ) : null}
    </a>
  );
}

export function Story({ entries }: { entries: readonly StoryEntry[] }) {
  return (
    <section id="story" className="section" aria-labelledby="story-h">
      <SectionHead id="story-h" title="The story so far" />
      <div className="story-col">
        <ol className="story" role="list">
          {entries.map((entry) => (
            <li
              key={entry.title}
              className="story-step"
              data-now={entry.now ? "" : undefined}
              data-art={entry.artifact ? "" : undefined}
              data-reveal=""
            >
              <span className="story-dot" aria-hidden="true" />
              <When entry={entry} />
              <div className="story-main">
                <h3 className="story-title">{entry.title}</h3>
                <p className="story-summary">
                  <RichText value={entry.summary} />
                </p>
                {entry.links ? (
                  <p className="story-links">
                    {entry.links.map((link) => (
                      <StoryLink key={link.href} link={link} />
                    ))}
                  </p>
                ) : null}
                {entry.details ? (
                  <Disclosure label={entry.detailsLabel ?? "More"}>
                    <ul className="story-details">
                      {entry.details.map((detail, index) => (
                        <li key={index}>
                          <RichText value={detail} />
                        </li>
                      ))}
                    </ul>
                  </Disclosure>
                ) : null}
              </div>
              {entry.artifact ? <StoryArtifact artifact={entry.artifact} /> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
