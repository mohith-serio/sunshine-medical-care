import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { credentials } from "@/data/credentials";
import { breadcrumbStructuredData, canonicalMetadata } from "@/lib/seo";

const hasVerifiedCredentials = credentials.some(
  (credential) => credential.status === "verified",
);

export function generateMetadata(): Metadata {
  if (!hasVerifiedCredentials) {
    return {
      title: "Credentials",
      robots: { index: false, follow: false },
    };
  }

  const description = "Verified credentials recorded for Sunshine Medical Care.";
  return {
    title: "Credentials",
    description,
    ...canonicalMetadata("/credentials", "Credentials", description),
  };
}

export default function CredentialsPage() {
  const verifiedCredentials = credentials.filter(
    (credential) => credential.status === "verified",
  );
  if (verifiedCredentials.length === 0) notFound();

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Credentials", path: "/credentials" },
          ]),
        }}
      />
      <section className="page-hero">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / Credentials
          </nav>
          <h1>Credentials</h1>
          <p>Verified credentials recorded for Sunshine Medical Care.</p>
        </Container>
      </section>
      <section className="section credentials-section">
        <Container className="trust-grid">
          {verifiedCredentials.map((credential) => (
            <article className="card trust-card" key={credential.name}>
              <h2>{credential.name}</h2>
              <p>{credential.issuer}</p>
              <a href={credential.verificationUrl} target="_blank" rel="noreferrer">
                Verify credential
              </a>
            </article>
          ))}
        </Container>
      </section>
    </main>
  );
}
