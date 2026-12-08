import type { Metadata } from "next";
import { Masthead, Colophon, Ext, Figure } from "@/components/chrome";
import { Bench } from "@/components/bench";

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

const s24 = [
  { draft: "Join 3 clips (18 s)", a: 1.8, b: 3.8 },
  { draft: "Join 20 clips (2 min)", a: 8.6, b: 23.2 },
  { draft: "Join 20 clips (8 min)", a: 41.0, b: 81.2 },
  { draft: "6 clips trimmed, rotated, cropped, sped up", a: 4.2, b: 8.2 },
  { draft: "20 clips, 6 in other formats", a: 18.7, b: 32.5 },
  { draft: "12 awkward imports (HDR, Opus, 120 fps)", a: 14.6, b: 25.6 },
];

const iphone = [
  { draft: "Join 3 clips (18 s)", a: 0.397, b: 0.205 },
  { draft: "Join 20 clips (2 min)", a: 1.6, b: 1.2 },
  { draft: "Join 20 clips (8 min)", a: 7.5, b: 4.8 },
  { draft: "6 clips trimmed, rotated, cropped, sped up", a: 3.2, b: 2.9 },
  { draft: "20 clips, 6 in other formats", a: 18.6, b: 12.2 },
  { draft: "12 awkward imports (HDR, Opus, 120 fps)", a: 15.8, b: 17.5 },
];

export default function PulseEditor() {
  return (
    <div className="page">
      <Masthead />
      <main id="main" className="prose">
        <header className="article-head">
          <h1>pulse-editor</h1>
          <p className="meta">2026. Swift, Kotlin and TypeScript. MIT license.</p>
        </header>

        <p className="lede">
          A video engine for React Native and Expo, written in Swift on iOS and Kotlin on Android,
          with no FFmpeg. It trims, joins, crops, rotates and changes speed, and previews a draft as
          it will export. In October 2026 it replaced the FFmpeg-based editor in Pulse (
          <Ext href={PR240}>pulse #240</Ext>).
        </p>

        <dl className="facts">
          <dt>Code</dt>
          <dd>
            <Ext href={REPO}>morepriyam/pulse-editor</Ext>
          </dd>
          <dt>iOS</dt>
          <dd>AVFoundation</dd>
          <dt>Android</dt>
          <dd>Media3 Transformer</dd>
          <dt>Bridge</dt>
          <dd>Nitro Modules, typed from TypeScript</dd>
          <dt>Measurements</dt>
          <dd>
            <Ext href={BENCH}>docs/benchmarks.md</Ext>, on an iPhone 17 Pro Max and a Galaxy S24
            Ultra
          </dd>
        </dl>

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
              scaled to its slower engine. pulse-editor took 0.37 to 0.71 of RNVT&rsquo;s time on
              every draft. A release build joins the 2-minute draft in 5.8 s.
            </>
          }
        >
          <Bench rows={s24} a="pulse-editor" b="RNVT (FFmpeg)" device="Galaxy S24 Ultra" />
        </Figure>

        <p>
          On Android the gap is large. On the iPhone it goes the other way for joins, and that was a
          choice.
        </p>

        <Figure
          n={2}
          wide
          caption={
            <>
              The same drafts on an iPhone 17 Pro Max, the same day. pulse-editor joins are 1.3 to 1.9
              times slower, because it re-encodes the audio of multi-clip joins to keep them in sync.
            </>
          }
        >
          <Bench rows={iphone} a="pulse-editor" b="RNVT (FFmpeg)" device="iPhone 17 Pro Max" />
        </Figure>

        <h2>Sync over speed</h2>
        <p>
          Copying the audio of each clip is fast, but each copy carries a little encoder padding. In
          browsers, which decode with FFmpeg, that drifted about 10 ms per clip. On iOS pulse-editor
          now re-encodes the audio of joined clips, so joins play in sync in browsers and on Apple
          devices alike. On the 4-clip sync test, <mark>RNVT&rsquo;s join was 32 ms off in browsers and
          pulse-editor&rsquo;s was 0.0 ms</mark>.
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
              <tr>
                <th scope="row">Join of 4 clips</th>
                <td className="r">0.0 ms</td>
                <td className="r">32.0 ms</td>
              </tr>
              <tr>
                <th scope="row">Mixed 48 and 44.1 kHz audio</th>
                <td className="r">0.1 ms</td>
                <td className="r">32.0 ms</td>
              </tr>
              <tr>
                <th scope="row">Rotated, cropped and trimmed</th>
                <td className="r">0.0 ms</td>
                <td className="r">26.7 ms</td>
              </tr>
              <tr>
                <th scope="row">Trimmed starts</th>
                <td className="r">0.0 ms</td>
                <td className="r">27.4 ms</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="muted" style={{ fontSize: "1rem", marginTop: "0.6rem" }}>
          Worst audio offset over every flash and click. Under 33 ms, one frame, counts as in sync.
        </p>

        <h2>Bugs the phones found</h2>
        <ul>
          <li>
            Android exports played 44 ms early on Apple players. Media3&rsquo;s muxer leaves out an
            AAC sample group, so Apple players trimmed the encoder&rsquo;s start-up samples twice. Now
            0.0 ms in both.
          </li>
          <li>
            Some iOS exports lost frames when read by FFmpeg, which a server re-encode would then
            keep. After <Ext href={PR14}>pulse-editor #14</Ext>, a 20-clip export went from 53 decode
            errors to 0.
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
          <Ext href={BENCH}>The full tables</Ext> list every draft, both phones, debug and release
          builds, and where pulse-editor is still slower.
        </p>
      </main>
      <Colophon />
    </div>
  );
}
