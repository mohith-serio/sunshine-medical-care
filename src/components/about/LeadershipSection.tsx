import { Container } from "@/components/ui/Container";
import { AboutPhoto } from "@/components/about/AboutPhoto";
import { aboutCopy } from "@/data/about";
import { team } from "@/data/team";
import styles from "./About.module.css";

export function LeadershipSection() {
  const leaders = team.filter(
    ({ slug }) => slug === "dr-vageesh" || slug === "dr-surekha",
  );

  return (
    <section
      className={`${styles.section} ${styles.tinted}`}
      aria-labelledby="about-leadership-heading"
    >
      <Container className={styles.leadershipLayout}>
        <div className={styles.intro}>
          <h2 id="about-leadership-heading" data-entrance="heading">
            {aboutCopy.leadership.heading}
          </h2>
          <p>{aboutCopy.leadership.description}</p>
        </div>
        <div className={styles.leaders}>
          {leaders.map((member) => (
            <article className={styles.person} key={member.slug}>
              <AboutPhoto
                image={member.image}
                className={styles.portrait}
                sizes="(max-width: 860px) 48vw, (max-width: 1200px) 30vw, 348px"
                objectPosition={`${member.focalPoint.x}% ${member.focalPoint.y}%`}
              />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
