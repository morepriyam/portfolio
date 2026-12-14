import type { StaticImageData } from "next/image";
import ehrDashboard from "@/media/ehr-dashboard.jpg";
import periskopeChat from "@/media/periskope-chat.jpg";
import pulseDrafts from "@/media/pulse-drafts.png";
import storyCampus from "@/media/story-campus.jpg";
import storyLab from "@/media/story-lab.jpg";
import type { BarChart } from "@/lib/charts";
import { pulseRowFlow, type FlowDiagram } from "@/lib/flow";
import type { Rich } from "@/lib/rich";
import { site } from "@/lib/site";

export type WorkShot = { image: StaticImageData; alt: string };

export type WorkVisual =
  | { kind: "window"; shot: WorkShot; url?: string }
  | { kind: "flow"; flow: FlowDiagram };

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

export type StoryArtifact =
  | { kind: "photo"; shot: WorkShot }
  | { kind: "window"; shot: WorkShot; url: string }
  | { kind: "phone"; shot: WorkShot }
  | { kind: "bars"; chart: BarChart }
  | { kind: "paper"; label: string; title: string; meta: string };

export type StoryEntry = {
  when: string;
  datetime?: string;
  title: string;
  summary: Rich;
  detailsLabel?: string;
  details?: readonly Rich[];
  artifact?: StoryArtifact;
  links?: readonly WorkLink[];
  now?: boolean;
};

export const heroSentence =
  "I build mobile apps and the servers behind them. At Medical Informatics Engineering I led Pulse, a video app used inside MIE for procedural documentation, to the App Store and Google Play. I wrote its video engine and built its uploads, server and iOS releases.";

