import { RichText } from "@/components/chrome/rich-text";
import { Disclosure } from "@/components/controls/disclosure";
import { SectionHead } from "@/components/home/section-head";
import type { StoryEntry } from "@/lib/home";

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

export function Story({ entries }: { entries: readonly StoryEntry[] }) {
  return (
    <section id="story" className="section split" aria-labelledby="story-h">
      <SectionHead
        id="story-h"
        title="The story so far"
        intro="Where I started, what I built along the way, and what I’m looking for now."
      />
      <div className="story-col">
        <ol className="story" role="list">
          {entries.map((entry) => (
            <li
              key={entry.title}
              className={entry.now ? "story-step glass" : "story-step"}
              data-now={entry.now ? "" : undefined}
            >
              <When entry={entry} />
              <h3 className="story-title">{entry.title}</h3>
              <p className="story-summary">
                <RichText value={entry.summary} />
              </p>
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
            </li>
          ))}
        </ol>
        <p className="story-resume">
          <a href="/resume.pdf">Full resume (PDF)</a>
        </p>
      </div>
    </section>
  );
}
