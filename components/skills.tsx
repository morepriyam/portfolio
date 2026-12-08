import { BackgroundBeams } from "./ui/background-beams";

export function Skills() {
  const skills = [
    "TypeScript", "JavaScript", "Swift", "Kotlin", "Python", "Java", "SQL",
    "React Native", "Expo", "AVFoundation", "Media3", "Nitro Modules", "VisionCamera", "Reanimated", "EAS", "TestFlight",
    "React", "Next.js", "Node.js", "Fastify", "Express", "Spring Boot", "REST", "GraphQL", "TUS",
    "PostgreSQL", "SQL Server", "MySQL", "MongoDB", "SQLite", "Prisma", "Drizzle", "pandas", "Metabase",
    "AWS", "Docker", "Kubernetes", "GitHub Actions", "NGINX", "Proxmox", "Linux",
    "OAuth2 / JWT", "Better Auth", "On-device Whisper", "OpenAI API",
  ];

  return (
    <section id="skills" className="mb-20 scroll-mt-20 relative">
      <div className="relative z-10">
        <h2 className="font-serif text-2xl md:text-3xl font-normal text-foreground mb-10">
          Skills & Technologies
        </h2>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:scale-105"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      <BackgroundBeams className="opacity-30" />
    </section>
  );
}
