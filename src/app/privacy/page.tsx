import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { isRealValue, site } from "@/data/site";
import { placeholders } from "@/data/placeholders";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for Sunshine Medical Care.",
  ...canonicalMetadata("/privacy"),
};

const privacySections = [
  { id: "who-we-are", title: "Who we are" },
  { id: "information-collected", title: "What information the form collects" },
  { id: "why-collected", title: "Why it is collected" },
  { id: "how-shared", title: "How it is shared" },
  { id: "retention", title: "How long it is kept" },
  { id: "your-rights", title: "Your rights" },
  { id: "contact", title: "How to contact us" },
];

export default function PrivacyPage() {
  const policyTextAvailable = isRealValue(placeholders.privacyPolicyText);

  return (
    <main className="privacy-page">
      <section className="page-hero">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / Privacy
          </nav>
          <h1>Privacy</h1>
          <p>Privacy information for Sunshine Medical Care.</p>
          {site.privacyStatus === "pending-client-approval" && (
            <p className="privacy-draft" role="status">
              Draft: pending client and legal approval.
            </p>
          )}
        </Container>
      </section>
      <section className="section">
        <Container className="privacy-sections">
          {policyTextAvailable && (
            <section aria-labelledby="privacy-client-policy">
              <h2 className="section-heading" id="privacy-client-policy">
                Client-provided privacy text
              </h2>
              <p className="privacy-copy">{placeholders.privacyPolicyText}</p>
            </section>
          )}
          {privacySections.map(({ id, title }) => (
            <section aria-labelledby={`privacy-${id}`} key={id}>
              <h2 className="section-heading" id={`privacy-${id}`}>{title}</h2>
              {title === "What information the form collects" ? (
                <>
                  <p>The enquiry form collects:</p>
                  <ul>
                    <li>Name</li>
                    <li>Organisation</li>
                    <li>Phone</li>
                    <li>Service</li>
                    <li>Message</li>
                  </ul>
                  <p>The form also sends the consent value and the page path.</p>
                  <p className="privacy-copy">
                    MISSING: client/legal-approved explanation for collecting this information.
                  </p>
                </>
              ) : (
                <p className="privacy-copy">
                  MISSING: client/legal-approved text for {title.toLowerCase()}.
                </p>
              )}
            </section>
          ))}
        </Container>
      </section>
    </main>
  );
}
