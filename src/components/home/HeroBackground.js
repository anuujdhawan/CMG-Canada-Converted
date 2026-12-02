import Image from "next/image";

const defaultImage = {
  src: "/images/hero/toronto-skyline-autumn-park.webp",
  alt: "Toronto skyline seen from an autumn park",
};

export default function HeroBackground({ image = defaultImage }) {
  return (
    <div className="hero-background-image absolute inset-0 z-[-3] min-h-full overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--secondary)] shadow-[var(--shadow)]" aria-hidden="true">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading="eager"
        fetchPriority="high"
        quality={75}
        unoptimized={image.unoptimized}
        sizes="(max-width: 880px) 100vw, 1440px"
        className={`absolute inset-0 ${image.flip ? "scale-x-[-1.055] scale-y-[1.055]" : "scale-[1.055]"} object-cover object-center brightness-[1.06] contrast-[1.04] saturate-[1.08]`}
        style={{ objectFit: "cover", objectPosition: image.objectPosition || "center" }}
      />
      <div className="hero-background-image__wash absolute inset-0" />
    </div>
  );
}
