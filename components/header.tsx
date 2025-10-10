"use client";
import { useState } from "react";
import { FileText } from "lucide-react";

export function Header() {
  const [activeSection, setActiveSection] = useState("about");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-center md:justify-between gap-4 md:gap-0">
        <div className="text-center md:text-left">
          <h1 className="font-serif text-2xl md:text-3xl font-normal text-foreground">
            Priyam More
          </h1>
        </div>
        <nav className="flex items-center gap-3 sm:gap-4 md:gap-8 flex-wrap justify-center">
          <button
            onClick={() => scrollToSection("about")}
            className={`text-xs sm:text-sm md:text-base transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm px-1 hidden lg:block ${
              activeSection === "about"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
            aria-label="Navigate to About section"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("experience")}
            className={`text-xs sm:text-sm md:text-base transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm px-1 ${
              activeSection === "experience"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
            aria-label="Navigate to Experience section"
          >
            Experience
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className={`text-xs sm:text-sm md:text-base transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm px-1 ${
              activeSection === "projects"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
            aria-label="Navigate to Projects section"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className={`text-xs sm:text-sm md:text-base transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm px-1 ${
              activeSection === "contact"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
            aria-label="Navigate to Contact section"
          >
            Contact
          </button>
          <a
            href="https://github.com/morepriyam"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://docs.google.com/document/d/1-aEKPH0RKMUq6apDrPo1RJTDHTUvsNPBwZv0ynThahI/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm md:text-base text-primary hover:text-primary/80 transition-colors font-medium flex items-center gap-1 sm:gap-1.5"
          >
            <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
