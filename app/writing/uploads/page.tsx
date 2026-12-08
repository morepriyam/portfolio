import type { Metadata } from "next";
import { ExtLink } from "@/components/chrome/ext-link";
import { Footer } from "@/components/chrome/footer";
import { Masthead } from "@/components/chrome/masthead";
import { Figure } from "@/components/figures/figure";
import { Flow } from "@/components/figures/flow";
import { FlowWindow } from "@/components/figures/flow-window";
import { uploadsFlow } from "@/lib/flow";

export const metadata: Metadata = {
  title: "Why uploads crawled behind our proxy",
  description:
    "Two proxy bugs held video uploads near 0.6 MB/s and made dropped uploads restart from zero. How I found both, and the fix that brought uploads to 15–20 MB/s.",
  alternates: { canonical: "/writing/uploads" },
};

const ISSUE = "https://github.com/mieweb/opensource-server/issues/395";
const FIX = "https://github.com/mieweb/opensource-server/pull/423";
const RFC = "https://datatracker.ietf.org/doc/html/rfc9113#section-6.9.2";
const CF = "https://blog.cloudflare.com/delivering-http-2-upload-speed-improvements/";

export default function Uploads() {
  return (
    <>
      <Masthead />
      <main id="main" className="container article">
        <header className="article-head">
          <h1>Why uploads crawled behind our proxy</h1>
          <p className="meta">
            July 2026. Filed as <ExtLink href={ISSUE}>opensource-server #395</ExtLink>.
          </p>
          <p className="lede">
            Pulse uploads its videos with TUS, a protocol for uploads that can resume. Behind our edge
            proxy they ran at about 0.6 MB/s, and an upload that dropped halfway started over from zero.
            There were two separate causes. I reproduced both in Docker, and the maintainers shipped a
            fix that brought uploads to <strong>15–20 MB/s, resuming where they stopped</strong>.
          </p>
        </header>

        <h2>What we saw</h2>
        <p>
          The same Fastify upload server was fast with nothing in front of it. Behind the nginx proxy
          of our self-hosted container platform, uploads didn’t fail; they crawled. On a phone
          that loses signal, a crawl turns into a failure. When an upload drops, the TUS client asks
          the server how many bytes arrived and continues from there. Ours kept answering zero.
        </p>

        <Flow {...uploadsFlow} />

        <h2>A probe that answers one question</h2>
        <p>
          Before changing anything, I wanted one number that said whether the proxy streamed a
          request body or held it back. The probe:
        </p>
        <ol>
          <li>Create a TUS upload.</li>
          <li>
            Send a 100 MB <code>PATCH</code> with curl, capped at a fixed rate.
          </li>
          <li>Kill curl partway through.</li>
          <li>
            Ask the server how much it has, with a <code>HEAD</code> request that returns{" "}
            <code>Upload-Offset</code>.
          </li>
        </ol>
        <p>
          If the proxy streams, the offset is close to the bytes sent. If it buffers, the offset is 0.
          I ran the proxy, its control plane and the app in Docker, so each change took a minute to
          test.
        </p>

        <h2>Cause one: a firewall that read every body</h2>
        <p>
          The proxy ran the ModSecurity firewall in <code>DetectionOnly</code> mode, where it logs and
          blocks nothing. Even so, its nginx connector reads the whole request body before nginx
          passes the request on. That quietly cancelled the <code>proxy_request_buffering off</code>{" "}
          already in the config. Every <code>PATCH</code> waited in the proxy until it finished, so a
          dropped upload left the server with nothing.
        </p>
        <p>
          To rule out the app, I put the same proxy block in front of the same app and changed one
          line. Without <code>modsecurity on</code>, about 42 MB had arrived when I killed the upload.
          With it, 0. Turning off ModSecurity’s rule engine or its body access didn’t help;
          only <code>modsecurity off;</code> skips the read. Even a 1 MB body was held, so the problem
          only looked like a large-file problem.
        </p>

        <h2>Cause two: a 64 KB window</h2>
        <p>
          With ModSecurity out of the way, the same upload over HTTP/1.1 ran at 6–17 MB/s, but
          over HTTP/2 it stayed near 1 MB/s. HTTP/2 has flow control of its own. Each stream starts
          with a 64 KB window (<ExtLink href={RFC}>RFC 9113, section 6.9.2</ExtLink>): after sending that much,
          the sender has to wait for the receiver to grant more. Open-source nginx doesn’t grow
          that window when request buffering is off. So every round trip carries at most 64 KB, and
          the speed is 64 KB divided by the round-trip time.
        </p>
        <p>
          With latency added on purpose, I measured 1.2 MB/s at 50 ms and 0.6 MB/s at 100 ms, which is
          what that division predicts. Try it below: pick a protocol and move the round-trip time.
        </p>

        <Figure
          n={1}
          wide
          caption={
            <>
              A model of one upload, slowed down ten times. With a 64 KB window, the phone sends one
              block and then waits a full round trip for permission to send the next. It assumes a
              20 MB/s link and ignores packet loss and TCP slow start, so real numbers come out a
              little lower.
            </>
          }
          note="It plays only while it is on screen, and it starts paused when reduced motion is on. Pause stops it at any time."
        >
          <FlowWindow />
        </Figure>

        <p>
          HTTP/1.1 escaped because it has no flow control of its own, and TCP grows its window as the
          connection warms up. Cloudflare hit the same limit and{" "}
          <ExtLink href={CF}>wrote an autotuner for it</ExtLink>.
        </p>

        <h2>The fix</h2>
        <p>
          The maintainers removed ModSecurity from the proxy in <ExtLink href={FIX}>#423</ExtLink>. In
          detection-only mode it had been reading and scanning every request body while blocking
          nothing. They also raised the HTTP/2 and HTTP/3 request-body buffers:
        </p>
        <pre>
          <code>{`http2_body_preread_size 4m;
http2_recv_buffer_size 16m;
http3_stream_buffer_size 4m;`}</code>
        </pre>
        <p>Then the same probe ran against the live host.</p>

        <Figure
          n={2}
          caption={
            <>
              Bytes the server kept after a 100 MB <code>PATCH</code> was killed 5 seconds in, at a
              5 MB/s cap. About 26.2 MB is what 5 seconds at the cap allows. From{" "}
              <ExtLink href={ISSUE}>#395</ExtLink>.
            </>
          }
        >
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Protocol</th>
                  <th scope="col" className="r">
                    Before the fix
                  </th>
                  <th scope="col" className="r">
                    After
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">HTTP/2</th>
                  <td className="r">3,145,447</td>
                  <td className="r">26,214,119</td>
                </tr>
                <tr>
                  <th scope="row">HTTP/3</th>
                  <td className="r">3,719,141</td>
                  <td className="r">24,772,326</td>
                </tr>
                <tr>
                  <th scope="row">HTTP/1.1</th>
                  <td className="r">26,279,936</td>
                  <td className="r">26,214,400</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Figure>

        <p>
          Interrupted uploads now keep their bytes and resume from the right offset, and HTTP/2 and
          HTTP/3 match HTTP/1.1. In real use, uploads went from about 0.6 MB/s to 15–20 MB/s.
        </p>

        <h2>What I took from it</h2>
        <ul>
          <li>
            Write the probe first. A test with a yes-or-no answer made every change quick to check,
            and the same test later confirmed the fix on the live host.
          </li>
          <li>
            A setting in the config isn’t the behavior. <code>proxy_request_buffering off</code>{" "}
            was there the whole time.
          </li>
          <li>
            Test each protocol on its own. HTTP/1.1 looked healthy, which hid the HTTP/2 limit.
          </li>
        </ul>

        <h2>Sources</h2>
        <ol className="sources">
          <li>
            <ExtLink href={ISSUE}>mieweb/opensource-server #395</ExtLink>: my report, the probe and the
            measurements.
          </li>
          <li>
            <ExtLink href={FIX}>mieweb/opensource-server #423</ExtLink>: the fix, merged 24 July 2026.
          </li>
          <li>
            <ExtLink href={RFC}>RFC 9113, section 6.9.2</ExtLink>: the HTTP/2 initial window size.
          </li>
          <li>
            <ExtLink href={CF}>Cloudflare, “Delivering HTTP/2 upload speed improvements”</ExtLink>.
          </li>
        </ol>
      </main>
      <Footer />
    </>
  );
}
