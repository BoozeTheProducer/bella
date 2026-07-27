import Image from "next/image";

type JoinStoryVisualType = "wallet" | "sol" | "pump" | "image";

interface JoinStoryVisualProps {
  type: JoinStoryVisualType;
  image?: string;
  alt: string;
  objectPosition?: string;
}

export function JoinStoryVisual({
  type,
  image,
  alt,
  objectPosition = "center center",
}: JoinStoryVisualProps) {
  if (type === "image" && image) {
    return (
      <div className="join-story-visual">
        <Image
          src={image}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="join-story-visual__image"
          style={{ objectPosition }}
        />
      </div>
    );
  }

  return (
    <div className={`join-story-visual join-story-visual--${type}`} aria-hidden="true">
      {type === "wallet" && (
        <>
          <div className="join-story-visual__spotlight join-story-visual__spotlight--wallet" />
          <div className="join-story-visual__wallet-device">
            <div className="join-story-visual__wallet-screen" />
          </div>
        </>
      )}
      {type === "sol" && (
        <>
          <div className="join-story-visual__spotlight join-story-visual__spotlight--sol" />
          <div className="join-story-visual__sol-coin">
            <span className="join-story-visual__sol-mark">◎</span>
          </div>
        </>
      )}
      {type === "pump" && (
        <div className="join-story-visual__pump-ui">
          <div className="join-story-visual__pump-bar" />
          <div className="join-story-visual__pump-row">
            <span>TOKEN</span>
            <span>PRICE</span>
          </div>
          <div className="join-story-visual__pump-row join-story-visual__pump-row--dim">
            <span>SOL</span>
            <span>$142.80</span>
          </div>
          <div className="join-story-visual__pump-row join-story-visual__pump-row--active">
            <span>$BELLA</span>
            <span>LIVE</span>
          </div>
        </div>
      )}
    </div>
  );
}
