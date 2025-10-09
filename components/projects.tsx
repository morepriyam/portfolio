import { ExternalLink, Star } from "lucide-react";
import { BackgroundBeams } from "./ui/background-beams";

export function Projects() {
  const projects = [
    {
      name: "Pulse",
      description:
        "Open-source React Native app for secure institutional knowledge sharing through short-form video. Features native Swift video concatenation with AVFoundation, segmented recording, hardware-accelerated processing, and cross-platform camera controls. Built with Expo and TypeScript.",
      achievements: [
        "Reduced video merge/export latency from 15s to 2-5s using hardware-accelerated Swift AVFoundation module",
        "Automated iOS TestFlight releases with GitHub Actions, cutting release prep from ~2 hours to one-click",
        "Migrated app from Meteor-Cordova to React Native, enabling stable cross-platform hold-to-record video capture",
      ],
      technologies: [
        "React Native",
        "TypeScript",
        "Swift",
        "AVFoundation",
        "Expo",
        "Kotlin",
      ],
      link: "https://github.com/mieweb/pulse",
      stars: 7,
      featured: true,
    },
    {
      name: "Payments-App",
      description:
        "Peer-to-peer payment platform with secure transaction handling, user authentication, and real-time transaction processing using MongoDB and Express.",
      achievements: [
        "Processed 5K+ transactions during pilot while reducing latency by 35% with zero data leaks",
        "Implemented JWT authentication and Redis + Recoil caching for secure and fast transactions",
        "Built REST APIs with MongoDB integration for real-time payment processing",
      ],
      technologies: [
        "JavaScript",
        "React",
        "Node.js",
        "MongoDB",
        "Express",
        "Docker",
      ],
      link: "https://github.com/morepriyam/Payments-App",
      stars: 3,
      featured: true,
    },
    {
      name: "AutoDocGPT",
      description:
        "🤖 AI-powered GitHub Action that automates README generation for Next.js and React projects using OpenAI's GPT models. Streamlines documentation workflow with intelligent content generation, saving developers hours of manual documentation work.",
      achievements: [
        "Eliminated 100% manual documentation effort for project READMEs",
        "Created GitHub Action that auto-generates project documentation using OpenAI and templates",
        "Streamlined documentation workflow with intelligent content generation",
      ],
      technologies: [
        "Python",
        "OpenAI API",
        "GitHub Actions",
        "Docker",
        "Bash",
        "AI/ML",
      ],
      link: "https://github.com/morepriyam/AutoDocGPT",
      stars: 1,
      featured: true,
    },
    {
      name: "FiBucks",
      description:
        "Full-stack expense manager with intuitive dashboard for tracking personal finances, categorizing expenses, and generating financial insights.",
      achievements: [
        "Boosted pilot user retention by 20% with intuitive dashboard and analytics features",
        "Cut feature release time in half with modular UI architecture",
        "Built expense management app with analytics, forecasting, and modular UI",
      ],
      technologies: ["TypeScript", "React", "Node.js"],
      link: "https://github.com/morepriyam/FiBucks",
      stars: 1,
      featured: true,
    },
    {
      name: "more-chess",
      description:
        "Real-time online multiplayer chess application with WebSocket integration, move validation, and game state management.",
      achievements: [
        "Built real-time online multiplayer chess application with WebSocket integration",
        "Implemented move validation and game state management for seamless gameplay",
        "Created responsive chess interface with modern UI/UX design",
      ],
      technologies: ["TypeScript", "React", "WebSockets", "Chess.js"],
      link: "https://github.com/morepriyam/more-chess",
      stars: 1,
      featured: true,
    },
    {
      name: "LMS",
      description:
        "Learning Management System for course delivery, student enrollment, and progress tracking with modern web technologies.",
      technologies: ["TypeScript", "React", "Node.js"],
      link: "https://github.com/morepriyam/lms",
      stars: 1,
      featured: false,
    },
    {
      name: "Cereal-Analyzer-Vaadin",
      description:
        "Spring Boot MVC application with Vaadin frontend for analyzing cereal nutrition data and generating insights.",
      technologies: ["Java", "Spring Boot", "Vaadin"],
      link: "https://github.com/morepriyam/Cereal-Analyzer-Vaadin",
      featured: false,
    },
    {
      name: "content-calander",
      description:
        "Spring Boot REST API for managing content calendars with CRUD operations and scheduling capabilities.",
      technologies: ["Java", "Spring Boot", "REST API"],
      link: "https://github.com/morepriyam/content-calander",
      featured: false,
    },
    {
      name: "Course-Sell-App",
      description:
        "E-learning platform for selling and managing online courses with payment integration and user management.",
      technologies: ["JavaScript", "React", "Node.js"],
      link: "https://github.com/morepriyam/Course-Sell-App",
      featured: false,
    },
    {
      name: "PawMatch-FE",
      description:
        "Frontend for pet adoption platform connecting potential adopters with rescue organizations and shelters.",
      technologies: ["TypeScript", "React", "Next.js"],
      link: "https://github.com/morepriyam/PawMatch-FE",
      stars: 1,
      featured: false,
    },
    {
      name: "store",
      description:
        "E-commerce platform for selling products online with shopping cart, checkout, and inventory management.",
      technologies: ["TypeScript", "React", "Next.js"],
      link: "https://github.com/morepriyam/store",
      featured: false,
    },
    {
      name: "codecontext.nvim",
      description:
        "Neovim plugin providing contextual code information and navigation enhancements for developers.",
      technologies: ["Lua", "Neovim"],
      link: "https://github.com/morepriyam/codecontext.nvim",
      featured: false,
    },
    {
      name: "analytics_in_retail",
      description:
        "Data science case study analyzing retail data with statistical methods and visualization techniques.",
      technologies: [
        "Python",
        "Jupyter Notebook",
        "Data Science",
        "Statistics",
      ],
      link: "https://github.com/morepriyam/analytics_in_retail",
      stars: 1,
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
                            /(\d+%|\d+K\+|\d+[a-z]+|\d+-\d+[a-z]|one-click|zero data leaks|100%)/
                          )
                          .map((part, i) => {
                            if (
                              part.match(
                                /\d+%|\d+K\+|\d+[a-z]+|\d+-\d+[a-z]|one-click|zero data leaks|100%/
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
              View all 46 repositories on GitHub
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      <BackgroundBeams className="opacity-30" />
    </section>
  );
}
