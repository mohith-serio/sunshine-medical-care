import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EntranceObserver } from "@/components/ui/EntranceObserver";
import { canonicalOrigin, canonicalMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import { services } from "@/data/services";
import "./globals.css";

const origin = canonicalOrigin();
const headerServices = services.map(({ slug, name }) => ({ slug, name }));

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
  ...canonicalMetadata("/"),
  title: {
    default: "Sunshine Medical Care",
    template: "%s | Sunshine Medical Care",
  },
  description:
    "Comprehensive corporate and industrial healthcare solutions for industries, corporates and healthcare institutions.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    url: new URL("/", origin).toString(),
    images: [new URL(site.openGraphImage, origin).toString()],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header services={headerServices} />
        <EntranceObserver>{children}</EntranceObserver>
        <Footer />
      </body>
    </html>
  );
}
