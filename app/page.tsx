import { Footer } from "@/components/chrome/footer";
import { Masthead } from "@/components/chrome/masthead";
import { Reveal } from "@/components/chrome/reveal";
import { About } from "@/components/home/about";
import { Hero, Today } from "@/components/home/hero";
import { Principles } from "@/components/home/principles";
import { Story } from "@/components/home/story";
import { WorkList } from "@/components/home/work-list";
import { Stage } from "@/components/stage/stage";
import { alsoMerged, story, workItems } from "@/lib/home";
import { profileJsonLd } from "@/lib/json-ld";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <Masthead home />
      <main id="main" className="container home">
        <div className="hero-row">
          <Hero />
          <Stage
            screens={["recorder", "captions", "models"]}
            priority
            caption={
              <>
                Pulse on iPhone, in my own screenshots. The demo footage is{" "}
                <cite>Big Buck Bunny</cite> (Blender Foundation, CC BY 3.0).
              </>
            }
          />
          <Today />
        </div>
        <Story entries={story} />
        <WorkList items={workItems} also={alsoMerged} />
        <Principles />
        <About />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
