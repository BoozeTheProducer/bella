"use client";

import { useState, useCallback } from "react";
import { FOOTAGE } from "@/lib/constants";

type Source = "local" | "youtube" | "fallback";

interface FootagePlayerProps {
  variant?: "hero" | "featured";
  id?: string;
  className?: string;
}

export function FootagePlayer({
  variant = "hero",
  id,
  className = "",
}: FootagePlayerProps) {
  const [source, setSource] = useState<Source>("local");
  const isHero = variant === "hero";

  const handleLocalError = useCallback(() => {
    setSource(FOOTAGE.youtubeId ? "youtube" : "fallback");
  }, []);

  return (
    <div id={id} className={`relative h-full w-full ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-black ${
          isHero
            ? "aspect-[4/3] sm:aspect-video lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-l-2xl"
            : "aspect-video rounded-2xl"
        }`}
      >
        <div className="absolute inset-0">
          {source === "local" && (
            <video
              autoPlay={isHero}
              muted={isHero}
              loop={isHero}
              playsInline
              controls={!isHero}
              onError={handleLocalError}
              className="h-full w-full object-cover"
            >
              <source src={FOOTAGE.local} type="video/mp4" />
            </video>
          )}
          {source === "youtube" && FOOTAGE.youtubeId && (
            <YouTubeFrame videoId={FOOTAGE.youtubeId} />
          )}
          {source === "fallback" && <FootageFallback />}
        </div>

        {/* Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-black/15" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_rgba(0,0,0,0.4)_100%)]" />
        <div className="film-grain absolute inset-0" />

        {isHero && <RingOverlay />}

        {isHero && (
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-background/60 to-transparent lg:block" />
        )}
      </div>
    </div>
  );
}

function RingOverlay() {
  return (
    <>
      <div className="pointer-events-none absolute top-5 left-5 z-10 font-mono text-[10px] leading-[1.8] tracking-wider sm:top-6 sm:left-6 sm:text-[11px]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="font-medium text-white/50">REC</span>
        </div>
        <p className="text-white/30">CAMERA 01</p>
        <p className="text-accent/50">Motion Detected</p>
        <p className="mt-2 text-white/25">Threat Level</p>
        <p className="font-semibold tracking-wider text-accent/70">HIGH</p>
        <p className="mt-2 text-white/30">July 4, 2026</p>
      </div>
      <div className="pointer-events-none absolute right-5 bottom-5 z-10 font-mono text-[9px] tracking-wider text-white/15 sm:text-[10px]">
        07/04/2026 04:23:17 AM
      </div>
    </>
  );
}

function YouTubeFrame({ videoId }: { videoId: string }) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: videoId,
    controls: "0",
    modestbranding: "1",
    rel: "0",
    iv_load_policy: "3",
    disablekb: "1",
    fs: "0",
    playsinline: "1",
  });

  return (
    <div className="absolute inset-0 overflow-hidden">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?${params}`}
        title="Original Ring security camera footage"
        allow="autoplay; encrypted-media"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 border-0"
      />
    </div>
  );
}

function FootageFallback() {
  return (
    <div className="absolute inset-0 bg-surface">
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="max-w-xs px-6 text-center text-xs leading-relaxed tracking-wide text-muted/40">
          Place original footage at public/videos/bella-ring-footage.mp4
        </p>
      </div>
    </div>
  );
}
