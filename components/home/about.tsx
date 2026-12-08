import { Segmented } from "@/components/controls/segmented";
import { SectionHead } from "@/components/home/section-head";
import { PhotoPair } from "@/components/media/photo-pair";

const lengths = [
  { value: "short", label: "Short" },
  { value: "long", label: "Long" },
] as const;

const care = (
  <p>
    I care about how an app feels in the hand, but I spend just as much time on what’s behind it:
    backend services, CI pipelines and the servers they run on. Right now I’m studying for the AWS
    Solutions Architect certification.
  </p>
);

export function About() {
  return (
    <section className="section about" aria-labelledby="about-h">
      <SectionHead
        id="about-h"
        title="About me"
        intro="Where I come from and what I like to work on."
      />
      <PhotoPair />
      <div className="about-text">
        <Segmented name="bio" legend="About me length" options={lengths} defaultValue="short" />
        <div className="bio bio-short">{care}</div>
        <div className="bio bio-long">
          {care}
          <p>
            Pulse is an open-source app for recording short videos, used inside MIE for procedural
            documentation. Besides the engine, I built its recorder, on-device captions and resumable
            uploads, and I automated its iOS releases with GitHub Actions. When uploads crawled
            behind our proxy, I reproduced the cause in Docker, and the maintainers shipped the fix
            from that reproduction. The server Pulse uploads to became my M.S. thesis at Purdue Fort
            Wayne.
          </p>
          <p>
            Before MIE, I was a full-stack intern at Sparecode Consulting and a data analyst intern
            at upGrad, both in Mumbai. I’m also a computer science mentor for FRC robotics team
            10411.
          </p>
        </div>
      </div>
    </section>
  );
}
