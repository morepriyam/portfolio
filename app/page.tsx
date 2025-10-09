import { Header } from "@/components/header";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Footer } from "@/components/footer";
import { SplashScreen } from "@/components/splash-screen";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <SplashScreen />

      {/* Side bars for larger screens */}
      <div className="hidden xl:block fixed left-0 top-0 bottom-0 w-32 bg-foreground/10 border-r border-border z-20" />
      <div className="hidden xl:block fixed right-0 top-0 bottom-0 w-32 bg-foreground/10 border-l border-border z-20" />

      <div className="relative z-10 xl:mx-32">
        <Header />
        <main className="max-w-4xl mx-auto px-6 py-12 md:py-16">
          <About />
          <Experience />
          <Projects />
          <Skills />
        </main>
        <Footer />
      </div>
    </div>
  );
}
