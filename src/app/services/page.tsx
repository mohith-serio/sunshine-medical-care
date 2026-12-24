import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Sunshine Medical Care service areas.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="page-hero">
        <Container>
          <p className="breadcrumb"><Link href="/">Home</Link> / Services</p>
          <h1>Our services</h1>
          <p>
            Sunshine Medical Care provides nine areas for organisational and
            healthcare requirements to discuss with our team.
          </p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.slug}>
                <ArchImage
                  src={service.cardImageSrc}
                  alt={service.cardImageAlt}
                  label={service.name}
                  width={600}
                  height={360}
                  className="service-card-image"
                />
                <p className="service-number">{service.number}</p>
                <h2>{service.name}</h2>
                <p>{service.description}</p>
                <a href={`/services/${service.slug}`}>View and enquire</a>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
