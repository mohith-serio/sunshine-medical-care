import { GuardiansRow } from "@/components/about/GuardiansRow";
import { aboutCopy } from "@/data/about";
import { guardianPhotos } from "@/data/guardians";

export function GuardiansSection() {
  const photos = guardianPhotos.flatMap(({ src, width, height }) =>
    src && width && height ? [{ src, width, height }] : [],
  );
  if (photos.length === 0) return null;

  return (
    <GuardiansRow
      heading={aboutCopy.guardians.heading}
      description={aboutCopy.guardians.description}
      photos={photos}
    />
  );
}
