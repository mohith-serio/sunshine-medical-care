import { Container } from "@/components/ui/Container";
import { AboutPhoto } from "@/components/about/AboutPhoto";
import { aboutCopy, aboutImages } from "@/data/about";
import type { ImageAsset } from "@/data/images";

const fieldPhotos: {
  image: ImageAsset;
  caption: string;
  className: string;
  sizes: string;
  objectPosition?: string;
}[] = [
  {
    image: aboutImages.fieldSession,
    caption: aboutCopy.field.captions[0],
    className: "about-field-photo-large",
    sizes: "(max-width: 760px) 82vw, (max-width: 1024px) 60vw, 40vw",
  },
  {
    image: aboutImages.fieldWorkplace,
    caption: aboutCopy.field.captions[1],
    className: "about-field-photo-workplace",
    sizes: "(max-width: 760px) 82vw, (max-width: 1024px) 42vw, 24vw",
  },
  {
    image: aboutImages.fieldProgramme,
    caption: aboutCopy.field.captions[2],
    className: "about-field-photo-programme",
    sizes: "(max-width: 760px) 82vw, (max-width: 1024px) 42vw, 24vw",
  },
].filter(({ image }) => image.src && image.width && image.height);

export function AboutFieldSection() {
  return (
    <section className="about-field-section" aria-labelledby="about-field-heading">
      <Container className="about-field-layout">
        <div className="about-field-copy">
          <h2 className="section-heading" id="about-field-heading">
            {aboutCopy.field.heading}
          </h2>
          <p>{aboutCopy.field.description}</p>
        </div>
        <div
          className={`about-field-collage${fieldPhotos.some(
            ({ className }) => className === "about-field-photo-ambulance",
          ) ? " about-field-collage-ambulance" : ""}`}
        >
          {fieldPhotos.map(({ image, caption, className, sizes, objectPosition }) => (
            <figure className={`about-field-figure ${className}`} key={caption}>
              <AboutPhoto
                image={image}
                className="about-field-image"
                sizes={sizes}
                objectPosition={objectPosition}
              />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
