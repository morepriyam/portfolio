import type { WorkVisual as Visual } from "@/lib/home";
import { imageAttrs } from "@/lib/media";

const windowSizes = "(min-width: 1024px) 340px, (min-width: 640px) 480px, 92vw";
const phoneSizes = "(min-width: 1024px) 104px, 28vw";

export function WorkVisual({ visual }: { visual: Visual }) {
  if (visual.kind === "window") {
    const shot = imageAttrs(visual.shot.image, visual.shot.alt, windowSizes);
    return (
      <div className="work-visual work-window">
        <img {...shot} alt={shot.alt} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className="work-visual work-phones">
      {visual.shots.map((item, index) => {
        const shot = imageAttrs(item.image, item.alt, phoneSizes);
        const alt = index === 0 ? visual.alt : "";
        return <img key={item.alt} {...shot} alt={alt} loading="lazy" decoding="async" />;
      })}
    </div>
  );
}
