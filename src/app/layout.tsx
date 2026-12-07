import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { site, bio, socials } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Inter_Tight({ variable: "--font-display", subsets: ["latin"], weight: ["300", "400", "700"], display: "swap" });
const body = Inter({ variable: "--font-body", subsets: ["latin"], display: "swap" });

const title = `${site.name} — ${site.role}, Lagos`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: bio.short,
  keywords: ["Popoola Nurudeen", "Nurudeen Popoola", "Nigerian artist", "Lagos painter", "contemporary African art", "blue portraits", "Iwa series", "acrylic painting"],
  authors: [{ name: site.name }],
  openGraph: {
    title,
    description: bio.short,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_NG",
    images: [{ url: "/works/ode-to-forever.jpg", width: 1468, height: 1800, alt: "An Ode to Forever by Popoola Nurudeen" }],
  },
  twitter: { card: "summary_large_image", title, description: bio.short, images: ["/works/ode-to-forever.jpg"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#fcfcfc" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  image: `${site.url}/studio/portrait-blue.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Yaba College of Technology" },
  sameAs: socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
