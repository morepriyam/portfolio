import { MiniBars } from "@/components/figures/mini-bars";
import type { StoryArtifact as Artifact } from "@/lib/home";
import { imageAttrs } from "@/lib/media";

const artSizes = "(min-width: 1024px) 240px, 320px";

export function StoryArtifact({ artifact }: { artifact: Artifact }) {
  switch (artifact.kind) {
    case "bars":
      return (
        <div className="story-art art-bars">
          <MiniBars {...artifact.chart} />
        </div>
      );
    case "paper":
      return (
        <div className="story-art art-paper">
          <p className="paper-label">{artifact.label}</p>
          <p className="paper-title">{artifact.title}</p>
          <p className="paper-meta">{artifact.meta}</p>
        </div>
      );
    case "window": {
      const shot = imageAttrs(artifact.shot.image, artifact.shot.alt, artSizes);
      return (
        <div className="story-art art-window">
          <div className="window-bar" aria-hidden="true">
            <span className="window-dots" />
            <span className="window-url">{artifact.url}</span>
          </div>
          <div className="art-crop">
            <img {...shot} alt={shot.alt} loading="lazy" decoding="async" />
          </div>
        </div>
      );
    }
    case "phone":
    case "photo": {
      const shot = imageAttrs(artifact.shot.image, artifact.shot.alt, artSizes);
      return (
        <div className={`story-art art-${artifact.kind}`}>
          <div className="art-crop">
            <img {...shot} alt={shot.alt} loading="lazy" decoding="async" />
          </div>
        </div>
      );
    }
  }
}
