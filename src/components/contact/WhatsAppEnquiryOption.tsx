import { placeholders } from "@/data/placeholders";
import { getWhatsAppContactHref } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";
import styles from "./WhatsAppEnquiryOption.module.css";

export function WhatsAppEnquiryOption() {
  const href = getWhatsAppContactHref(placeholders.whatsapp);

  return (
    <section className={styles.section} aria-labelledby="whatsapp-enquiry-heading">
      <h3 id="whatsapp-enquiry-heading">Prefer WhatsApp?</h3>
      <p>Have a quick enquiry? Contact our team directly through WhatsApp.</p>
      {href && (
        <a
          className={styles.link}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open a WhatsApp chat with ${placeholders.secondaryPhone} in a new tab`}
        >
          <WhatsAppIcon className={styles.icon} />
          <span>Enquire on WhatsApp</span>
          <span className={styles.phone}>{placeholders.secondaryPhone}</span>
        </a>
      )}
    </section>
  );
}
