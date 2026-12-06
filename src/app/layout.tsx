import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SkipToContent } from "@/components/SkipToContent";
import { Header } from "@/components/Header";
import { BackToTop } from "@/components/BackToTop";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const baseUrl = "https://shaikmoabdullah.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Shaik Mohammad Abdullah | Senior Product Engineer | shaikmoabdullah.com",
  description:
    "Shaik Mohammad Abdullah (shaikmoabdullah) — senior product engineer. Full stack TypeScript, React, Node.js, and PostgreSQL. 5+ years shipping B2B, B2C SaaS, from authorization and release workflows through production.",
  applicationName: "Shaik Mohammad Abdullah",
  authors: [{ name: "Shaik Mohammad Abdullah", url: baseUrl }],
  creator: "Shaik Mohammad Abdullah",
  keywords: [
    "Shaik Mohammad Abdullah",
    "shaik mohammad abdullah",
    "shaikmoabdullah",
    "shaikmoabdullah.com",
    "Senior Product Engineer",
    "Full stack",
    "TypeScript",
    "React",
    "Node.js",
    "PostgreSQL",
    "Arabic",
    "Bangalore",
    "Bengaluru",
  ],
  openGraph: {
    title: "Shaik Mohammad Abdullah | Senior Product Engineer | shaikmoabdullah.com",
    description:
      "Shaik Mohammad Abdullah (shaikmoabdullah) — senior product engineer. Full stack TypeScript, React, Node.js, and PostgreSQL. 5+ years shipping B2B, B2C SaaS from the design through production.",
    url: baseUrl,
    siteName: "Shaik Mohammad Abdullah",
    images: [
      {
        url: "/profile.png",
        width: 512,
        height: 512,
        alt: "Shaik Mohammad Abdullah",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaik Mohammad Abdullah | Senior Product Engineer | shaikmoabdullah.com",
    description:
      "Shaik Mohammad Abdullah (shaikmoabdullah) — senior product engineer. TypeScript, React, Node.js, and PostgreSQL.",
  },
  alternates: {
    canonical: baseUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}#person`,
    name: "Shaik Mohammad Abdullah",
    alternateName: ["shaikmoabdullah", "shaikmoabdullah.com"],
    url: baseUrl,
    jobTitle: "Senior Product Engineer",
    description:
      "Senior product engineer. Full stack TypeScript, React, Node.js, and PostgreSQL. 5+ years shipping B2B, B2C SaaS, from authorization and release workflows through production. Based in Bangalore, India.",
    knowsAbout: [
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Authorization",
      "Migrations",
      "LLM evaluation",
      "PRDs",
      "Arabic",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    sameAs: [
      "https://linkedin.com/in/shaikmoabdullah",
      "https://github.com/shaikmoabdullah",
      "https://x.com/shaikmoabdullah",
    ],
    email: "shaikmoabdullah@gmail.com",
    image: `${baseUrl}/profile.png`,
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Shaik Mohammad Abdullah | Senior Product Engineer | shaikmoabdullah.com",
    description:
      "Portfolio of Shaik Mohammad Abdullah (shaikmoabdullah) — senior product engineer. Experience, projects, skills, and contact.",
    url: baseUrl,
    mainEntity: { "@id": `${baseUrl}#person` },
    author: { "@type": "Person", name: "Shaik Mohammad Abdullah", url: baseUrl },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${instrument.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme');
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                var dark = theme === 'dark' || (!theme && prefersDark);
                document.documentElement.classList.toggle('dark', dark);
              })();
            `,
          }}
        />
        <ThemeProvider>
          <SkipToContent />
          <Header />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
