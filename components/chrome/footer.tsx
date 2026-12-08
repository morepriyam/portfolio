import { Appearance } from "@/components/chrome/appearance";
import { ExtLink } from "@/components/chrome/ext-link";
import { CopyEmail } from "@/components/controls/copy-email";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid glass">
        <h2 className="sr-only">Contact</h2>
        <div className="footer-contact">
          <p className="footer-email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <CopyEmail email={site.email} />
        </div>
        <div className="footer-side">
          <nav aria-label="Elsewhere" className="footer-links">
            <ExtLink href={site.linkedin}>LinkedIn</ExtLink>
            <ExtLink href={site.github}>GitHub</ExtLink>
            <a href="/resume.pdf">Resume (PDF)</a>
          </nav>
          <Appearance />
          <div className="colophon">
            <p>Updated {site.updated}.</p>
            <p>
              Set in Golos Text. Every page loads under 150 kB of JavaScript, and the build fails
              if one goes over.
            </p>
            <p>
              <ExtLink href="https://github.com/morepriyam/portfolio">Source on GitHub</ExtLink>
            </p>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
