import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getContactEnquiryHref } from "@/lib/enquiry";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  return (
    <section className={styles.section} aria-labelledby="final-cta-heading">
      <Container className={styles.layout}>
        <div>
          <h2 id="final-cta-heading" data-entrance="heading">Let&apos;s Build a Healthier Workplace Together.</h2>
          <p>
            Share your organisation&apos;s healthcare requirements with us, and
            let&apos;s discuss the support that fits your people and workplace.
          </p>
        </div>
        <ButtonLink className={styles.pill} href={getContactEnquiryHref()}>Start an enquiry</ButtonLink>
      </Container>
    </section>
  );
}
