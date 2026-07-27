"use client";

import { type ReactNode } from "react";
import { OfficialFootagePlayer } from "@/components/ui/OfficialFootagePlayer";

export interface NewsFootagePlayerProps {
  /** Official ABC source page URLs, tried in order. */
  sourceUrls: string[];
  network: string;
  headline: string;
  subline?: string;
  overlay?: ReactNode;
  className?: string;
}

export function NewsFootagePlayer({
  sourceUrls,
  network,
  headline,
  subline = "Original Broadcast",
  overlay,
  className = "",
}: NewsFootagePlayerProps) {
  const primarySource = sourceUrls[0];

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black ${className}`}
    >
      <OfficialFootagePlayer
        sourceUrls={sourceUrls}
        title={`${network} — ${headline}`}
      />

      <div className="pointer-events-none absolute inset-0 bg-black/10" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_42%,_rgba(0,0,0,0.55)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
      <div className="film-grain pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute top-4 left-4 z-10 sm:top-5 sm:left-5">
        <p className="text-[10px] font-semibold tracking-[0.22em] text-white/80 uppercase sm:text-[11px]">
          {network}
        </p>
        <p className="mt-1 text-[9px] tracking-[0.18em] text-white/35 uppercase sm:text-[10px]">
          {subline}
        </p>
        {overlay ?? (
          <p className="mt-3 max-w-[12rem] text-[9px] leading-relaxed tracking-wide text-white/45 sm:text-[10px]">
            {headline}
          </p>
        )}
      </div>

      {primarySource && (
        <a
          href={primarySource}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-4 bottom-4 z-10 text-[9px] tracking-[0.16em] text-white/25 uppercase transition-colors hover:text-white/50 sm:text-[10px]"
        >
          Original Footage
        </a>
      )}
    </div>
  );
}
