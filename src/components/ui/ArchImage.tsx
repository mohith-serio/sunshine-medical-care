import Image from "next/image";
import type { ImageAsset } from "@/data/images";

type ArchImageProps = {
  image: ImageAsset | null;
  priority?: boolean;
  className?: string;
};

export function ArchImage({
  image,
  priority = false,
  className = "",
}: ArchImageProps) {
  if (!image?.src || !image.width || !image.height) {
    return null;
  }

  return (
    <div className={`arch-image ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1024px) 48vw, 720px"
        preload={priority}
        loading={priority ? undefined : "lazy"}
      />
    </div>
  );
}
