import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Suspense } from "react";
import { BodyClass } from "@/components/BodyClass";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteEffects } from "@/components/SiteEffects";
import { business, googleProfileUrl } from "@/data/site";
import "@/styles/global.css";
import "@/styles/form.css";
import "@/styles/site.css";
import "@/styles/home.css";
import "@/styles/pages-extra.css";
import "@/styles/inline-contact-.css";
import "@/styles/inline-service-area-.css";
import "@/styles/services.css";
import "@/styles/align.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.site),
  title: {
    default: "AJ Car Detailing",
    template: "%s",
  },
  description: "Premium auto detailing in Ashburn, Virginia. Serving Loudoun County and Fairfax County.",
  robots: { index: true, follow: true },
  icons: { icon: "/images/aj-car-detailing-logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: business.name,
  url: business.site,
  image: new URL("/images/aj-car-detailing-logo.png", business.site).href,
  telephone: business.phoneTel,
  email: business.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ashburn",
    addressRegion: "VA",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Loudoun County, Virginia" },
    { "@type": "AdministrativeArea", name: "Fairfax County, Virginia" },
  ],
  sameAs: [googleProfileUrl],
  description: "Premium auto detailing in Ashburn, Virginia. Interior, exterior, and paint correction for Loudoun County and Fairfax County.",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "17:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "21:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`js ${inter.variable} ${interTight.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <a href="/contact" className="float-quote">Get a Free Quote</a>
        <BodyClass />
        <Suspense fallback={null}>
          <SiteEffects />
        </Suspense>
      </body>
    </html>
  );
}
