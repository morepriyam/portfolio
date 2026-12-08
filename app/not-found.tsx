import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/chrome/footer";
import { Masthead } from "@/components/chrome/masthead";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Masthead />
      <main id="main" className="container article">
        <header className="article-head">
          <h1>This page doesn’t exist</h1>
        </header>
        <p>
          The link may be old. <Link href="/">Go to the home page</Link> for my work, or open the{" "}
          <a href="/resume.pdf">resume (PDF)</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
