import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { team } from "@/data/team";
import { aboutCopy } from "@/data/about";

export function TeamSection() {
  const members = team.filter(
    ({ slug }) => slug !== "dr-vageesh" && slug !== "dr-surekha",
  );

  return (
    <section className="section team-section" aria-labelledby="about-team-heading">
      <Container>
        <div className="about-team-intro">
          <h2 className="section-heading" id="about-team-heading">
            {aboutCopy.team.heading}
          </h2>
          <p>{aboutCopy.team.description}</p>
        </div>
        <div className="team-grid">
          {members.map((member) => (
            <article className="team-card" key={member.slug}>
              {member.image.src && member.image.width && member.image.height ? (
                <div className="team-portrait">
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    width={member.image.width}
                    height={member.image.height}
                    loading="lazy"
                    sizes="(max-width: 360px) calc((100vw - 36px) / 2), (max-width: 390px) calc((100vw - 48px) / 2), (max-width: 760px) calc((100vw - 48px) / 2), (max-width: 860px) calc((100vw - 64px) / 2), (max-width: 1024px) calc((100vw - 96px) / 3), (max-width: 1168px) calc((100vw - 112px) / 4), 264px"
                    style={{
                      objectPosition: `${member.focalPoint.x}% ${member.focalPoint.y}%`,
                    }}
                  />
                </div>
              ) : null}
              <div className="team-card-copy">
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
