import { Container } from "@/components/ui/Container";
import { credentials } from "@/data/credentials";
import { trustItems } from "@/data/trust";

export function TrustSection() {
  const verifiedCredentials = credentials.filter((credential) => credential.status === "verified");
  const verifiedTrustItems = trustItems.filter((item) => item.status === "verified");
  if (verifiedCredentials.length === 0 && verifiedTrustItems.length === 0) return null;

  return (
    <section className="section trust-section" aria-labelledby="trust-heading">
      <Container>
        <h2 className="section-heading" id="trust-heading">Trust and credentials</h2>
        <div className="trust-grid">
          {verifiedCredentials.map((credential) => (
            <article className="card trust-card" key={credential.name}>
              <h3>{credential.name}</h3>
              <p>{credential.issuer}</p>
              {credential.verificationUrl && (
                <a href={credential.verificationUrl}>View credential</a>
              )}
            </article>
          ))}
          {verifiedTrustItems.map((item) => (
            <article className="card trust-card" key={item.label}>
              <h3>{item.label}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
