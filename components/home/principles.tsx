import Link from "next/link";
import { ExtLink } from "@/components/chrome/ext-link";
import { SectionHead } from "@/components/home/section-head";

export function Principles() {
  return (
    <section className="section split" aria-labelledby="how-h">
      <SectionHead
        id="how-h"
        title="How I work"
        intro="Six principles I work by, and the work each one came from."
      />
      <ol className="principles">
        <li>
          <p className="principle">Reproduce it before fixing it.</p>
          <p className="principle-text">
            Uploads to our self-hosted video server kept restarting from zero, so I{" "}
            <Link href="/writing/uploads">rebuilt the edge stack in Docker</Link> until the bug showed
            up on my machine. It had two causes: nginx/ModSecurity buffering, and HTTP/2’s
            flow-control window holding uploads near 1 MB/s. The maintainers shipped the fix from my
            reproduction.
          </p>
        </li>
        <li>
          <p className="principle">Build for the bad day.</p>
          <p className="principle-text">
            People record on phones with weak signal and get interrupted by calls. Pulse uploads over
            TUS and resume after signal drops and app restarts, and the recorder recovers from calls
            and app exits.
          </p>
        </li>
        <li>
          <p className="principle">Measure, then put the work in the right layer.</p>
          <p className="principle-text">
            Joining clips on the phone was slow, so I moved the work into native code:{" "}
            <Link href="/work/pulse-editor" translate="no">
              pulse-editor
            </Link>
            , a video engine in Swift and Kotlin that replaced the app’s FFmpeg editor. Its
            benchmarks on two phones are on its page.
          </p>
        </li>
        <li>
          <p className="principle">Automate anything I do twice.</p>
          <p className="principle-text">
            I moved iOS signing, builds and TestFlight uploads out of a manual checklist and into
            GitHub Actions, then made it a{" "}
            <ExtLink href="https://github.com/mieweb/actions/pull/1">
              reusable workflow in MIE’s shared actions repo
            </ExtLink>
            .
          </p>
        </li>
        <li>
          <p className="principle">Treat health data as a liability.</p>
          <p className="principle-text">
            PulseVault keeps video on servers the organization controls, gives each device a scoped
            token stored in the keychain, and puts a zero-trust gateway in front of the database.
          </p>
        </li>
        <li>
          <p className="principle">Fix it upstream.</p>
          <p className="principle-text">
            When a video-trim library rotated portrait clips sideways on iOS, I found the cause and{" "}
            <ExtLink href="https://github.com/maitrungduc1410/react-native-video-trim/pull/134">
              got the fix merged into the library
            </ExtLink>{" "}
            instead of patching around it in our app.
          </p>
        </li>
      </ol>
    </section>
  );
}
