import Image from "next/image";
import type { ImageAsset } from "@/data/images";
import styles from "./About.module.css";

type AboutPhotoProps = {
  image: ImageAsset;
  className: string;
  sizes: string;
  priority?: boolean;
  objectPosition?: string;
};

export function AboutPhoto({
  image,
  className,
  sizes,
  priority = false,
  objectPosition,
}: AboutPhotoProps) {
  if (!image.src || !image.width || !image.height) return null;

  return (
    <div className={`${styles.photo} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        preload={priority || undefined}
        loading={priority ? undefined : "lazy"}
        style={objectPosition ? { objectPosition } : undefined}
      />
    </div>
  );
}