export const workItems: readonly WorkItem[] = [
  {
    when: "2025–2026",
    title: "Pulse and PulseVault",
    href: "/work/pulse",
    external: false,
    kind: "case study",
    desc: "The app I led at MIE, and PulseVault, the self-hosted server behind it.",
    visual: { kind: "flow", flow: pulseRowFlow },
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
    desc: "A video engine for React Native in Swift and Kotlin that replaced Pulse’s FFmpeg editor (RNVT). The chart compares the two in debug builds on both phones.",
    chart: {
      title:
        "Joining 20 clips, debug builds. On a Galaxy S24 Ultra pulse-editor took 8.6 seconds and RNVT took 23.2. On an iPhone 17 Pro Max pulse-editor took 1.6 seconds and RNVT took 1.2. It is slower there because it re-encodes the audio to keep joins in sync.",
      caption:
        "Join 20 clips, debug builds, slower of two runs, 13 Oct 2026. On the iPhone it is slower, because it re-encodes audio to keep joins in sync. A release build joins the same clips in 5.8 s on the S24.",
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
    desc: "Two upload bugs behind our proxy: an interrupted upload restarted from zero, and HTTP/2 uploads crawled near 0.6 MB/s. I reproduced both in Docker, and the maintainers’ fix took uploads to 15 to 20 MB/s.",
    chart: {
      title: "Uploads ran at about 0.6 MB/s before the fix and 15 to 20 MB/s after it.",
      caption: "Upload speed behind the proxy, before and after the maintainers’ fix.",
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
      url: "periskope.morepriyam.com",
    },
    links: [{ label: "Source on GitHub", href: "https://github.com/morepriyam/periskope-app" }],
  },
];

export const alsoMerged: Rich = [
  "D-pad support for the virtual gamepad in ",
  { text: "open-ds.ai", href: "https://github.com/horner/open-ds.ai/pull/2" },
  ", and robot code for ",
  { text: "FRC team 10411", href: "https://github.com/BioNanomics/wayne-rufus-10411/pull/2" },
  ", the team I mentor.",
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
    title: "First two jobs, both in Mumbai",
    summary: "Data analysis at upGrad, then full-stack web work at Sparecode Consulting.",
    detailsLabel: "What I did at upGrad and Sparecode",
    artifact: {
      kind: "bars",
      chart: {
        title: "Page load on high-traffic pages at Sparecode: 3.5 seconds before, 1.9 seconds after.",
        caption: "Page load on high-traffic pages at Sparecode.",
        max: 3.5,
        bars: [
          { label: "Before", value: 3.5, text: "3.5 s", tone: "muted" },
          { label: "After", value: 1.9, text: "1.9 s", tone: "strong" },
        ],
      },
    },
    details: [
      "Data Analyst Intern, upGrad, Oct 2022 to Apr 2023. Combined more than 23,000 retail transactions and about 5,600 customer profiles into one pandas dataset, and ran statistical tests on more than 2,100 returns across four sales channels.",
      "Full Stack Developer, Sparecode Consulting, Jun to Dec 2023. Cut page load on high-traffic pages from 3.5 s to 1.9 s, and built a Next.js course platform for about 2,000 daily users.",
    ],
  },
  {
    when: "Aug 2024",
    datetime: "2024-08",
    title: "Moved to the US for an M.S. in computer science",
    summary: "Purdue University. I was also vice-president of the Indian Student Association.",
    artifact: {
      kind: "photo",
      shot: { image: storyCampus, alt: "A brick and concrete campus building at Purdue under a blue sky, with trees in front." },
    },
  },
  {
    when: "Oct 2024",
    datetime: "2024-10",
    title: "Built a research lab's website in a campus programming job",
    summary:
      "A part-time job as a computer programming consultant in Helmke Library: faculty and departments send requests, and CS graduate students build what they need. I worked with Dr. Arjun Sharma and built his computational chemistry and biochemistry research group's website: research, publications, people and teaching pages, and a contact form.",
    artifact: {
      kind: "window",
      url: "The Sharma Lab",
      shot: {
        image: storyLab,
        alt: "The lab website's Research page: a heading, an intro paragraph and a card on protein-protein interactions with a molecular simulation image.",
      },
    },
    links: [{ label: "Source", href: "https://github.com/morepriyam/thesharmalab" }],
  },
  {
    when: "Mar 2025",
    datetime: "2025-03",
    title: "Rebuilt a chat product from one screenshot in 72 hours",
    summary:
      "A hiring challenge, and the real-time chat app won the offer.",
    artifact: {
      kind: "window",
      url: "periskope.morepriyam.com",
      shot: {
        image: periskopeChat,
        alt: "Periskope Chat: a chat list on the left and an open conversation with green and white message bubbles.",
      },
    },
    links: [{ label: "Live demo", href: "https://periskope.morepriyam.com" }],
  },
  {
    when: "May 2025",
    datetime: "2025-05",
    title: "Joined Medical Informatics Engineering",
    summary:
      "Software engineer on Pulse, an open-source video app.",
    artifact: {
      kind: "phone",
      shot: { image: pulseDrafts, alt: "Pulse on iPhone: the drafts screen with saved video drafts." },
    },
    links: [
      { label: "App Store", href: site.appStore },
      { label: "Google Play", href: site.googlePlay },
      { label: "Case study", href: "/work/pulse" },
    ],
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
    summary:
      "GPA 3.75. The thesis is the design of PulseVault, the self-hosted server Pulse uploads to.",
    artifact: {
      kind: "paper",
      label: "M.S. thesis, 2026",
      title: "PulseVault: A System-Design and Implementation Blueprint for Secure Institutional Procedural Knowledge Capture and Delivery",
      meta: "Purdue University · DOI 10.25394/PGS.32129356",
    },
    links: [{ label: "Read the thesis", href: site.thesis }],
  },
  {
    when: "Oct 2026",
    datetime: "2026-10",
    title: "Replaced Pulse’s video editor with my own engine",
    summary:
      "pulse-editor, my video engine in Swift and Kotlin, took the place of the FFmpeg editor.",
    artifact: {
      kind: "bars",
      chart: {
        title: "Joining 20 clips on a Galaxy S24 Ultra, debug builds: the FFmpeg editor took 23.2 seconds and pulse-editor took 8.6.",
        caption: "Joining 20 clips on a Galaxy S24 Ultra, debug builds.",
        max: 23.2,
        bars: [
          { label: "FFmpeg editor", value: 23.2, text: "23.2 s", tone: "muted" },
          { label: "pulse-editor", value: 8.6, text: "8.6 s", tone: "strong" },
        ],
      },
    },
    links: [{ label: "Case study", href: "/work/pulse-editor" }],
  },
  {
    when: "Now",
    datetime: "2026-12",
    title: "Looking for a full-time software engineering role",
    summary:
      "I left MIE in December 2026, with 426 pull requests merged across its repositories. I’m studying for the AWS Solutions Architect certification.",
    links: [
      { label: "Email me", href: `mailto:${site.email}` },
      { label: "Resume (PDF)", href: "/resume.pdf" },
    ],
    now: true,
  },
];
