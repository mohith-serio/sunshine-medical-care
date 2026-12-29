"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Container } from "@/components/ui/Container";
import about from "./About.module.css";
import styles from "./GuardiansRow.module.css";

type Photo = { src: string; width: number; height: number };

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function GuardiansRow({
  heading,
  description,
  photos,
}: {
  heading: string;
  description: string;
  photos: Photo[];
}) {
  const [paused, setPaused] = useState(false);
  const [near, setNear] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );

  // Browsers hold back lazy images that are clipped by the row, so they would
  // appear blank as they slide in. Load them all once the row is close.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  const list = (copy: boolean) => (
    <ul className={styles.list} aria-hidden={copy || undefined} data-copy={copy || undefined}>
      {photos.map((photo) => (
        <li className={styles.card} key={photo.src}>
          <Image
            src={photo.src}
            alt=""
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 760px) 150px, 220px"
            loading={near ? "eager" : "lazy"}
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      className={`${about.section} ${about.tinted}`}
      aria-labelledby="about-guardians-heading"
    >
      <Container className={styles.header}>
        <div className={about.intro}>
          <h2 id="about-guardians-heading" data-entrance="heading">{heading}</h2>
          <p>{description}</p>
        </div>
        <button
          className={styles.toggle}
          type="button"
          aria-label={paused ? "Play moving portraits" : "Pause moving portraits"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play aria-hidden="true" size={20} /> : <Pause aria-hidden="true" size={20} />}
        </button>
      </Container>
      <div
        className={styles.row}
        data-paused={paused}
        ref={rowRef}
        role="group"
        aria-labelledby="about-guardians-heading"
        // Only the reduced-motion version scrolls, so only it needs focus.
        tabIndex={reducedMotion ? 0 : undefined}
      >
        <div className={styles.track}>
          {list(false)}
          {list(true)}
        </div>
      </div>
    </section>
  );
}
