import { AboutPhoto } from "@/components/about/AboutPhoto";
import { Container } from "@/components/ui/Container";
import { team } from "@/data/team";
import { aboutCopy } from "@/data/about";
import styles from "./About.module.css";

export function TeamSection() {
  const members = team.filter(
    ({ slug }) => slug !== "dr-vageesh" && slug !== "dr-surekha",
  );

  return (
    <section className={styles.section} aria-labelledby="about-team-heading">
      <Container>
        <div className={styles.intro}>
          <h2 id="about-team-heading" data-entrance="heading">{aboutCopy.team.heading}</h2>
          <p>{aboutCopy.team.description}</p>
        </div>
        <div className={styles.members}>
          {members.map((member) => (
            <article className={styles.person} key={member.slug}>
              <AboutPhoto
                image={member.image}
                className={styles.portrait}
                sizes="(max-width: 760px) 48vw, (max-width: 1199px) 31vw, (max-width: 1648px) 15vw, 247px"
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
