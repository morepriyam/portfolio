import { BackgroundBeams } from "./ui/background-beams";

export function Skills() {
  const skills = [
    // Programming Languages
    "Java",
    "TypeScript",
    "Python",
    "SQL",
    "Swift",

    // Backend & APIs
    "Spring Boot",
    "Node.js",
    "Express.js",
    "REST",
    "GraphQL",
    "gRPC",
    "JWT Auth",
    "OAuth2",

    // Cloud & Distributed Systems
    "Docker",
    "Kubernetes",
    "AWS",
    "EC2",
    "S3",
    "RDS",
    "Lambda",
    "VPC",
    "IAM",
    "Redis",
    "Kafka",
    "NGINX",

    // Databases
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Oracle",
    "Prisma ORM",

    // Frontend
    "React",
    "React Native",
    "Next.js",
    "HTML/CSS",
    "Recoil",
    "Redux",
    "Tailwind CSS",

    // DevOps & Tools
    "GitHub Actions",
    "GitLab CI/CD",
    "Git",
    "Neovim",
    "OpenAI API",
    "FFmpeg",
    "Cloudflare Stream",

    // Mobile & Platforms
    "iOS Development",
    "Android Development",
    "TestFlight",
    "EAS",

    // Methodologies
    "Microservices",
    "System Design",
    "Distributed Systems",
    "Automated Testing",
    "Agile/Scrum",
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
