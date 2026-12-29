import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import styles from "./ServiceCard.module.css";

/** The linked service card used on the homepage and in related services. */
export function ServiceCard({ service, sizes }: { service: Service; sizes: string }) {
  const image = service.cardImage.src ? service.cardImage : service.overviewImage;

  return (
    <Link
      className={styles.card}
      href={`/services/${service.slug}`}
      prefetch={false}
      data-entrance="card"
    >
      {image.src && (
        <div className={styles.photo}>
          <Image src={image.src} alt={image.alt} fill sizes={sizes} />
        </div>
      )}
      <div className={styles.copy}>
        <span className={styles.number}>{service.number}</span>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <span className={styles.action}>
          View service <ArrowRight aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
