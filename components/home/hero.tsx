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
      <strong>Today, December 2026:</strong> looking for a full-time software engineering role in
      the US, open to relocating.
    </p>
  );
}
