import { Flow } from "@/components/figures/flow";
import type { WorkVisual as Visual } from "@/lib/home";
import { imageAttrs } from "@/lib/media";

const windowSizes = "(min-width: 1024px) 340px, (min-width: 640px) 480px, 92vw";

export function WorkVisual({ visual }: { visual: Visual }) {
  if (visual.kind === "flow") {
    return (
      <div className="work-visual work-flow">
        <Flow {...visual.flow} />
      </div>
    );
  }
  const shot = imageAttrs(visual.shot.image, visual.shot.alt, windowSizes);
  return (
    <div className="work-visual work-window">
      <div className="window-bar" aria-hidden="true">
        <span className="window-dots" />
        {visual.url ? <span className="window-url">{visual.url}</span> : null}
      </div>
      <img {...shot} alt={shot.alt} loading="lazy" decoding="async" />
    </div>
  );
}
