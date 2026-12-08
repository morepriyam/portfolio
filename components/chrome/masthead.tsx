import Link from "next/link";
import { ExtLink } from "@/components/chrome/ext-link";
import { site } from "@/lib/site";

type MastheadProps = { home?: boolean };

export function Masthead({ home = false }: MastheadProps) {
  return (
    <header className={home ? "masthead container" : "masthead masthead-article container"}>
      <nav aria-label="Site" className="nav glass">
        {home ? null : (
          <Link href="/" className="wordmark">
            Priyam More
          </Link>
        )}
        <Link href="/#story" className="nav-story">
          Story
        </Link>
        <Link href="/#work">Work</Link>
        <a href="/resume.pdf">Resume</a>
        <ExtLink href={site.github}>GitHub</ExtLink>
      </nav>
    </header>
  );
}
