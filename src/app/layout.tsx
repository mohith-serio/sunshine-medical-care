import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { canonicalOrigin, canonicalMetadata } from "@/lib/seo";
import { isRealValue, site } from "@/data/site";
import "./globals.css";

const origin = canonicalOrigin();

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...(origin ? { metadataBase: origin } : {}),
  ...canonicalMetadata("/"),
  title: {
    default: "Sunshine Medical Care",
    template: "%s | Sunshine Medical Care",
  },
  description:
    "Comprehensive corporate and industrial healthcare solutions for industries, corporates and healthcare institutions.",
  robots: {
    index: Boolean(origin),
    follow: Boolean(origin),
    ...(origin ? {} : { googleBot: { index: false, follow: false } }),
  },
  ...(isRealValue(site.openGraphImage)
    ? { openGraph: { images: [site.openGraphImage] } }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
