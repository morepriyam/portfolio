import Link from "next/link";
import { ExtLink } from "@/components/chrome/ext-link";
import { SectionHead } from "@/components/home/section-head";

export function Principles() {
  return (
    <section className="section" aria-labelledby="how-h">
      <SectionHead
        id="how-h"
        title="How I work"
        intro="Six habits, and the work each one came from."
      />
      <ul className="principles">
        <li className="principle-card glass">
          <h3 className="principle">Reproduce it before fixing it.</h3>
          <p className="principle-text">
            Uploads to our self-hosted video server kept restarting from zero, so I{" "}
            <Link href="/writing/uploads">rebuilt the edge stack in Docker</Link> until the bug showed
            up on my machine. It had two causes: nginx/ModSecurity buffering, and HTTP/2’s
            flow-control window holding uploads near 1 MB/s. The maintainers shipped the fix from my
            reproduction.
          </p>
        </li>
        <li className="principle-card glass">
          <h3 className="principle">Build for the bad day.</h3>
          <p className="principle-text">
            People record on phones with weak signal and get interrupted by calls. Pulse uploads over
            TUS and resume after signal drops and app restarts, and the recorder recovers from calls
            and app exits.
          </p>
        </li>
        <li className="principle-card glass">
          <h3 className="principle">Measure, then put the work in the right layer.</h3>
          <p className="principle-text">
            Joining clips on the phone was slow, so I moved the work into native code:{" "}
            <Link href="/work/pulse-editor" translate="no">
              pulse-editor
            </Link>
            , a video engine in Swift and Kotlin that replaced the app’s FFmpeg editor. Its
            benchmarks on two phones are on its page.
          </p>
        </li>
        <li className="principle-card glass">
          <h3 className="principle">Automate anything I do twice.</h3>
          <p className="principle-text">
            I moved iOS signing, builds and TestFlight uploads out of a manual checklist and into
            GitHub Actions, then made it a{" "}
            <ExtLink href="https://github.com/mieweb/actions/pull/1">
              reusable workflow in MIE’s shared actions repo
            </ExtLink>
            .
          </p>
        </li>
        <li className="principle-card glass">
          <h3 className="principle">Treat health data as a liability.</h3>
          <p className="principle-text">
            PulseVault keeps video on servers the organization controls, gives each device a scoped
            token stored in the keychain, and puts a zero-trust gateway in front of the database.
          </p>
        </li>
        <li className="principle-card glass">
          <h3 className="principle">Fix it upstream.</h3>
          <p className="principle-text">
            When a video-trim library rotated portrait clips sideways on iOS, I found the cause and{" "}
            <ExtLink href="https://github.com/maitrungduc1410/react-native-video-trim/pull/134">
              got the fix merged into the library
            </ExtLink>{" "}
            instead of patching around it in our app.
          </p>
        </li>
      </ul>
    </section>
  );
}
