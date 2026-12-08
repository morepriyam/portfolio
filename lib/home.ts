import type { StaticImageData } from "next/image";
import ehrDashboard from "@/media/ehr-dashboard.jpg";
import periskopeChat from "@/media/periskope-chat.jpg";
import pulseCaptions from "@/media/pulse-captions.png";
import pulseDrafts from "@/media/pulse-drafts.png";
import pulseRecorder from "@/media/pulse-recorder.png";
import type { BarChart } from "@/lib/charts";
import type { Rich } from "@/lib/rich";
import { site } from "@/lib/site";

export type WorkShot = { image: StaticImageData; alt: string };

export type WorkVisual =
  | { kind: "window"; shot: WorkShot }
  | { kind: "phones"; alt: string; shots: readonly WorkShot[] };

export type WorkLink = { label: string; href: string };

export type WorkItem = {
  when: string;
  datetime?: string;
  title: string;
  href: string;
  external: boolean;
  noTranslate?: boolean;
  kind: "case study" | "write-up" | "repository" | "live demo";
  desc: string;
  chart?: BarChart;
  visual?: WorkVisual;
  links?: readonly WorkLink[];
};

export type StoryEntry = {
  when: string;
  datetime?: string;
  title: string;
  summary: Rich;
  detailsLabel?: string;
  details?: readonly Rich[];
  now?: boolean;
};

export const heroSentence =
  "I ship mobile apps. At Medical Informatics Engineering I led Pulse to the App Store and Google Play, wrote its video engine, and built the uploads, server and iOS releases behind it.";

export const workItems: readonly WorkItem[] = [
  {
    when: "2025–2026",
    title: "Pulse and PulseVault",
    href: "/work/pulse",
    external: false,
    kind: "case study",
    desc: "The app I led at MIE, and the self-hosted video server behind it that I designed for my M.S. thesis.",
    visual: {
      kind: "phones",
      alt: "Three Pulse screens: the drafts list, the recorder and the captions editor.",
      shots: [
        {
          image: pulseDrafts,
          alt: "Pulse home screen in dark mode: a list of video drafts with clip counts and lengths.",
        },
        {
          image: pulseRecorder,
          alt: "Pulse recorder: a camera view with a record button and numbered clip thumbnails.",
        },
        {
          image: pulseCaptions,
          alt: "Pulse captions editor: a video preview with a highlighted word in the caption.",
        },
      ],
    },
    links: [
      { label: "App Store", href: site.appStore },
      { label: "Google Play", href: site.googlePlay },
    ],
  },
  {
    when: "Oct 2026",
    datetime: "2026-10",
    title: "pulse-editor",
    href: "/work/pulse-editor",
    external: false,
    noTranslate: true,
    kind: "case study",
    desc: "A video engine for React Native in Swift and Kotlin, with no FFmpeg. It replaced Pulse’s old editor and joins 20 clips in under 6 seconds on the phone.",
    chart: {
      title:
        "Joining 20 clips, debug builds. On a Galaxy S24 Ultra pulse-editor took 8.6 seconds and RNVT took 23.2. On an iPhone 17 Pro Max pulse-editor took 1.6 seconds and RNVT took 1.2, because pulse-editor re-encodes the audio to keep joins in sync.",
      caption:
        "Join 20 clips, debug builds. On the iPhone it is slower, because it re-encodes audio to keep joins in sync.",
      max: 23.2,
      bars: [
        { label: "Galaxy S24 Ultra, pulse-editor", value: 8.6, text: "8.6 s", tone: "strong" },
        { label: "Galaxy S24 Ultra, RNVT (FFmpeg)", value: 23.2, text: "23.2 s", tone: "muted" },
        { label: "iPhone 17 Pro Max, pulse-editor", value: 1.6, text: "1.6 s", tone: "strong" },
        { label: "iPhone 17 Pro Max, RNVT (FFmpeg)", value: 1.2, text: "1.2 s", tone: "muted" },
      ],
    },
  },
  {
    when: "Sep 2026",
    datetime: "2026-09",
    title: "EHR Readmissions Mart",
    href: "https://github.com/morepriyam/ehr-readmissions-mart",
    external: true,
    kind: "repository",
    desc: "Synthetic patient records loaded into SQL Server, modeled as a star schema, checked by a reconciliation script and reported as a 30-day readmission dashboard.",
    visual: {
      kind: "window",
      shot: {
        image: ehrDashboard,
        alt: "Metabase dashboard titled Inpatient readmissions: a 17.8% 30-day readmission rate, a monthly rate line chart, a bar chart by organization and a table by month.",
      },
    },
  },
  {
    when: "Jul 2026",
    datetime: "2026-07",
    title: "Why uploads crawled behind our proxy",
    href: "/writing/uploads",
    external: false,
    kind: "write-up",
    desc: "Two upload bugs behind our proxy: interrupted uploads restarted from zero, and the rest ran near 0.6 MB/s. I reproduced both in Docker, and the maintainers’ fix took uploads to 15 to 20 MB/s.",
    chart: {
      title: "Uploads ran at about 0.6 MB/s before the fix and 15 to 20 MB/s after it.",
      caption: "Upload speed behind the proxy.",
      max: 20,
      bars: [
        { label: "Before the fix", value: 0.6, text: "0.6 MB/s", tone: "muted" },
        { label: "After the fix", value: 15, upTo: 20, text: "15 to 20 MB/s", tone: "strong" },
      ],
    },
  },
  {
    when: "Mar 2025",
    datetime: "2025-03",
    title: "Periskope Chat",
    href: "https://periskope.morepriyam.com",
    external: true,
    kind: "live demo",
    desc: "A hiring challenge: rebuild a chat product from one screenshot. I shipped a real-time chat app with Next.js and Supabase in 72 hours and got the offer. The demo signs you in with one click.",
    visual: {
      kind: "window",
      shot: {
        image: periskopeChat,
        alt: "Periskope Chat demo: an inbox of labeled conversations on the left and an open chat on the right, with green sent messages explaining the Supabase stack.",
      },
    },
    links: [{ label: "Source on GitHub", href: "https://github.com/morepriyam/periskope-app" }],
  },
];

