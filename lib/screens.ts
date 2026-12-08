import type { StaticImageData } from "next/image";
import recorder from "@/media/pulse-recorder.png";
import captions from "@/media/pulse-captions.png";
import models from "@/media/pulse-models.png";
import drafts from "@/media/pulse-drafts.png";

export type ScreenId = "recorder" | "captions" | "models" | "drafts";

type Screen = {
  id: ScreenId;
  title: string;
  caption: string;
  image: StaticImageData;
  alt: string;
};

export const screens: Record<ScreenId, Screen> = {
  recorder: {
    id: "recorder",
    title: "Recorder",
    caption: "One video from many short clips. It recovers them after a call or an app exit.",
    image: recorder,
    alt: "Pulse recorder: a camera view with a record button and six numbered clip thumbnails along the bottom.",
  },
  captions: {
    id: "captions",
    title: "Captions",
    caption: "Captions timed word by word, from Whisper on the phone’s GPU.",
    image: captions,
    alt: "Pulse captions editor: a video preview with a caption whose first word is highlighted, and an editable caption line below.",
  },
  models: {
    id: "models",
    title: "Models",
    caption: "Four speech models that run on the phone, so captions need no cloud service.",
    image: models,
    alt: "Pulse on-device AI sheet: four Whisper speech models to choose from, with their sizes, for captions made on the phone.",
  },
  drafts: {
    id: "drafts",
    title: "Drafts",
    caption: "Drafts with clip counts and lengths, in an offline-first SQLite library.",
    image: drafts,
    alt: "Pulse home screen in dark mode: a list of video drafts, each with its clip count and length.",
  },
};
