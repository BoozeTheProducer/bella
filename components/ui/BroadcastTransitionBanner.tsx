import { bebasNeue } from "@/lib/fonts";

interface BroadcastTransitionBannerProps {
  children: string;
  id?: string;
  compact?: boolean;
}

export function BroadcastTransitionBanner({
  children,
  id,
  compact = false,
}: BroadcastTransitionBannerProps) {
  return (
    <div
      className={`broadcast-transition-banner-wrap${compact ? " broadcast-transition-banner-wrap--compact" : ""}`}
      id={id}
    >
      <div className="broadcast-transition-banner">
        <div className="broadcast-transition-banner__shine" aria-hidden="true" />
        <p className={`broadcast-transition-banner__text ${bebasNeue.className}`}>
          {children}
        </p>
      </div>
    </div>
  );
}
