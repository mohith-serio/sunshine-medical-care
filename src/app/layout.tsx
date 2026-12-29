import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { EntranceObserver } from "@/components/ui/EntranceObserver";
import { JsonLd } from "@/components/seo/JsonLd";
import { canonicalOrigin, canonicalMetadata, canonicalUrl } from "@/lib/seo";
import { site } from "@/data/site";
import { services } from "@/data/services";
import "./globals.css";

const origin = canonicalOrigin();
const headerServices = services.map(({ slug, name }) => ({ slug, name }));
const homeTitle = "Corporate & Industrial Healthcare";
const homeDescription =
  "Based in Bangalore, Sunshine Medical Care supports workplaces, industries and corporate companies, hospitals and institutions with occupational health centres, workforce checkups, diagnostics, ambulance support and training.";
const organizationId = new URL("/#organization", origin).toString();
const websiteId = new URL("/#website", origin).toString();

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: origin,
  ...canonicalMetadata("/", homeTitle, homeDescription),
  title: {
    default: `${site.name} | ${homeTitle}`,
    template: `${site.name} | %s`,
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
      "@type": "Organization",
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
      className={`${inter.variable} ${plusJakartaSans.variable}`}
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
