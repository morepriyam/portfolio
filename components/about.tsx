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
              Software Engineer / Full-Stack Developer
            </h2>

            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed mb-6">
                I am a software engineer passionate about building scalable,
                performant applications that solve real-world problems.
                Currently based in Chicago, I recently completed my
                Master&apos;s in Computer Science at Purdue University with a
                3.8 GPA.
              </p>

              <p className="text-foreground leading-relaxed mb-6">
                My journey in software engineering has taken me through diverse
                challenges—from automating iOS releases and building
                hardware-accelerated video processing modules at{" "}
                <a
                  href="https://www.mieweb.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Medical Informatics Engineering
                </a>
                , to architecting microservices infrastructure and building
                course platforms serving thousands of daily users at Sparecode
                Consulting.
              </p>

              <p className="text-foreground leading-relaxed mb-6">
                I specialize in full-stack development with a focus on React
                Native, Node.js, and cloud infrastructure. I&apos;ve migrated
                legacy codebases to modern frameworks, optimized API latency by
                20%, and containerized microservices to achieve 99.8% uptime. My
                work spans mobile app development, backend optimization, CI/CD
                automation, and building developer tools that improve team
                productivity.
              </p>

              <p className="text-foreground leading-relaxed mb-6">
                Beyond professional work, I&apos;m deeply interested in
                AI-powered documentation tools, fintech applications, and
                payment systems—areas I&apos;ve explored through personal
                projects like AutoDocGPT, FiBucks, and a full-stack payments
                application.
              </p>

              <p className="text-foreground leading-relaxed">
                I believe in writing clean, maintainable code and building
                systems that are not just functional but delightful to use. When
                I&apos;m not coding, you&apos;ll find me exploring new
                technologies, contributing to open source, or diving deep into
                system design patterns.
              </p>
            </div>
          </div>
        </div>
      </div>
      <BackgroundBeams className="opacity-30" />
    </section>
  );
}
