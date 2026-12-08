import { SectionHead } from "@/components/home/section-head";
import { PhotoPair } from "@/components/media/photo-pair";

export function About() {
  return (
    <section className="section about" aria-labelledby="about-h">
      <SectionHead id="about-h" title="About me" intro="What I like to work on, and who I am outside it." />
      <PhotoPair />
      <div className="about-text bio">
        <p>
          I care about how an app feels in the hand, but I spend just as much time on what’s behind
          it: backend services, CI pipelines and the servers they run on. Lately that has pulled me
          toward DevOps and security.
        </p>
        <p>
          I grew up in Mumbai and came to Fort Wayne in 2024 for my master’s. Outside work I’m a
          computer science mentor for FRC robotics team 10411.
        </p>
      </div>
    </section>
  );
}
