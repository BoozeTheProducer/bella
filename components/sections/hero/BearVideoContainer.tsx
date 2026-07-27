"use client";

import Image from "next/image";
import { useViewportVideo } from "./useViewportVideo";

interface BearVideoContainerProps {
  videoSrc?: string;
  posterSrc: string;
}

export function BearVideoContainer({
  videoSrc,
  posterSrc,
}: BearVideoContainerProps) {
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
          className={`object-cover object-[72%_center] transition-opacity duration-700 ${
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
            className={`absolute inset-0 h-full w-full object-cover object-[72%_center] transition-opacity duration-700 ${
              isPlaying ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br from-[#1a1208] via-[#0d0a06]/80 to-black/40" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_70%_50%,_rgba(80,50,20,0.15)_0%,_transparent_60%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
