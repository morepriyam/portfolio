import { BackgroundBeams } from "./ui/background-beams";
import Image from "next/image";

export function Experience() {
  return (
    <section id="experience" className="mb-20 scroll-mt-20 relative">
      <div className="relative z-10">
        <h2 className="font-serif text-2xl md:text-3xl font-normal text-foreground mb-10">
          Experience
        </h2>

        <div className="space-y-10">
          <div className="border-l-2 border-border pl-6 md:pl-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4 mb-3">
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-xl font-normal text-foreground">
                  Medical Informatics Engineering
                </h3>
                <span className="text-sm text-muted-foreground">
                  May 2024 - Present
                </span>
              </div>
              <div className="w-24 h-24 relative hidden md:block">
                <Image
                  src="/MIE.png"
                  alt="Medical Informatics Engineering Logo"
                  width={96}
                  height={96}
                  className="object-contain w-full h-full"
                />
              </div>
            </div>

            <p className="text-base font-normal text-foreground/90 mb-3">
              Software Engineering Intern -{" "}
              <a
                href="https://github.com/mieweb/pulse"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Pulse
              </a>
            </p>

            <ul className="space-y-2 text-foreground/80 text-sm leading-relaxed">
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>
                  <strong>Automated iOS TestFlight releases</strong> with GitHub
                  Actions and native Xcode builds, cutting release prep from{" "}
                  <span className="text-primary font-semibold">
                    ~2 hours to one-click
                  </span>
                  and boosting release speed and reliability.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>
                  <strong>Reduced video merge/export latency</strong> from{" "}
                  <span className="text-muted-foreground">15s</span> to{" "}
                  <span className="text-primary font-semibold">2-5s</span> by
                  building a hardware-accelerated Swift AVFoundation module,
                  fixing iOS orientation bugs and streamlining preview-to-upload
                  flow.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>
                  <strong>
                    Migrated app from Meteor-Cordova to React Native
                  </strong>
                  , enabling stable cross-platform hold-to-record video capture
                  and forming the base for the Shorts-style knowledge-sharing
                  product.
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-2 mt-4">
              {[
                "React Native",
                "Swift",
                "GitHub Actions",
                "Cloudflare Stream",
                "Node.js",
                "AWS S3",
              ].map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 bg-secondary text-secondary-foreground rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-l-2 border-border pl-6 md:pl-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4 mb-3">
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-xl font-normal text-foreground">
                  Sparecode Consulting LLP
                </h3>
                <span className="text-sm text-muted-foreground">
                  June 2023 - December 2023
                </span>
              </div>
              <div className="w-12 h-12 relative hidden md:flex items-center justify-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Image
                    src="/sparecode.png"
                    alt="Sparecode Consulting Logo"
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            <p className="text-base font-normal text-foreground/90 mb-3">
              Software Engineering Intern
            </p>

            <ul className="space-y-2 text-foreground/80 text-sm leading-relaxed">
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>
                  <strong>Improved backend workflows</strong> in a Node.js
                  service to cut API latency{" "}
                  <span className="text-primary font-semibold">~20%</span>,
                  reducing page-load time from{" "}
                  <span className="text-destructive line-through">3.5s</span> to{" "}
                  <span className="text-primary font-semibold">1.9s</span> and
                  improving responsiveness on high-traffic pages.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>
                  <strong>Built a Next.js-based course-selling platform</strong>{" "}
                  for{" "}
                  <span className="text-primary font-semibold">2K+ DAU</span> by
                  integrating Prisma ORM, AWS S3, and CI/CD pipelines, enabling
                  new-feature delivery{" "}
                  <span className="text-primary font-semibold">
                    ~50% faster
                  </span>
                  .
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>
                  <strong>
                    Containerized 15+ REST/GraphQL/gRPC microservices
                  </strong>{" "}
                  with Docker + Kubernetes to achieve{" "}
                  <span className="text-primary font-semibold">
                    99.8% uptime
                  </span>{" "}
                  and reduce production incidents{" "}
                  <span className="text-primary font-semibold">~35%</span>,
                  strengthening overall system reliability.
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-2 mt-4">
              {[
                "Node.js",
                "Next.js",
                "Prisma ORM",
                "AWS S3",
                "Docker",
                "Kubernetes",
              ].map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 bg-secondary text-secondary-foreground rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <BackgroundBeams className="opacity-30" />
    </section>
  );
}
