import Link from "next/link";
import { Masthead, Colophon, Ext, Figure } from "@/components/chrome";
import { Bio, CopyEmail } from "@/components/bio";
import { Phones, StoreBadges } from "@/components/phones";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  dateModified: "2026-12-08",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: "Software Engineer",
    sameAs: [site.github, site.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Purdue University Fort Wayne" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fort Wayne",
      addressRegion: "IN",
      addressCountry: "US",
    },
  },
};

const short = (
  <>
    <p>
      I&rsquo;m a software engineer, and lately I&rsquo;ve been shipping mobile apps. At Medical
      Informatics Engineering (MIE) in Fort Wayne, Indiana, I led Pulse from the first build to the
      App Store and Google Play, and I wrote its video engine myself, in Swift and Kotlin.
    </p>
    <p>
      I care about how an app feels in the hand, but I spend just as much time on what&rsquo;s behind
      it: backend services, CI pipelines and the servers they run on. Right now I&rsquo;m studying for
      the AWS Solutions Architect certification.
    </p>
  </>
);

const long = (
  <>
    {short}
    <p>
      Pulse is an open-source app for recording short videos, used inside MIE for procedural
      documentation. Besides the engine, I built its recorder, on-device captions and resumable
      uploads, and I automated its iOS releases with GitHub Actions. When uploads crawled behind our
      proxy, I reproduced the cause in Docker, and the maintainers shipped the fix from that
      reproduction. The server Pulse uploads to became my M.S. thesis at Purdue Fort Wayne.
    </p>
    <p>
      Before MIE, I was a full-stack intern at Sparecode Consulting and a data analyst intern at
      upGrad, both in Mumbai. I&rsquo;m also a computer science mentor for FRC robotics team 10411.
    </p>
  </>
);

export default function Home() {
  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Masthead home />
      <p className="role">Software engineer</p>

      <main id="main">
        <div className="intro">
          <Bio short={short} long={long} />
          <p className="today">
            <em>Today, December 2026:</em> looking for a full-time software engineering role in the
            US, open to relocating.
          </p>
          <div className="contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmail email={site.email} />
            <a href="/resume.pdf">Resume (PDF)</a>
            <Ext href={site.linkedin}>LinkedIn</Ext>
          </div>
        </div>

        <Figure
          n={1}
          wide
          caption={
            <>
              Pulse on iPhone: the segmented recorder, word-by-word captions, and the on-device
              speech models behind them. The demo footage is <em>Big Buck Bunny</em> (Blender
              Foundation, CC BY 3.0).
            </>
          }
        >
          <Phones show={["recorder", "captions", "models"]} priority />
          <StoreBadges />
        </Figure>

        <section id="work" aria-labelledby="work-h">
          <h2 id="work-h">Selected work</h2>
          <ul className="rows">
            <li>
              <span className="when">Oct 2026</span>
              <div>
                <p className="what">
                  <Link href="/work/pulse-editor">pulse-editor</Link>{" "}
                  <span className="kind">case study</span>
                </p>
                <p className="desc">
                  A video engine for React Native in Swift and Kotlin, with no FFmpeg. It replaced
                  Pulse&rsquo;s old editor and joins 20 clips in under 6 seconds on the phone.
                </p>
              </div>
            </li>
            <li>
              <span className="when">Jul 2026</span>
              <div>
                <p className="what">
                  <Link href="/writing/uploads">Why uploads crawled behind our proxy</Link>{" "}
                  <span className="kind">write-up</span>
                </p>
                <p className="desc">
                  Two proxy bugs held uploads near 0.6 MB/s. I reproduced both in Docker; the fix
                  brought them to 15&ndash;20 MB/s. Has an interactive figure.
                </p>
              </div>
            </li>
            <li>
              <span className="when">2025&ndash;2026</span>
              <div>
                <p className="what">
                  <Link href="/work/pulse">Pulse and PulseVault</Link>{" "}
                  <span className="kind">case study</span>
                </p>
                <p className="desc">
                  The app I led at MIE, and the self-hosted video server behind it that I designed
                  for my M.S. thesis.
                </p>
              </div>
            </li>
            <li>
              <span className="when">Sep 2026</span>
              <div>
                <p className="what">
                  <Ext href="https://github.com/morepriyam/ehr-readmissions-mart">
                    EHR Readmissions Mart
                  </Ext>{" "}
                  <span className="kind">repository</span>
                </p>
                <p className="desc">
                  Synthetic patient records loaded into SQL Server, modeled as a star schema,
                  checked by a reconciliation script and reported as a 30-day readmission dashboard.
                </p>
              </div>
            </li>
            <li>
              <span className="when">Mar 2025</span>
              <div>
                <p className="what">
                  <Ext href="https://github.com/morepriyam/periskope-app">Periskope Chat</Ext>{" "}
                  <span className="kind">repository</span>
                </p>
                <p className="desc">
                  A hiring challenge: rebuild a chat product from one screenshot. I shipped a
                  real-time chat app with Next.js and Supabase in 72 hours and got the offer.
                </p>
              </div>
            </li>
          </ul>
          <p className="also">
            Also merged elsewhere: an iOS fix for portrait clips that trimmed sideways in{" "}
            <Ext href="https://github.com/maitrungduc1410/react-native-video-trim/pull/134">
              react-native-video-trim
            </Ext>
            , D-pad support for the virtual gamepad in{" "}
            <Ext href="https://github.com/horner/open-ds.ai/pull/2">open-ds.ai</Ext>, and a reusable
            iOS release workflow for{" "}
            <Ext href="https://github.com/mieweb/actions/pull/1">MIE&rsquo;s shared actions</Ext>.
          </p>
        </section>

        <section aria-labelledby="exp-h">
          <h2 id="exp-h">Experience</h2>
          <ul className="rows">
            <li>
              <span className="when">May 2025&ndash;now</span>
              <div>
                <p className="what">Software Engineering Intern, Medical Informatics Engineering</p>
                <p className="desc">
                  Fort Wayne, Indiana. Pulse: the app, its video engine, uploads and releases.
                </p>
              </div>
            </li>
            <li>
              <span className="when">Jun&ndash;Dec 2023</span>
              <div>
                <p className="what">Software Engineering Intern (Full-Stack), Sparecode Consulting</p>
                <p className="desc">
                  Mumbai. Cut page load on high-traffic pages from 3.5 s to 1.9 s; built a Next.js
                  course platform for about 2,000 daily users.
                </p>
              </div>
            </li>
            <li>
              <span className="when">Oct 2022&ndash;Apr 2023</span>
              <div>
                <p className="what">Data Analyst Intern, upGrad</p>
                <p className="desc">
                  Mumbai. Cleaned and joined retail sales data in pandas and ran statistical tests
                  on returns.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section aria-labelledby="edu-h">
          <h2 id="edu-h">Education</h2>
          <ul className="rows">
            <li>
              <span className="when">2024&ndash;2026</span>
              <div>
                <p className="what">M.S. Computer Science, Purdue University Fort Wayne</p>
                <p className="desc">
                  GPA 3.83. Thesis:{" "}
                  <Ext href={site.thesis}>
                    PulseVault, a blueprint for secure capture and delivery of procedural knowledge
                  </Ext>
                  .
                </p>
              </div>
            </li>
            <li>
              <span className="when">2017&ndash;2022</span>
              <div>
                <p className="what">B.E. Electronics and Telecommunication, University of Mumbai</p>
              </div>
            </li>
          </ul>
        </section>
      </main>
      <Colophon />
    </div>
  );
}
