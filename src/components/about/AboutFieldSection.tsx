import { Container } from "@/components/ui/Container";
import { AboutPhoto } from "@/components/about/AboutPhoto";
import { aboutCopy, aboutImages } from "@/data/about";
import styles from "./About.module.css";

const smallSizes = "(max-width: 760px) 48vw, (max-width: 1023px) 38vw, (max-width: 1600px) 29vw, 470px";
const fieldPhotos = [
  {
    image: aboutImages.fieldSession,
    sizes: "(max-width: 760px) 100vw, (max-width: 1023px) 58vw, (max-width: 1600px) 43vw, 700px",
    objectPosition: "12% 0%",
  },
  { image: aboutImages.fieldTraining, sizes: smallSizes, objectPosition: undefined },
  { image: aboutImages.fieldProgramme, sizes: smallSizes, objectPosition: "100% 50%" },
].map((photo, index) => ({ ...photo, caption: aboutCopy.field.captions[index] }));

export function AboutFieldSection() {
  return (
    <section className={styles.section} aria-labelledby="about-field-heading">
      <Container className={styles.fieldLayout}>
        <div className={styles.intro}>
          <h2 id="about-field-heading" data-entrance="heading">{aboutCopy.field.heading}</h2>
          <p>{aboutCopy.field.description}</p>
        </div>
        <div className={styles.gallery}>
          {fieldPhotos.map(({ image, caption, sizes, objectPosition }) => (
            <figure className={styles.figure} key={caption}>
              <AboutPhoto image={image} className="" sizes={sizes} objectPosition={objectPosition} />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
