import { ArchImage } from "@/components/ui/ArchImage";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroImage } from "@/data/hero-image";
import { getContactEnquiryHref } from "@/lib/enquiry";

export function Hero() {
  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-heading">
      <Container className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">You deserve best care.</p>
          <h1 id="hero-heading">
            Healthcare that works where <span className="highlight">your people do</span>
          </h1>
          <p className="hero-description">
            Corporate and industrial healthcare for manufacturers, businesses,
            hospitals, diagnostic centres and institutions.
          </p>
          <div className="hero-actions">
            <ButtonLink href={getContactEnquiryHref()}>Talk to our team</ButtonLink>
            <ButtonLink href="/services" variant="outline">Explore our services</ButtonLink>
          </div>
        </div>
        <ArchImage
          image={heroImage}
          priority
          className="hero-arch"
        />
      </Container>
    </section>
  );
}
