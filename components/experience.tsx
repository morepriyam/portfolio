import { BackgroundBeams } from "./ui/background-beams";
import Image from "next/image";

type Job = {
  company: string;
  dates: string;
  title: string;
  titleLink?: { label: string; href: string };
  logo?: { src: string; alt: string; round?: boolean };
  bullets: string[];
  tech: string[];
};

const jobs: Job[] = [
  {
    company: "Medical Informatics Engineering",
    dates: "May 2025 - Present",
    title: "Software Engineering Intern",
    titleLink: { label: "Pulse", href: "https://github.com/mieweb/pulse" },
    logo: { src: "/MIE.png", alt: "Medical Informatics Engineering Logo" },
    bullets: [
      "Led Pulse from concept to the App Store and Google Play: an open-source React Native video app used inside MIE.",
      "Built pulse-editor, a Swift/Kotlin video engine that replaced FFmpeg in Pulse: 20 clips joined in under 6s on the phone.",
      "Built the segmented recorder (recovers from calls and app exits) and on-device Whisper captions.",
      "Built resumable TUS uploads to self-hosted servers; primary contributor to @mieweb/pulsevault on npm.",
      "Reproduced two production upload failures in Docker (ModSecurity buffering, HTTP/2 flow control); the fix took uploads from ~0.6 to 15-20 MB/s.",
      "Automated iOS releases to TestFlight with GitHub Actions, as a reusable workflow for other MIE apps.",
    ],
    tech: ["React Native", "Expo", "Swift", "Kotlin", "TypeScript", "Node.js", "Fastify", "GitHub Actions"],
  },
  {
    company: "Sparecode Consulting LLP",
    dates: "June 2023 - December 2023",
    title: "Software Engineering Intern (Full-Stack)",
    logo: { src: "/sparecode.png", alt: "Sparecode Consulting Logo", round: true },
    bullets: [
      "Cut page load from 3.5s to 1.9s on high-traffic pages by optimizing React/Node.js backend endpoints.",
      "Built a Next.js course platform for about 2K daily users with Prisma, AWS S3, and CI/CD.",
      "Built REST and GraphQL APIs for Spring Boot/React client apps on Docker and Kubernetes; one of 3 engineers on 3 client projects.",
    ],
    tech: ["React", "Node.js", "Next.js", "Prisma", "AWS S3", "Spring Boot", "Docker", "Kubernetes"],
  },
  {
    company: "Upgrad (TuringMinds.Ai)",
    dates: "October 2022 - April 2023",
    title: "Data Analyst Intern",
    bullets: [
      "Cleaned and merged 23K+ transactions and 5.6K customer profiles into one pandas dataset.",
      "Ran SciPy tests on sales and 2.1K+ returns across four channels; built dashboards for stakeholders.",
    ],
    tech: ["Python", "pandas", "SciPy"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="mb-20 scroll-mt-20 relative">
      <div className="relative z-10">
        <h2 className="font-serif text-2xl md:text-3xl font-normal text-foreground mb-10">
          Experience
        </h2>

        <div className="space-y-10">
          {jobs.map((job) => (
            <div key={job.company} className="border-l-2 border-border pl-6 md:pl-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <h3 className="font-serif text-xl font-normal text-foreground">
                    {job.company}
                  </h3>
                  <span className="text-sm text-muted-foreground">{job.dates}</span>
                </div>
                {job.logo &&
                  (job.logo.round ? (
                    <div className="w-12 h-12 relative hidden md:flex items-center justify-center">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <Image
                          src={job.logo.src}
                          alt={job.logo.alt}
                          width={32}
                          height={32}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="w-24 h-24 relative hidden md:block">
                      <Image
                        src={job.logo.src}
                        alt={job.logo.alt}
                        width={96}
                        height={96}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  ))}
              </div>

              <p className="text-base font-normal text-foreground/90 mb-3">
                {job.title}
                {job.titleLink && (
                  <>
                    {" - "}
                    <a
                      href={job.titleLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {job.titleLink.label}
                    </a>
                  </>
                )}
              </p>

              <ul className="space-y-2 text-foreground/80 text-sm leading-relaxed">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="text-primary mt-1.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-4">
                {job.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 bg-secondary text-secondary-foreground rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <BackgroundBeams className="opacity-30" />
    </section>
  );
}
