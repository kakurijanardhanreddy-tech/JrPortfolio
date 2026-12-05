import type { Metadata, Viewport } from "next";
import { Anton, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SITE_URL } from "@config";
import { t } from "@i18n";
import { CONTACT_EMAIL, LINKS } from "@constants";
import { PROFILE } from "../content/site";
import { CommandPalette, Footer, Intro, Navbar, Providers, ScrollProgress } from "@components";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Heavy condensed face for the big name in the hero.
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: t.meta.title,
  description: t.meta.description,
  authors: [{ name: PROFILE.name, url: LINKS.LINKEDIN }],
  keywords: [
    "Kakuri Janardhan Reddy", "B.Tech Computer Science", "Python Developer", "AWS Cloud",
    "DevOps", "Cyber Security", "Fresher", "Portfolio", "Andhra Pradesh",
  ],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "./",
    title: t.meta.ogTitle,
    description: t.meta.ogDescription,
  },
  twitter: { card: "summary_large_image", title: t.meta.ogTitle, description: t.meta.ogDescription },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "Computer Science Engineering Student",
  email: `mailto:${CONTACT_EMAIL}`,
  address: { "@type": "PostalAddress", addressRegion: PROFILE.location, addressCountry: "IN" },
  alumniOf: "Annamacharya Institute of Technology and Sciences",
  url: SITE_URL,
  sameAs: [LINKS.LINKEDIN, LINKS.GITHUB].filter(Boolean),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${anton.variable}`}
    >
      <body className="grain min-h-full">
        <script
          type="application/ld+json"
          // Static object defined above — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>
          <Intro />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CommandPalette />
        </Providers>
      </body>
    </html>
  );
}
