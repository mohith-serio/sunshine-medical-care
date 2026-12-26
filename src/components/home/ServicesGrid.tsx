import Link from "next/link";
import { services } from "@/data/services";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { getContactEnquiryHref } from "@/lib/enquiry";

export function ServicesGrid() {
  return (
    <section className="section services-section" aria-labelledby="services-heading">
      <Container>
        <h2 className="section-heading" id="services-heading">Our services</h2>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.slug}>
              <ArchImage
                image={service.cardImage}
                className="service-card-image"
              />
              <p className="service-number">{service.number}</p>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <Link href={getContactEnquiryHref(service.slug)}>Enquire about {service.name}</Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
