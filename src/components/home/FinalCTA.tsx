import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { services } from "@/data/services";

export function FinalCTA() {
  return (
    <section className="final-cta-section" aria-labelledby="final-cta-heading">
      <Container className="final-cta-layout">
        <div>
          <h2 id="final-cta-heading" data-entrance="heading">Let&apos;s Build a Healthier Workplace Together.</h2>
          <p>
            Share your organisation&apos;s healthcare requirements with us, and
            let&apos;s discuss the support that fits your people and sites.
          </p>
        </div>
        <EnquiryForm
          compact
          serviceOptions={services.map(({ slug, name }) => ({ slug, name }))}
        />
      </Container>
    </section>
  );
}
