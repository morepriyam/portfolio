import Image from "next/image";
import { BackgroundBeams } from "./ui/background-beams";

export function About() {
  return (
    <section id="about" className="mb-20 scroll-mt-20 relative">
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start">
          {/* Image - shown first on mobile, right side on desktop */}
          <div className="md:w-48 flex-shrink-0 order-1 md:order-2 flex justify-center md:justify-start">
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-border">
              <Image
                src="/software-engineer-headshot.png"
                alt="Priyam More"
                width={300}
                height={300}
                className="object-cover object-center w-full h-full"
                priority
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
              />
            </div>
          </div>

          <div className="flex-1 order-2 md:order-1">
            <h2 className="font-serif text-xl md:text-2xl italic text-muted-foreground mb-8">
              Software Engineer / Mobile and Backend
            </h2>

            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed mb-6">
                I build React Native apps with native Swift and Kotlin video
                code, and the Node.js servers they upload to. I&apos;m a
                software engineering intern at{" "}
                <a
                  href="https://www.mieweb.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Medical Informatics Engineering
                </a>
                , a healthcare IT company in Fort Wayne, Indiana, and I finished
                my M.S. in Computer Science at Purdue University Fort Wayne in
                May 2026.
              </p>

              <p className="text-foreground leading-relaxed mb-6">
                I led{" "}
                <a
                  href="https://github.com/mieweb/pulse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Pulse
                </a>{" "}
                from idea to the App Store and Google Play. Its server side
                became my master&apos;s thesis.
              </p>

              <p className="text-foreground leading-relaxed">
                Open to full-time software engineering roles anywhere in
                the US.
              </p>
            </div>
          </div>
        </div>
      </div>
      <BackgroundBeams className="opacity-30" />
    </section>
  );
}
