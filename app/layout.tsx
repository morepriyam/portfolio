import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Suspense } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://morepriyam.com"),
  title: {
    default:
      "Priyam More - Software Engineer | React Native, Swift, Kotlin, Node.js",
    template: "%s | Priyam More",
  },
  description:
    "Software engineer. Led Pulse at Medical Informatics Engineering: a React Native app with native Swift and Kotlin video, on the App Store and Google Play. M.S. Computer Science, Purdue University Fort Wayne.",
  keywords: [
    "Priyam More",
    "Software Engineer",
    "React Native Developer",
    "Full-Stack Developer",
    "TypeScript Developer",
    "Swift Developer",
    "iOS Developer",
    "Node.js",
    "Fort Wayne Software Engineer",
    "Purdue Fort Wayne Computer Science",
    "Pulse App",
    "Open Source Contributor",
    "Mobile App Developer",
    "Web Developer",
    "morepriyam",
  ],
  authors: [{ name: "Priyam More", url: "https://morepriyam.com" }],
  creator: "Priyam More",
  publisher: "Priyam More",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://morepriyam.com",
    siteName: "Priyam More - Portfolio",
    title: "Priyam More - Software Engineer",
    description:
      "Led Pulse at Medical Informatics Engineering: React Native with native Swift and Kotlin video, and self-hosted uploads.",
    images: [
      {
        url: "/software-engineer-headshot.png",
        width: 300,
        height: 300,
        alt: "Priyam More",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@priyamrm",
    creator: "@priyamrm",
    title: "Priyam More - Software Engineer",
    description:
      "Led Pulse: React Native with native Swift and Kotlin video, and self-hosted uploads.",
    images: ["/software-engineer-headshot.png"],
  },
  verification: {
    // Add your verification codes when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
  alternates: {
    canonical: "https://morepriyam.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Priyam More",
  url: "https://morepriyam.com",
  image: "https://morepriyam.com/software-engineer-headshot.png",
  sameAs: [
    "https://github.com/morepriyam",
    "https://www.linkedin.com/in/morepriyam",
    "https://twitter.com/priyamrm",
  ],
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Medical Informatics Engineering",
    url: "https://www.mieweb.com/",
  },
  alumniOf: {
    "@type": "Organization",
    name: "Purdue University Fort Wayne",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fort Wayne",
    addressRegion: "IN",
    addressCountry: "US",
  },
  email: "priyamrmore@gmail.com",
  knowsAbout: [
    "React Native",
    "TypeScript",
    "Swift",
    "Node.js",
    "Kotlin",
    "Mobile App Development",
    "iOS Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  );
}
