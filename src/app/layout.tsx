import type { Metadata } from "next";
import { Sofia_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { EntranceObserver } from "@/components/ui/EntranceObserver";
import { JsonLd } from "@/components/seo/JsonLd";
import { canonicalOrigin, canonicalMetadata, canonicalUrl, organizationId } from "@/lib/seo";
import { site } from "@/data/site";
import { services } from "@/data/services";
import "./globals.css";

const origin = canonicalOrigin();
const headerServices = services.map(({ slug, name }) => ({ slug, name }));
const homeTitle = "OHC & Corporate Healthcare in Bangalore";
const homeDescription =
  "Bangalore-based healthcare partner for industries and companies: occupational health centres, workforce checkups, diagnostics, ambulances and training.";
const websiteId = new URL("/#website", origin).toString();

const sofiaSans = Sofia_Sans({
  variable: "--font-site",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: origin,
  ...canonicalMetadata("/", homeTitle, homeDescription),
  title: {
    default: `${homeTitle} | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: homeDescription,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": organizationId,
      name: site.name,
      url: canonicalUrl("/"),
      foundingDate: site.established,
      logo: {
        "@type": "ImageObject",
        url: new URL("/images/sunshine-medical-care-logo.webp", origin).toString(),
        width: 512,
        height: 512,
      },
      image: canonicalUrl(site.openGraphImage),
      telephone: [...site.contact.phones],
      email: site.contact.email,
      // The PIN code, map location and opening hours wait for client confirmation.
      address: {
        "@type": "PostalAddress",
        streetAddress: "103/1, Vijayashree Layout, Mylasandra",
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      areaServed: "Bangalore, Karnataka",
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: canonicalUrl("/"),
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={sofiaSans.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <JsonLd data={siteStructuredData} />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header services={headerServices} />
        <EntranceObserver>{children}</EntranceObserver>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
