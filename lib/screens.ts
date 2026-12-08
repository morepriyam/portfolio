import type { StaticImageData } from "next/image";
import recorder from "@/media/pulse-recorder.png";
import captions from "@/media/pulse-captions.png";
import models from "@/media/pulse-models.png";
import drafts from "@/media/pulse-drafts.png";
import type { ImageAttrs } from "@/lib/media";

export type ScreenId = "recorder" | "captions" | "models" | "drafts";

export type Screen = {
  id: ScreenId;
  title: string;
  caption: string;
  image: StaticImageData;
  alt: string;
};

export type ScreenView = {
  id: ScreenId;
  title: string;
  caption: string;
  shot: ImageAttrs;
  thumb: ImageAttrs;
};

export const screens: Record<ScreenId, Screen> = {
  recorder: {
    id: "recorder",
    title: "Recorder",
    caption:
      "The segmented recorder builds one video from many short clips and recovers them after a phone call or an app exit.",
    image: recorder,
    alt: "Pulse recorder: a camera view with a record button and six numbered clip thumbnails along the bottom.",
  },
  captions: {
    id: "captions",
    title: "Captions",
    caption:
      "Captions with timing for each word, from Whisper models running on the phone’s GPU.",
    image: captions,
    alt: "Pulse captions editor: a video preview with a caption whose first word is highlighted, and an editable caption line below.",
  },
  models: {
    id: "models",
    title: "Models",
    caption:
      "Four speech models to pick from. They run on the phone, so speech never leaves it.",
    image: models,
    alt: "Pulse on-device AI sheet: four Whisper speech models to choose from, with their sizes, for captions that never leave the phone.",
  },
  drafts: {
    id: "drafts",
    title: "Drafts",
    caption:
      "Drafts, each with its clip count and length, kept in an offline-first SQLite library on the phone.",
    image: drafts,
    alt: "Pulse home screen in dark mode: a list of video drafts, each with its clip count and length.",
  },
};

export const stageNote =
  "Swipe the screens, tap the strip, or use the arrow keys. With reduced motion on, nothing slides.";
