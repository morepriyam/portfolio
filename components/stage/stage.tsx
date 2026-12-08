import type { ReactNode } from "react";
import { StoreBadges } from "@/components/media/store-badges";
import { imageAttrs } from "@/lib/media";
import { screens, type ScreenId } from "@/lib/screens";

type StageProps = {
  screens: readonly ScreenId[];
  priority?: boolean;
  caption: ReactNode;
  label?: string;
};

const shotSizes = "(min-width: 1024px) 200px, (min-width: 640px) 30vw, 46vw";

export function Stage({ screens: ids, priority = false, caption, label }: StageProps) {
  return (
    <figure className="stage-figure">
      <div className="stage" role="region" aria-label="Pulse screens" tabIndex={0}>
        <ul className="shots" role="list">
          {ids.map((id, index) => {
            const screen = screens[id];
            const shot = imageAttrs(screen.image, screen.alt, shotSizes, priority && index === 0);
            return (
              <li key={id} className="shot">
                <img {...shot} alt={shot.alt} />
                <p className="shot-title" translate="no">
                  {screen.title}
                </p>
                <p className="shot-text">{screen.caption}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption>
        <p>
          {label ? <span className="label">{label}</span> : null}
          {label ? " " : null}
          {caption}
        </p>
      </figcaption>
      <StoreBadges />
    </figure>
  );
}
