import { ExternalLink, Star } from "lucide-react";
import { BackgroundBeams } from "./ui/background-beams";

export function Projects() {
  type Project = {
    name: string;
    description: string;
    achievements?: string[];
    technologies: string[];
    link: string;
    stars?: number;
    featured: boolean;
  };

  const projects: Project[] = [
    {
      name: "Pulse and PulseVault (M.S. thesis)",
      description:
        "Pulse is an open-source short-form video app for recording how procedures are done, on the App Store and Google Play. PulseVault is the self-hosted platform behind it, and the subject of my master's thesis (DOI 10.25394/PGS.32129356).",
      achievements: [
        "Resumable tus.io ingest, HLS streaming, and OAuth-tokenized access over PostgreSQL, deployed with Docker on Proxmox behind NGINX",
        "Next.js console with Better Auth, API keys, and rate limiting, plus an offline-first SQLite/Drizzle draft library in the app",
        "Thesis published under CC BY 4.0 and presented at the Innovation Summit",
      ],
      technologies: ["React Native", "Expo", "Swift", "Fastify", "Next.js", "PostgreSQL", "Docker"],
      link: "https://doi.org/10.25394/PGS.32129356",
      featured: true,
    },
    {
      name: "pulse-editor",
      description:
        "Video editing for React Native and Expo in Swift (AVFoundation) and Kotlin (Media3) as a Nitro module, with no FFmpeg. It replaced the FFmpeg-based editor in Pulse in October 2026.",
      achievements: [
        "Joins 20 clips in under 6 seconds on the phone",
        "Moved Pulse onto it one method at a time, tested on iPhone and Android devices (mieweb/pulse #240)",
      ],
      technologies: ["Swift", "Kotlin", "AVFoundation", "Media3", "Nitro Modules", "TypeScript"],
      link: "https://github.com/morepriyam/pulse-editor",
      featured: true,
    },
    {
      name: "EHR Readmissions Mart",
      description:
        "Synthetic EHR data (Synthea) loaded into SQL Server, modeled as a Kimball star schema at one row per encounter, checked by a reconciliation script, and reported as a 30-day inpatient readmission dashboard in Metabase.",
      technologies: ["SQL Server", "T-SQL", "Python", "Metabase", "Synthea"],
      link: "https://github.com/morepriyam/ehr-readmissions-mart",
      featured: true,
    },
    {
      name: "Periskope Chat",
      description:
        "A hiring challenge: rebuild a chat product from one screenshot. I built a real-time chat app in 72 hours (Next.js, Supabase, Tailwind) and got the job offer.",
      technologies: ["Next.js", "Supabase", "PostgreSQL", "Tailwind CSS", "TypeScript"],
      link: "https://github.com/morepriyam/periskope-app",
      featured: true,
    },
    {
      name: "react-native-video-trim (open source)",
      description:
        "Merged fix (PR #134) for an iOS bug where portrait clips with a rotation tag were trimmed sideways.",
      technologies: ["Swift", "AVFoundation", "React Native"],
      link: "https://github.com/maitrungduc1410/react-native-video-trim/pull/134",
      featured: false,
    },
    {
      name: "open-ds.ai (open source)",
      description:
        "FRC Driver Station with MCP and AI: merged D-pad POV support and a compact virtual-gamepad layout.",
      technologies: ["TypeScript"],
      link: "https://github.com/horner/open-ds.ai",
      featured: false,
    },
    {
      name: "AutoDocGPT",
      description:
        "Prototype GitHub Action (Dec 2024) that drafts a repository's README by sending its file structure and package.json to gpt-4o-mini in six section prompts.",
      technologies: ["Docker", "GitHub Actions", "OpenAI API"],
      link: "https://github.com/morepriyam/AutoDocGPT",
      featured: false,
    },
  ];

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="mb-20 scroll-mt-20 relative">
      <div className="relative z-10">
        <h2 className="font-serif text-2xl md:text-3xl font-normal text-foreground mb-10">
          Projects
        </h2>

        {/* Featured Projects */}
        <div className="space-y-6 mb-10">
          {featuredProjects.map((project) => (
            <div
              key={project.name}
              className="border-l-2 border-primary/30 pl-6 md:pl-8 bg-accent/5 -ml-6 md:-ml-8 p-6 md:p-8 rounded-r-lg transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:bg-accent/10 cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-serif text-xl font-normal text-foreground">
                  {project.name}
                </h3>
                {project.stars && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                    {project.stars}
                  </span>
                )}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-all duration-200 hover:scale-110"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-foreground/80 text-sm leading-relaxed mb-3">
                {project.description}
              </p>

              {project.achievements && (
                <ul className="space-y-2 text-foreground/80 text-sm leading-relaxed mb-4">
                  {project.achievements.map((achievement, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-primary mt-1.5">•</span>
                      <span>
                        {achievement
                          .split(
                            /(under 6 seconds)/
                          )
                          .map((part, i) => {
                            if (
                              part.match(
                                /under 6 seconds/
                              )
                            ) {
                              return (
                                <span
                                  key={i}
                                  className="text-primary font-semibold"
                                >
                                  {part}
                                </span>
                              );
                            }
                            return part;
                          })}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 bg-secondary text-secondary-foreground rounded-md transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:scale-105"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="border-t border-border pt-6">
          <h3 className="font-serif text-lg font-normal text-muted-foreground mb-5">
            More Projects
          </h3>
          <div className="space-y-4">
            {otherProjects.map((project) => (
              <div
                key={project.name}
                className="border-l-2 border-border pl-6 md:pl-8"
              >
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <h4 className="font-serif text-base font-normal text-foreground">
                    {project.name}
                  </h4>
                  {project.stars && (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      {project.stars}
                    </span>
                  )}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <p className="text-foreground/70 text-xs leading-relaxed mb-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 bg-secondary/50 text-secondary-foreground rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://github.com/morepriyam?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-base"
            >
              More on GitHub
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      <BackgroundBeams className="opacity-30" />
    </section>
  );
}
