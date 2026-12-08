import type { ReactNode } from "react";
import { ScreenStrip } from "@/components/stage/screen-strip";
import { StoreBadges } from "@/components/media/store-badges";
import { imageAttrs } from "@/lib/media";
import { screens, stageNote, type ScreenId, type ScreenView } from "@/lib/screens";

type StageProps = {
  screens: readonly ScreenId[];
  priority?: boolean;
  caption: ReactNode;
  label?: string;
};

export function Stage({ screens: ids, priority = false, caption, label }: StageProps) {
  const views: ScreenView[] = ids.map((id, index) => {
    const screen = screens[id];
    return {
      id,
      title: screen.title,
      caption: screen.caption,
      shot: imageAttrs(screen.image, screen.alt, "(min-width: 640px) 188px, 176px", priority && index === 0),
      thumb: imageAttrs(screen.image, "", "48px"),
    };
  });

  return (
    <figure className="stage-figure">
      <ScreenStrip screens={views} />
      <figcaption>
        <p>
          {label ? <span className="label">{label}</span> : null}
          {label ? " " : null}
          {caption}
        </p>
        <p className="note">{stageNote}</p>
      </figcaption>
      <StoreBadges />
    </figure>
  );
}
