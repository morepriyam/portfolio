import Image, { type StaticImageData } from "next/image";
import recorder from "@/media/pulse-recorder.png";
import captions from "@/media/pulse-captions.png";
import models from "@/media/pulse-models.png";
import drafts from "@/media/pulse-drafts.png";
import appStore from "@/media/badge-app-store.svg";
import googlePlay from "@/media/badge-google-play.png";
import { site } from "@/lib/site";

const screens: Record<string, { src: StaticImageData; alt: string }> = {
  recorder: {
    src: recorder,
    alt: "Pulse recorder: a camera view with a record button and six numbered clip thumbnails along the bottom.",
  },
  captions: {
    src: captions,
    alt: "Pulse captions editor: a video preview with a caption whose first word is highlighted, and an editable caption line below.",
  },
  models: {
    src: models,
    alt: "Pulse on-device AI sheet: four Whisper speech models to choose from, with their sizes, for captions that never leave the phone.",
  },
  drafts: {
    src: drafts,
    alt: "Pulse home screen in dark mode: a list of video drafts, each with its clip count and length.",
  },
};

export function Phones({
  show,
  priority = false,
}: {
  show: (keyof typeof screens)[];
  priority?: boolean;
}) {
  return (
    <div className="phones" style={{ ["--n" as string]: show.length }}>
      {show.map((k) => (
        <div className="phone" key={k}>
          <Image
            src={screens[k].src}
            alt={screens[k].alt}
            sizes="(max-width: 640px) 31vw, 200px"
            priority={priority}
          />
        </div>
      ))}
    </div>
  );
}

export function StoreBadges() {
  return (
    <div className="stores">
      <a href={site.appStore} target="_blank" rel="noopener noreferrer">
        <Image src={appStore} alt="Download Pulse on the App Store (opens in a new tab)" width={120} height={40} unoptimized />
      </a>
      <a href={site.googlePlay} target="_blank" rel="noopener noreferrer">
        <Image
          src={googlePlay}
          alt="Get Pulse on Google Play (opens in a new tab)"
          width={134}
          height={40}
        />
      </a>
    </div>
  );
}
