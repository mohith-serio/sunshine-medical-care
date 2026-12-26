import { Container } from "@/components/ui/Container";
import {
  credentialText,
  getVisibleHospitalTieUps,
  getVisibleTestimonials,
} from "@/data/trust";
import { site } from "@/data/site";
import { Check, Hospital, ShieldCheck } from "lucide-react";
import styles from "./TrustSection.module.css";

export function TrustSection() {
  const visibleHospitals = getVisibleHospitalTieUps(site.showHospitalTieUps);
  const visibleTestimonials = getVisibleTestimonials(site.showTestimonials);
  const showCredential = true;
  const showLeftColumn = showCredential || visibleHospitals.length > 0;

  if (!showLeftColumn && visibleTestimonials.length === 0) return null;

  return (
    <section className={styles.trustSection} aria-labelledby="trust-heading">
      <Container>
        <h2 className={styles.heading} id="trust-heading" data-entrance="heading">
          Credentials and client feedback
        </h2>
        <div className={styles.grid}>
          {showLeftColumn && (
            <div className={styles.leftColumn}>
              <article className={styles.credentialCard}>
                <ShieldCheck aria-hidden="true" />
                <p>{credentialText}</p>
              </article>
              {visibleHospitals.length > 0 && (
                <article className={styles.hospitalCard}>
                  <div className={styles.cardHeading}>
                    <Hospital aria-hidden="true" />
                    <h3>Hospital tie-ups</h3>
                  </div>
                  <ul>
                    {visibleHospitals.map((hospital) => (
                      <li key={hospital.name}>
                        <Check aria-hidden="true" />
                        <span>{hospital.name}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          )}
          {visibleTestimonials.length > 0 && (
            <div className={styles.testimonials} data-entrance-group>
              {visibleTestimonials[0] && (
                <article className={styles.featuredTestimonial} data-entrance="card">
                  <span className={styles.quoteMark} aria-hidden="true">“</span>
                  <blockquote>{visibleTestimonials[0].quote}</blockquote>
                  <footer>
                    {visibleTestimonials[0].showName && <strong>{visibleTestimonials[0].name}</strong>}
                    <span>{visibleTestimonials[0].role}</span>
                  </footer>
                </article>
              )}
              {visibleTestimonials.length > 1 && (
                <div className={styles.smallTestimonials}>
                  {visibleTestimonials.slice(1).map((testimonial) => (
                    <article
                      className={styles.smallTestimonial}
                      data-entrance="card"
                      key={testimonial.name}
                    >
                      <span className={styles.smallQuoteMark} aria-hidden="true">“</span>
                      <blockquote>{testimonial.quote}</blockquote>
                      <footer>
                        {testimonial.showName && <strong>{testimonial.name}</strong>}
                        <span>{testimonial.role}</span>
                      </footer>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
