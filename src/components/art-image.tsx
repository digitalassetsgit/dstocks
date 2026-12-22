import { mobileImages } from "@/content/mobile-images.generated";

type Name = keyof typeof mobileImages;

/** Art-directed image: portrait mobile source under 768px when present, desktop image otherwise. */
export function ArtImage({ name, alt, className, mobileClassName = "" }: { name: Name; alt: string; className?: string; mobileClassName?: string }) {
  const hasMobile = mobileImages[name];
  return (
    <picture>
      {hasMobile && <source media="(max-width: 767px)" srcSet={`/images/${name}_mobile.jpg`} />}
      <img src={`/images/${name}.jpg`} alt={alt} className={`${className ?? ""} ${hasMobile ? "" : mobileClassName}`} loading={name === "hero" ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}
export { mobileImages };
