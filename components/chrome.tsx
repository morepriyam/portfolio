import type React from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Masthead({ home = false }: { home?: boolean }) {
  const name = home ? (
    <h1 className="name">Priyam More</h1>
  ) : (
    <p className="name">
      <Link href="/">Priyam More</Link>
    </p>
  );
  return (
    <header className="masthead">
      {name}
      <nav aria-label="Site">
        <Link href="/#work">Work</Link>
        <a href="/resume.pdf">Resume</a>
        <Ext href={site.github}>GitHub</Ext>
        <ThemeToggle />
      </nav>
    </header>
  );
}

export function Colophon() {
  return (
    <footer className="colophon">
      <p>Updated {site.updated}.</p>
      <p>
        <Ext href="https://github.com/morepriyam/portfolio">Source on GitHub</Ext>
      </p>
    </footer>
  );
}

export function Figure({
  n,
  caption,
  wide = false,
  children,
}: {
  n: number;
  caption: React.ReactNode;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure className={wide ? "wide" : undefined}>
      {children}
      <figcaption>
        <span className="label">Figure {n}.</span> {caption}
      </figcaption>
    </figure>
  );
}
