import type { Metadata } from "next";
import { ExtLink } from "@/components/chrome/ext-link";
import { Footer } from "@/components/chrome/footer";
import { Masthead } from "@/components/chrome/masthead";
import { Bench } from "@/components/figures/bench";
import { Figure } from "@/components/figures/figure";
import { InfoList } from "@/components/figures/info-list";
import { iphone, s24, sync } from "@/lib/bench";

export const metadata: Metadata = {
  title: "pulse-editor",
  description:
    "A video engine for React Native in Swift and Kotlin, with no FFmpeg. It replaced the FFmpeg-based editor in Pulse in October 2026.",
  alternates: { canonical: "/work/pulse-editor" },
};

const REPO = "https://github.com/morepriyam/pulse-editor";
const BENCH = `${REPO}/blob/main/docs/benchmarks.md`;
const PR240 = "https://github.com/mieweb/pulse/pull/240";
const PR14 = `${REPO}/pull/14`;

export default function PulseEditor() {
  return (
    <>
      <Masthead />
      <main id="main" className="container article">
        <header className="article-head">
          <h1 translate="no">pulse-editor</h1>
          <p className="meta">2026. Swift, Kotlin and TypeScript. MIT license.</p>
          <p className="lede">
            I built pulse-editor, a video engine for React Native and Expo, written in Swift on iOS
            and Kotlin on Android, with no FFmpeg. It trims, joins, crops, rotates and changes speed, and previews a draft
            as it will export. In October 2026 it replaced the FFmpeg-based editor in Pulse (
            <ExtLink href={PR240}>pulse #240</ExtLink>).
          </p>
        </header>

        <InfoList
          rows={[
            {
              term: "Code",
              detail: (
                <ExtLink href={REPO} className="info-link">
                  morepriyam/pulse-editor
                </ExtLink>
              ),
            },
            { term: "iOS", detail: "AVFoundation" },
            { term: "Android", detail: "Media3 Transformer" },
            { term: "Bridge", detail: "Nitro Modules, typed from TypeScript" },
            {
              term: "Measurements",
              detail: (
                <>
                  <ExtLink href={BENCH}>docs/benchmarks.md</ExtLink>, on an iPhone 17 Pro Max and a
                  Galaxy S24 Ultra
                </>
              ),
            },
          ]}
        />

        <h2>Why build it</h2>
        <p>
          Pulse records a video as many short clips and joins them before upload. It used
          react-native-video-trim (RNVT), which runs FFmpeg inside the app. Phones already ship media
          frameworks that use their hardware encoders, so pulse-editor calls those instead:
          AVFoundation on iOS and Media3 Transformer on Android. Where a clip needs no change, it is
          copied rather than re-encoded.
        </p>

        <h2>How it was measured</h2>
        <p>
          A test screen in a debug build of Pulse ran the same drafts through both engines on each
          phone, alternating which went first, two runs each. I pulled every output to a Mac and
          checked it: lip sync against test clips that flash and click once a second, output length
          against the clips, and decode errors in FFmpeg.
        </p>

        <Figure
          n={1}
          wide
          caption={
            <>
              Time to export a draft on a Galaxy S24 Ultra, debug build, 13 October 2026. Each row is
              scaled to its slower engine. pulse-editor took 0.37 to 0.71 of RNVT’s time on every
              draft. A release build joins the 2-minute draft in 5.8 s.
            </>
          }
        >
          <Bench rows={s24} a="pulse-editor" b="RNVT (FFmpeg)" device="Galaxy S24 Ultra" />
        </Figure>

        <p>
          On Android the gap is large. On the iPhone pulse-editor is mostly slower, and for joins that
          was a choice.
        </p>

        <Figure
          n={2}
          wide
          caption={
            <>
              The same drafts on an iPhone 17 Pro Max, debug build, 13 October 2026. pulse-editor was
              slower on 5 of 6 drafts. Its joins took 1.3 to 1.9 times as long as RNVT’s, because it
              re-encodes the audio of multi-clip joins to keep them in sync. It was faster only on the
              12 awkward imports.
            </>
          }
        >
          <Bench rows={iphone} a="pulse-editor" b="RNVT (FFmpeg)" device="iPhone 17 Pro Max" />
        </Figure>

        <h2>Sync over speed</h2>
        <p>
          Copying the audio of each clip is fast, but each copy carries a little encoder padding. In
          Chrome and Firefox, which decode with FFmpeg, that drifted about 10 ms per clip. On iOS pulse-editor
          now re-encodes the audio of joined clips, so joins play in sync in browsers and on Apple
          devices alike. On the 4-clip sync test,{" "}
          <strong>
            RNVT’s join was 32 ms off in browsers and pulse-editor’s was 0.0 ms
          </strong>
          .
        </p>

        <div className="table-wrap">
          <table>
            <caption className="sr-only">Worst audio offset in browsers, iPhone, in milliseconds</caption>
            <thead>
              <tr>
                <th scope="col">Sync test draft, iPhone, played in a browser</th>
                <th scope="col" className="r">
                  pulse-editor
                </th>
                <th scope="col" className="r">
                  RNVT
                </th>
              </tr>
            </thead>
            <tbody>
              {sync.map((row) => (
                <tr key={row.draft}>
                  <th scope="row">{row.draft}</th>
                  <td className="r">{row.editor}</td>
                  <td className="r">{row.rnvt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Worst audio offset over every flash and click, iPhone debug build, 13 October 2026. One frame
          is 33 ms. RNVT’s offset grows about 10 ms with each clip joined, so a 4-clip join is already
          near a full frame.
        </p>

        <h2>Bugs the phones found</h2>
        <ul>
          <li>
            Android exports played 44 ms early on Apple players. Media3’s muxer leaves out an AAC
            sample group, so Apple players trimmed the encoder’s start-up samples twice. Now 0.0 ms in
            both.
          </li>
          <li>
            Some iOS exports lost frames when read by FFmpeg, which a server re-encode would then
            keep. After <ExtLink href={PR14}>pulse-editor #14</ExtLink>, a 20-clip export went from
            53 decode errors to 0.
          </li>
          <li>
            Extracting audio on Android went one frame per codec round trip. Batching frames on
            Android 15 and later made it 5 to 9 times faster on the S24.
          </li>
          <li>
            The preview landed on the same frame as the export in 80 of 80 seeks on the S24 and 77 of
            80 on the iPhone.
          </li>
        </ul>

        <p>
          <ExtLink href={BENCH}>The full tables</ExtLink> list every draft, both phones, debug and
          release builds, and where pulse-editor is still slower.
        </p>
      </main>
      <Footer />
    </>
  );
}
