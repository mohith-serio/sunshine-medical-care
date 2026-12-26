import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found.",
  alternates: { canonical: undefined },
  openGraph: undefined,
  twitter: undefined,
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function NotFound() {
  return (
    <main className="not-found">
      <Container>
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you requested could not be found.</p>
        <Link className="button button-primary" href="/">Return home</Link>
      </Container>
    </main>
  );
}
