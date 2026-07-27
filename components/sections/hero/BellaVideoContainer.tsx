"use client";

import Image from "next/image";
import { useViewportVideo } from "./useViewportVideo";

interface BellaVideoContainerProps {
  videoSrc?: string;
  posterSrc: string;
}

export function BellaVideoContainer({
  videoSrc,
  posterSrc,
}: BellaVideoContainerProps) {
  const { containerRef, videoRef, shouldLoad, isPlaying, hasVideo } =
    useViewportVideo(videoSrc);

  return (
    <div
      ref={containerRef}
      className="relative h-full min-h-[280px] w-full overflow-hidden md:min-h-[380px] lg:min-h-[440px]"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={posterSrc}
          alt=""
          fill
          sizes="(max-width: 768px) 45vw, 420px"
          className={`object-cover object-[28%_center] transition-opacity duration-700 ${
            hasVideo && isPlaying ? "opacity-0" : "opacity-100"
          }`}
          priority={false}
        />

        {hasVideo && shouldLoad && (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls={false}
            controlsList="nodownload nofullscreen noremoteplayback"
            disablePictureInPicture
            className={`absolute inset-0 h-full w-full object-cover object-[28%_center] transition-opacity duration-700 ${
              isPlaying ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-bl from-[#101018] via-[#0a0a0e]/80 to-black/40" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_30%_50%,_rgba(255,59,48,0.06)_0%,_transparent_60%)]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-24 bg-gradient-to-r from-background to-transparent" />
    </div>
  );
}
