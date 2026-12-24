import Image from "next/image";

type ArchImageProps = {
  src: string | null;
  alt: string;
  label: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
};

export function ArchImage({
  src,
  alt,
  label,
  width = 720,
  height = 720,
  priority = false,
  className = "",
}: ArchImageProps) {
  if (!src) {
    return (
      <div
        className={`arch-image arch-image-placeholder ${className}`}
        role="img"
        aria-label={`Image placeholder: ${label}`}
      >
        <span>Image placeholder</span>
        <strong>{label}</strong>
      </div>
    );
  }

  return (
    <div className={`arch-image ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1024px) 48vw, 720px"
        preload={priority}
        loading={priority ? undefined : "lazy"}
      />
    </div>
  );
}
