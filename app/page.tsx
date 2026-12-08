import { Footer } from "@/components/chrome/footer";
import { Masthead } from "@/components/chrome/masthead";
import { About } from "@/components/home/about";
import { Hero, Today } from "@/components/home/hero";
import { History } from "@/components/home/history";
import { Principles } from "@/components/home/principles";
import { WorkList } from "@/components/home/work-list";
import { Stage } from "@/components/stage/stage";
import { alsoMerged, education, experience, workItems } from "@/lib/home";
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
            screens={["recorder", "captions", "models", "drafts"]}
            priority
            caption={
              <>
                Pulse on iPhone, from my screenshots for the app’s website. The demo footage is{" "}
                <cite>Big Buck Bunny</cite> (Blender Foundation, CC BY 3.0).
              </>
            }
          />
          <Today />
        </div>
        <Principles />
        <WorkList items={workItems} also={alsoMerged} />
        <About />
        <History
          id="exp-h"
          title="Experience"
          intro="Three internships, in Fort Wayne and Mumbai."
          rows={experience}
        />
        <History
          id="edu-h"
          title="Education"
          intro="An M.S. in computer science and a B.E. in electronics and telecommunication."
          rows={education}
        />
      </main>
      <Footer />
    </>
  );
}
