import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Golos_Text } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
import { palette } from "@/lib/palette";
import { site } from "@/lib/site";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/controls.css";
import "@/styles/stage.css";
import "@/styles/lists.css";
import "@/styles/article.css";
import "@/styles/figures.css";
import "@/styles/glass.css";
import "@/styles/story.css";
import "@/styles/motion.css";

const sans = Golos_Text({ subsets: ["latin"], variable: "--font-golos", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Priyam More, software engineer",
    template: "%s | Priyam More",
  },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Priyam More, software engineer",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyam More, software engineer",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: palette.canvas },
    { media: "(prefers-color-scheme: dark)", color: palette.canvasDark },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={sans.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a className="skip" href="#main">
            Skip to content
          </a>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
