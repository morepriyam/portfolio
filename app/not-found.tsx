import Link from "next/link";
import { Masthead, Colophon } from "@/components/chrome";

export default function NotFound() {
  return (
    <div className="page">
      <Masthead />
      <main id="main" className="prose">
        <header className="article-head">
          <h1>This page doesn&rsquo;t exist</h1>
        </header>
        <p>
          The link may be old. <Link href="/">Go to the home page</Link> for my work, or open the{" "}
          <a href="/resume.pdf">resume (PDF)</a>.
        </p>
      </main>
      <Colophon />
    </div>
  );
}
