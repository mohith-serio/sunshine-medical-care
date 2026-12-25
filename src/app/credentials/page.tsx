import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { credentials } from "@/data/credentials";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Credentials",
  description: "Verified credentials for Sunshine Medical Care.",
  ...canonicalMetadata("/credentials"),
};

export default function CredentialsPage() {
  const verifiedCredentials = credentials.filter((credential) => credential.status === "verified");
  if (verifiedCredentials.length === 0) notFound();

  return (
    <main>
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
