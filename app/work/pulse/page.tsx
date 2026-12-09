import type { Metadata } from "next";
import Link from "next/link";
import { ExtLink } from "@/components/chrome/ext-link";
import { Footer } from "@/components/chrome/footer";
import { Masthead } from "@/components/chrome/masthead";
import { Flow } from "@/components/figures/flow";
import { InfoList } from "@/components/figures/info-list";
import { Stage } from "@/components/stage/stage";
import { pulseFlow, pulseVaultFlow } from "@/lib/flow";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pulse and PulseVault",
  description:
    "Pulse is an open-source video app at Medical Informatics Engineering, on the App Store and Google Play. PulseVault, the self-hosted server behind it, was my M.S. thesis.",
  alternates: { canonical: "/work/pulse" },
};

const PULSE = "https://github.com/mieweb/pulse";
const MY_PRS = "https://github.com/mieweb/pulse/pulls?q=is%3Apr+author%3Amorepriyam+is%3Amerged";
const NPM = "https://www.npmjs.com/package/@mieweb/pulsevault";
const ACTIONS = "https://github.com/mieweb/actions/pull/1";

export default function Pulse() {
  return (
    <>
      <Masthead />
      <main id="main" className="container article">
        <header className="article-head">
          <h1>
            <span translate="no">Pulse</span> and <span translate="no">PulseVault</span>
          </h1>
          <p className="meta">
            Medical Informatics Engineering, May 2025 to December 2026. React Native, Expo, Swift, Kotlin,
            Node.js, PostgreSQL.
          </p>
          <p className="lede">
            Pulse is an open-source app for recording short videos, used inside MIE for procedural
            documentation. I led it from concept to the App Store and Google Play. PulseVault, the
            self-hosted server it uploads to, became my M.S. thesis.
          </p>
        </header>

        <Stage
          screens={["captions", "recorder", "drafts"]}
          label="Figure 1."
          caption={
            <>
              The captions editor, the recorder and the drafts list, in my own screenshots. The
              demo footage is <cite>Big Buck Bunny</cite> (Blender Foundation, CC
              BY 3.0).
            </>
          }
        />

        <h2>The app</h2>
        <p>
          The first version ran on Meteor and Cordova. I moved it to React Native and Expo, and then
          built these parts of it:
        </p>
        <Flow {...pulseFlow} />
        <ul className="grouped" role="list">
          <li className="row">
            <strong className="row-title">The recorder.</strong> A gesture-driven recorder that
            builds one video from many short clips, using VisionCamera and Reanimated. It recovers
            the clips when a phone call or an app exit interrupts it.
          </li>
          <li className="row">
            <strong className="row-title">Captions on the phone.</strong> Whisper models run on the
            device’s GPU through whisper.rn, with timing for each word, so captions need no cloud
            service.
          </li>
          <li className="row">
            <strong className="row-title">The video engine.</strong>{" "}
            <Link href="/work/pulse-editor">pulse-editor</Link> replaced the FFmpeg-based editor in
            October 2026.
          </li>
          <li className="row">
            <strong className="row-title">Uploads that resume.</strong> TUS uploads to self-hosted
            servers survive signal drops and app restarts. A phone pairs with a server by scanning a
            QR code, and its access token is kept in the keychain. When uploads crawled behind our
            proxy, <Link href="/writing/uploads">I found out why</Link>.
          </li>
          <li className="row">
            <strong className="row-title">Drafts offline.</strong> Drafts live in an offline-first
            SQLite library with Drizzle, so nothing is lost without signal.
          </li>
          <li className="row">
            <strong className="row-title">Releases.</strong> I set up GitHub Actions to sign the iOS
            build, run EAS and ship to TestFlight. I turned that into a{" "}
            <ExtLink href={ACTIONS}>reusable workflow for MIE’s shared actions</ExtLink>.
          </li>
        </ul>
        <p>
          <ExtLink href={MY_PRS}>My merged pull requests in mieweb/pulse</ExtLink> show the work in
          order.
        </p>

        <h2>
          The server: <span translate="no">PulseVault</span>
        </h2>
        <p>
          PulseVault keeps an organization’s procedure videos on servers it runs itself. I was its
          sole architect, and it is the subject of my thesis, a design-science study.
        </p>
        <Flow {...pulseVaultFlow} />
        <ul className="grouped" role="list">
          <li className="row">
            Resumable ingest over tus.io, HLS streaming, and access through OAuth tokens.
          </li>
          <li className="row">
            In the thesis design, a zero-trust gateway over PostgreSQL, aligned with HIPAA.
          </li>
          <li className="row">
            A Next.js console with Better Auth, API keys and rate limiting.
          </li>
          <li className="row">Deployed with Docker on Proxmox, behind NGINX.</li>
        </ul>
        <p>
          I’m the main contributor to <ExtLink href={NPM}>@mieweb/pulsevault</ExtLink>, its Fastify
          plugin on npm.
        </p>

        <InfoList
          rows={[
            {
              term: "Thesis",
              detail: (
                <>
                  <ExtLink href={site.thesis}>
                    <cite>
                      PulseVault: A System-Design and Implementation Blueprint for Secure
                      Institutional Procedural Knowledge Capture and Delivery
                    </cite>
                  </ExtLink>
                  , Purdue University Fort Wayne, 2026. CC BY 4.0.
                </>
              ),
            },
            {
              term: "App code",
              detail: (
                <ExtLink href={PULSE} className="info-link">
                  mieweb/pulse
                </ExtLink>
              ),
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