export const alsoMerged: Rich = [
  "An iOS fix for portrait clips that trimmed sideways in ",
  {
    text: "react-native-video-trim",
    href: "https://github.com/maitrungduc1410/react-native-video-trim/pull/134",
  },
  ", D-pad support for the virtual gamepad in ",
  { text: "open-ds.ai", href: "https://github.com/horner/open-ds.ai/pull/2" },
  ", and a reusable iOS release workflow for ",
  { text: "MIE’s shared actions", href: "https://github.com/mieweb/actions/pull/1" },
  ".",
];

export const story: readonly StoryEntry[] = [
  {
    when: "2017–2022",
    title: "B.E. in electronics and telecommunication, Mumbai",
    summary: "University of Mumbai, at Pillai College of Engineering.",
    detailsLabel: "Outside class",
    details: ["Head of Creatives on the student council. I led a team of 45 for the college fest."],
  },
  {
    when: "2022–2023",
    title: "First two internships, both in Mumbai",
    summary: "Data analysis at upGrad, then full-stack web work at Sparecode Consulting.",
    detailsLabel: "What I did at upGrad and Sparecode",
    details: [
      "Data Analyst Intern, upGrad, Oct 2022 to Apr 2023. Combined about 23,000 retail transactions and 5,600 customer profiles into one pandas dataset, and ran statistical tests on 2,100 returns across four sales channels.",
      "Software Engineering Intern (Full-Stack), Sparecode Consulting, Jun to Dec 2023. Cut page load on high-traffic pages from 3.5 s to 1.9 s, and built a Next.js course platform for about 2,000 daily users.",
    ],
  },
  {
    when: "Aug 2024",
    datetime: "2024-08",
    title: "Moved to Fort Wayne for an M.S. in computer science",
    summary: "Purdue University Fort Wayne. I was also vice-president of the Indian Student Association.",
  },
  {
    when: "Mar 2025",
    datetime: "2025-03",
    title: "Rebuilt a chat product from one screenshot in 72 hours",
    summary: [
      "A hiring challenge. I shipped a real-time chat app with Next.js and Supabase, and it won the offer. ",
      { text: "Try the demo", href: "https://periskope.morepriyam.com" },
      ".",
    ],
  },
  {
    when: "May 2025",
    datetime: "2025-05",
    title: "Joined Medical Informatics Engineering",
    summary:
      "Software engineering intern. I led Pulse, an open-source video app, from concept to the App Store and Google Play.",
    detailsLabel: "What I built for Pulse",
    details: [
      "The segmented recorder, which recovers clips after a phone call or an app exit, and on-device Whisper captions with timing for each word.",
      "Resumable TUS uploads to self-hosted servers that survive signal drops and app restarts.",
      [
        "iOS signing, builds and TestFlight uploads in GitHub Actions, then a ",
        { text: "reusable workflow", href: "https://github.com/mieweb/actions/pull/1" },
        " in MIE’s shared actions repo.",
      ],
    ],
  },
  {
    when: "May 2026",
    datetime: "2026-05",
    title: "Graduated with a published thesis",
    summary: [
      "GPA 3.83. The thesis is the design of ",
      { text: "PulseVault", href: site.thesis },
      ", the self-hosted server Pulse uploads to.",
    ],
  },
  {
    when: "Oct 2026",
    datetime: "2026-10",
    title: "Replaced Pulse’s video editor with my own engine",
    summary: [
      "pulse-editor, in Swift and Kotlin, joins 20 clips in under 6 seconds on the phone. ",
      { text: "Read the case study", href: "/work/pulse-editor" },
      ".",
    ],
  },
  {
    when: "Now",
    datetime: "2026-12",
    title: "Looking for a full-time software engineering role",
    summary:
      "426 merged pull requests across MIE’s repositories so far. I mentor FRC robotics team 10411 and I’m studying for the AWS Solutions Architect certification. Open to relocating anywhere in the US.",
    now: true,
  },
];
