import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { services } from "@/data/services";

export function FinalCTA() {
  return (
    <section className="final-cta-section" aria-labelledby="final-cta-heading">
      <Container className="final-cta-layout">
        <div>
          <h2 id="final-cta-heading">Let&apos;s build healthier workplace support together.</h2>
          <p>Share your requirements with our team.</p>
        </div>
        <EnquiryForm
          compact
          serviceOptions={services.map(({ slug, name }) => ({ slug, name }))}
        />
      </Container>
    </section>
  );
}
