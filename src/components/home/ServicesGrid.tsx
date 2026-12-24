import { services } from "@/data/services";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";

export function ServicesGrid() {
  return (
    <section className="section services-section" aria-labelledby="services-heading">
      <Container>
        <h2 className="section-heading" id="services-heading">Our services</h2>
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
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <a href={`/services/${service.slug}`}>View and enquire</a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
