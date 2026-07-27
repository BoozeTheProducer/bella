import Image from "next/image";

interface TokenomicsVisualProps {
  src: string;
  alt: string;
  objectPosition?: string;
}

export function TokenomicsVisual({
  src,
  alt,
  objectPosition = "center center",
}: TokenomicsVisualProps) {
  return (
    <div className="tokenomics-visual">
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
        className="tokenomics-visual__image"
        style={{ objectPosition }}
      />
    </div>
  );
}
