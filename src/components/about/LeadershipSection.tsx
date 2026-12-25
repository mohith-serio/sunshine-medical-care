import { Container } from "@/components/ui/Container";
import { AboutPhoto } from "@/components/about/AboutPhoto";
import { aboutCopy } from "@/data/about";
import { team } from "@/data/team";

export function LeadershipSection() {
  const leaders = team.filter(
    ({ slug }) => slug === "dr-vageesh" || slug === "dr-surekha",
  );

  return (
    <section className="about-leadership-section" aria-labelledby="about-leadership-heading">
      <Container className="about-leadership-layout">
        <div className="about-section-intro">
          <h2 className="section-heading" id="about-leadership-heading">
            {aboutCopy.leadership.heading}
          </h2>
          <p>{aboutCopy.leadership.description}</p>
        </div>
        <div className="about-leadership-grid">
          {leaders.map((member) => (
            <article className="about-leader-card" key={member.slug}>
              <AboutPhoto
                image={member.image}
                className="about-leader-portrait"
                sizes="(max-width: 320px) calc(100vw - 39px), 300px"
                objectPosition={`${member.focalPoint.x}% ${member.focalPoint.y}%`}
              />
              <div className="about-leader-caption">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
