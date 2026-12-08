import { ButtonLink } from "@/components/controls/button-link";
import { heroSentence } from "@/lib/home";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <h1 id="hero-name">Priyam More</h1>
      <p className="role">Software engineer</p>
      <p className="lead">{heroSentence}</p>
      <div className="actions">
        <ButtonLink href={`mailto:${site.email}`} variant="primary">
          Email me
        </ButtonLink>
        <ButtonLink href="/resume.pdf" variant="secondary">
          Resume (PDF)
        </ButtonLink>
      </div>
    </section>
  );
}

export function Today() {
  return (
    <p className="today">
      <span className="today-dot" aria-hidden="true" />
      <span>
        <strong>Open to work.</strong> Full-time software engineering roles in the US, open to
        relocating. I’m on F-1 OPT, eligible for the 24-month STEM extension with an E-Verify
        employer, and will need H-1B sponsorship later.
      </span>
    </p>
  );
}
