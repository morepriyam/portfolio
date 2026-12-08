import type { ReactNode } from "react";
import { ExtLink } from "@/components/chrome/ext-link";
import type { MiniBarsProps } from "@/components/figures/mini-bars";
import { site } from "@/lib/site";

export type WorkItem = {
  when: string;
  title: string;
  href: string;
  external: boolean;
  kind: "case study" | "write-up" | "repository";
  desc: string;
  chart?: MiniBarsProps;
};

export type HistoryRow = { when: string; what: string; desc?: ReactNode };

export const heroSentence =
  "I ship mobile apps. At Medical Informatics Engineering I led Pulse to the App Store and Google Play, wrote its video engine, and built the uploads, server and iOS releases behind it.";

const care = (
  <p>
    I care about how an app feels in the hand, but I spend just as much time on what’s behind it:
    backend services, CI pipelines and the servers they run on. Right now I’m studying for the AWS
    Solutions Architect certification.
  </p>
);

export const bioShort = care;

export const bioLong = (
  <>
    {care}
    <p>
      Pulse is an open-source app for recording short videos, used inside MIE for procedural
      documentation. Besides the engine, I built its recorder, on-device captions and resumable
      uploads, and I automated its iOS releases with GitHub Actions. When uploads crawled behind our
      proxy, I reproduced the cause in Docker, and the maintainers shipped the fix from that
      reproduction. The server Pulse uploads to became my M.S. thesis at Purdue Fort Wayne.
    </p>
    <p>
      Before MIE, I was a full-stack intern at Sparecode Consulting and a data analyst intern at
      upGrad, both in Mumbai. I’m also a computer science mentor for FRC robotics team 10411.
    </p>
  </>
);

export const workItems: readonly WorkItem[] = [
  {
    when: "Oct 2026",
    title: "pulse-editor",
    href: "/work/pulse-editor",
    external: false,
    kind: "case study",
    desc: "A video engine for React Native in Swift and Kotlin, with no FFmpeg. It replaced Pulse’s old editor and joins 20 clips in under 6 seconds on the phone.",
    chart: {
      title:
        "pulse-editor took 8.6 seconds and RNVT took 23.2 seconds to join 20 clips on a Galaxy S24 Ultra, debug build.",
      caption: "Join 20 clips on a Galaxy S24 Ultra, debug build.",
      max: 23.2,
      bars: [
        { label: "pulse-editor", value: 8.6, text: "8.6 s", tone: "strong" },
        { label: "RNVT (FFmpeg)", value: 23.2, text: "23.2 s", tone: "muted" },
      ],
    },
  },
  {
    when: "Jul 2026",
    title: "Why uploads crawled behind our proxy",
    href: "/writing/uploads",
    external: false,
    kind: "write-up",
    desc: "Two proxy bugs held uploads near 0.6 MB/s. I reproduced both in Docker; the fix brought them to 15–20 MB/s. Has an interactive figure.",
    chart: {
      title: "Uploads ran at about 0.6 MB/s before the fix and 15 to 20 MB/s after it.",
      caption: "Upload speed behind the proxy.",
      max: 20,
      bars: [
        { label: "Before the fix", value: 0.6, text: "0.6 MB/s", tone: "muted" },
        { label: "After the fix", value: 15, upTo: 20, text: "15 to 20 MB/s", tone: "strong" },
      ],
    },
  },
  {
    when: "2025–2026",
    title: "Pulse and PulseVault",
    href: "/work/pulse",
    external: false,
    kind: "case study",
    desc: "The app I led at MIE, and the self-hosted video server behind it that I designed for my M.S. thesis.",
  },
  {
    when: "Sep 2026",
    title: "EHR Readmissions Mart",
    href: "https://github.com/morepriyam/ehr-readmissions-mart",
    external: true,
    kind: "repository",
    desc: "Synthetic patient records loaded into SQL Server, modeled as a star schema, checked by a reconciliation script and reported as a 30-day readmission dashboard.",
  },
  {
    when: "Mar 2025",
    title: "Periskope Chat",
    href: "https://github.com/morepriyam/periskope-app",
    external: true,
    kind: "repository",
    desc: "A hiring challenge: rebuild a chat product from one screenshot. I shipped a real-time chat app with Next.js and Supabase in 72 hours and got the offer.",
  },
];

export const alsoMerged = (
  <>
    Also merged elsewhere: an iOS fix for portrait clips that trimmed sideways in{" "}
    <ExtLink href="https://github.com/maitrungduc1410/react-native-video-trim/pull/134">
      react-native-video-trim
    </ExtLink>
    , D-pad support for the virtual gamepad in{" "}
    <ExtLink href="https://github.com/horner/open-ds.ai/pull/2">open-ds.ai</ExtLink>, and a reusable
    iOS release workflow for{" "}
    <ExtLink href="https://github.com/mieweb/actions/pull/1">MIE’s shared actions</ExtLink>.
  </>
);

export const experience: readonly HistoryRow[] = [
  {
    when: "May 2025–now",
    what: "Software Engineering Intern, Medical Informatics Engineering",
    desc: "Fort Wayne, Indiana. Pulse: the app, its video engine, uploads and releases.",
  },
  {
    when: "Jun–Dec 2023",
    what: "Software Engineering Intern (Full-Stack), Sparecode Consulting",
    desc: "Mumbai. Cut page load on high-traffic pages from 3.5 s to 1.9 s; built a Next.js course platform for about 2,000 daily users.",
  },
  {
    when: "Oct 2022–Apr 2023",
    what: "Data Analyst Intern, upGrad",
    desc: "Mumbai. Cleaned and joined retail sales data in pandas and ran statistical tests on returns.",
  },
];

export const education: readonly HistoryRow[] = [
  {
    when: "2024–2026",
    what: "M.S. Computer Science, Purdue University Fort Wayne",
    desc: (
      <>
        GPA 3.83. Thesis:{" "}
        <ExtLink href={site.thesis}>
          PulseVault, a blueprint for secure capture and delivery of procedural knowledge
        </ExtLink>
        .
      </>
    ),
  },
  {
    when: "2017–2022",
    what: "B.E. Electronics and Telecommunication, University of Mumbai",
  },
];
