import { industries } from "@/data/industries";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";

export function IndustriesGrid() {
  return (
    <section className="section industries-section" aria-labelledby="industries-heading">
      <Container>
        <h2 className="section-heading" id="industries-heading">Who we work with</h2>
        <div className="industries-grid">
          {industries.map((industry) => (
            <article className="industry-card" key={industry.slug}>
              <ArchImage
                image={industry.image}
                label={industry.name}
                className="industry-card-image"
              />
              <h3>{industry.name}</h3>
              <p>{industry.description}</p>
              <a href={`/industries#${industry.slug}`}>View industry services</a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
